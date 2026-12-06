
import { NextRequest, NextResponse } from "next/server";
import { TYNEXWAVE_SYSTEM_PROMPT } from "@/lib/ai-prompt";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Please provide a message." },
        { status: 400 }
      );
    }

    const history = messages.slice(-10);

    const contents = history.map((message: any) => {
      if (
        !["user", "assistant"].includes(message.role) ||
        typeof message.content !== "string" ||
        !message.content.trim()
      ) {
        throw new Error("Invalid message format.");
      }

      return {
        role: message.role === "assistant" ? "model" : "user",
        parts: [{ text: message.content.slice(0, 2000) }],
      };
    });

    // Gemini streaming endpoint
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:streamGenerateContent?alt=sse`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: TYNEXWAVE_SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            maxOutputTokens: 400,
            thinkingConfig: {
              thinkingLevel: "LOW",
            },
          },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(25000),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));

      console.error("Gemini API Error:", {
        status: response.status,
        error: errorData,
      });

      return NextResponse.json(
        {
          error:
            response.status === 503
              ? "Our AI assistant is busy right now. Please try again shortly or contact our team."
              : "Unable to get an AI response.",
          details: errorData,
        },
        { status: response.status }
      );
    }

    if (!response.body) {
      return NextResponse.json(
        { error: "Gemini returned an empty response." },
        { status: 502 }
      );
    }

    // Convert Gemini SSE JSON chunks into plain text for the browser.
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    const reader = response.body.getReader();

    const stream = new ReadableStream({
      async start(controller) {
        let buffer = "";

        const processEvent = (event: string) => {
          const dataLines = event
            .split(/\r?\n/)
            .filter((line) => line.startsWith("data:"));

          for (const line of dataLines) {
            const rawData = line.slice(5).trim();

            if (!rawData || rawData === "[DONE]") continue;

            try {
              const chunk = JSON.parse(rawData);
              const text = chunk.candidates?.[0]?.content?.parts
                ?.map((part: any) => part.text || "")
                .join("");

              if (text) {
                controller.enqueue(encoder.encode(text));
              }
            } catch (error) {
              console.error("Gemini stream parsing error:", error);
            }
          }
        };

        try {
          while (true) {
            const { value, done } = await reader.read();

            if (done) break;

            buffer += decoder.decode(value, { stream: true });

            const events = buffer.split(/\r?\n\r?\n/);
            buffer = events.pop() || "";

            for (const event of events) {
              processEvent(event);
            }
          }

          buffer += decoder.decode();

          if (buffer.trim()) {
            processEvent(buffer);
          }

          controller.close();
        } catch (error) {
          console.error("Gemini streaming error:", error);
          controller.error(error);
        }
      },

      async cancel() {
        await reader.cancel();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("AI Chat Route Error:", error);

    const isTimeout =
      error instanceof Error && error.name === "TimeoutError";

    return NextResponse.json(
      {
        error: isTimeout
          ? "The AI took too long to respond. Please try again."
          : "Something went wrong. Please try again.",
      },
      { status: isTimeout ? 504 : 500 }
    );
  }
}
