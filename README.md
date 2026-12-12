# Dreams Global Group

Official web application for **Dreams Global Group** (United Arab Emirates), bringing together **Dreams Global HR Consultancy** (ISO 9001:2015 certified) and **Dreams Global Recruitment Agency**.

---

## Pages & Routes

- **`/`** — Group homepage (`Dreams Global Group`)
- **`/hr-consultancy`** — Dreams Global HR Consultancy
- **`/recruitment-agency`** — Dreams Global Recruitment Agency
- **`/api/contact`** — Employer Enquiry API (`GET` SMTP health check, `POST` `FormData` enquiry + attachment delivery via Gmail SMTP)

---

## Tech Stack

- **Framework**: Next.js 13 (App Router) + React 18 + TypeScript
- **Styling**: Tailwind CSS + Lucide Icons + Framer Motion
- **Interactive Map**: Natural Earth vector map via `d3-geo`, `topojson-client`, and `world-atlas`
- **Email Delivery**: `nodemailer` (Gmail SMTP with optional `PDF`/`DOC`/`DOCX`/`XLS`/`XLSX` attachments up to 5 MB)
- **Hosting**: Netlify (`@netlify/plugin-nextjs`)

---

## Key Project Structure

```text
app/
  api/contact/route.ts         # Employer enquiry API (validation, magic-byte check, rate limit, SMTP)
  hr-consultancy/page.tsx      # HR Consultancy division page + metadata
  recruitment-agency/page.tsx  # Recruitment Agency division page + metadata
  layout.tsx                   # Root layout, fonts (Montserrat/Inter), SEO metadata
  page.tsx                     # Group homepage
components/
  DivisionSharedSections.tsx   # Shared sections, layout & footer for division pages
  EmployerEnquiryForm.tsx      # Employer Enquiry Form with FormData upload & custom dropdowns
  GlobalPresence.tsx           # UAE + 7 international sourcing markets + Natural Earth map
  Industries.tsx               # 25 industry sectors we serve
  ...                          # Header, Hero, GroupStructure, About, Services, Leadership, Contact, Footer
lib/
  shared-content.ts            # Single source of truth for shared copy, 25 sectors, FAQs, contact info
```

---

## Environment Variables

Configure these in `.env.local` for local development and in **Netlify → Site configuration → Environment variables** for production:

```env
GMAIL_USER=your-gmail-address@gmail.com
GMAIL_APP_PASSWORD=your-16-char-app-password
```

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Scripts

```bash
npm run typecheck   # TypeScript check (tsc --noEmit)
npm run lint        # ESLint check (next lint)
npm run build       # Production build
```
