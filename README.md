# Modern 3D IT Startup Website

A responsive multi-page Next.js App Router website with a 3D interactive hero, animated sections, service pages, projects, blog, careers and contact page.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Before launch
1. Search the project for `TYNEXWAVE` and replace it with your final brand name. It is a temporary starter identity, not a confirmed company name.
2. Update the contact email, phone, address, social links and service descriptions in `src/lib/site.ts`.
3. Replace sample project and blog content with real work. Do not present demo projects as client work.
4. Connect the contact form to your preferred backend/email service. It currently opens the visitor's email app using a `mailto:` link.
5. Add your domain in your hosting provider and configure DNS. Deploy with Vercel or another Node.js host.

## Pages
- `/` Home
- `/about` About
- `/services` Services
- `/services/web-development`
- `/services/ai-automation`
- `/services/cloud-devops`
- `/services/ui-ux-design`
- `/work` Work / portfolio
- `/blog` Blog listing
- `/blog/why-modern-businesses-need-digital-products` Sample article
- `/careers` Careers
- `/contact` Contact
- `/privacy` Privacy policy starter
- `/terms` Terms starter

## Design notes
The hero uses React Three Fiber and Drei to render an interactive 3D orb. It is intentionally lazy-loaded client-side and has a CSS fallback. Motion is powered by Framer Motion. Edit global design tokens in `src/app/globals.css`.
