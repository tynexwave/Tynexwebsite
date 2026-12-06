// import type { Metadata } from "next";
// import "./globals.css";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import { site } from "@/lib/site";
// export const metadata: Metadata = {
//   title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
//   description: site.description,
//   metadataBase: new URL("https://example.com")
// };
// export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
//   return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>;
// }



import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import AIChatWidget from "@/components/AiChatWidget";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL("https://tynexwave.com"),
  
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
  <head>
    <script
      dangerouslySetInnerHTML={{
        __html: `
          try {
            const theme = localStorage.getItem("theme");
            if (theme === "light" || theme === "dark") {
              document.documentElement.setAttribute("data-theme", theme);
            }
          } catch (e) {}
        `,
      }}
    />
  </head>

  <body>
    <Header />
    <main>{children}</main>
     <AIChatWidget />
    <Footer />
  </body>
</html>
  );
}
