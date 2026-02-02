# Jamu Jiva Landing Page

A clean, minimal pre-launch landing page for Jamu Jiva, a wellness beverage brand.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18** with **TypeScript**
- **Tailwind CSS** for styling

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the landing page.

### Build for Production

```bash
npm run build
npm start
```

## Features

- ✅ Clean, minimal design with earthy/herbal color palette
- ✅ Mobile responsive layout
- ✅ Email waitlist form (UI only - placeholder submit handler)
- ✅ Modern, lifestyle-focused content
- ✅ Generous whitespace and simple layout

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles with Tailwind
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Main landing page
├── package.json
├── tailwind.config.ts   # Tailwind configuration with custom colors
└── tsconfig.json
```

## Customization

The design uses a custom color palette defined in `tailwind.config.ts`:
- **Sage**: Soft green-gray tones for primary elements
- **Earth**: Warm, earthy tones for accents

You can modify colors, content, and styling in the respective files.

## Next Steps

- Connect the email form to a backend service (e.g., Mailchimp, ConvertKit, or your own API)
- Add smooth scrolling for navigation links
- Implement mobile menu functionality
- Add analytics tracking
- Optimize images and assets
