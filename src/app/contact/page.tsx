
"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Loader2,
} from "lucide-react";

import { site } from "@/lib/site";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function update(
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setSent(false);
    setError("");
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setSent(false);
    setError("");

    try {
      const serviceId =
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

      const templateId =
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

      const publicKey =
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Email service is not configured.");
      }

      const templateParams = {
        from_name: form.name,
        from_email: form.email,
        company: form.company || "Not provided",
        service: form.service || "Not specified",
        message: form.message,
        to_email: site.email,
      };

      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        { publicKey }
      );

      setSent(true);

      setForm({
        name: "",
        email: "",
        company: "",
        service: "",
        message: "",
      });
    } catch (err) {
      console.error("Email sending failed:", err);

      setError(
        "Sorry, we couldn't send your enquiry. Please try again or contact us directly."
      );
    } finally {
      setLoading(false);
    }
  }

  const whatsappNumber = site.whatsapp.replace(/\D/g, "");
  const phoneNumber = site.phone.replace(/[^\d+]/g, "");

  const whatsappMessage = encodeURIComponent(
    "Hello Tynexwave Technologies! I would like to discuss a project with your team."
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            LET'S MAKE IT HAPPEN
          </span>

          <h1>
            Have an idea?
            <br />
            <span>Let's talk.</span>
          </h1>

          <p>
            Tell us what you're working on, what is getting
            in the way or what you want to make possible.
            We'll take it from there.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container contact-grid">

          {/* Contact Information */}

          <div className="contact-details">
            <span className="eyebrow">
              GET IN TOUCH
            </span>

            <h2>
              Every great project starts with a conversation.
            </h2>

            <p>
              Share a little about your goals and we'll
              get back to you.
            </p>

            <a href={`mailto:${site.email}`}>
              <Mail size={19} />

              <span>
                <small>EMAIL</small>
                {site.email}
              </span>
            </a>

            <a href={`tel:${phoneNumber}`}>
              <Phone size={19} />

              <span>
                <small>PHONE</small>
                {site.phone}
              </span>
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} />

              <span>
                <small>WHATSAPP</small>
                Chat with our team
              </span>
            </a>

            <div className="contact-detail">
              <MapPin size={19} />

              <span>
                <small>LOCATION</small>
                {site.location}
              </span>
            </div>

          </div>

          {/* Contact Form */}

          <form
            className="contact-form"
            onSubmit={submit}
          >

            <div className="form-row">
              <label>
                Your name

                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  required
                  placeholder="Jane Smith"
                />
              </label>

              <label>
                Email address

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  required
                  placeholder="jane@company.com"
                />
              </label>
            </div>

            <label>
              Phone Number (optional)

              <input
                name="company"
                value={form.company}
                onChange={update}
                placeholder="Your Phone Number"
              />
            </label>

            <label>
              What can we help with?

              <select
                name="service"
                value={form.service}
                onChange={update}
              >
                <option value="">Choose a service</option>
                <option>Web & software development</option>
                <option>AI & automation</option>
                <option>Cloud & DevOps</option>
                <option>UI/UX design</option>
                <option>Something else</option>
              </select>
            </label>

            <label>
              Tell us about your project

              <textarea
                name="message"
                value={form.message}
                onChange={update}
                required
                rows={5}
                placeholder="A little context about your idea, goals and timeline..."
              />
            </label>

            <button
              className="button button-primary"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  Sending...
                  <Loader2 size={17} className="animate-spin" />
                </>
              ) : (
                <>
                  Send enquiry
                  <ArrowUpRight size={17} />
                </>
              )}
            </button>

            {sent && (
              <p className="form-hint" role="status">
                Thank you! Your enquiry has been sent
                successfully. Our team will get back to you.
              </p>
            )}

            {error && (
              <p className="form-hint" role="alert">
                {error}
              </p>
            )}

            <p className="form-hint">
              Your information will only be used to
              respond to your enquiry.
            </p>

          </form>
        </div>
      </section>
    </>
  );
}
