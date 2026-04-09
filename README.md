# SavoryBites Restaurant UI

A responsive restaurant landing page built with Next.js 16 and Tailwind CSS.

## Features

- Responsive component-based UI for mobile, tablet, and desktop
- Reusable menu cards and category filters
- Routing to a contact page
- Clean Tailwind CSS styling
- Optimized Next.js app router structure

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- TypeScript

## Project Structure

- `app/` — Main App Router pages and layout
- `components/` — Reusable React components
- `app/globals.css` — Global styles and Tailwind import

## Notes

- The contact page is available at `/contact`
- Use the navigation links to jump to the hero, about, and menu sections
- The project successfully builds with `npm run build`
- For deployment, connect this repository to Vercel and deploy from the `main` branch

## Assumptions and Improvements

- The UI uses Tailwind CSS for layout and styling with a focus on responsive behavior across mobile, tablet, and desktop.
- Menu cards use remote images from Unsplash and are optimized via Next.js Image handling.
- Basic state is included in the menu section for category filtering and cart item count.
- A clean component architecture is used with reusable layout and UI pieces.

## Deployment

To deploy, use Vercel or another Next.js-friendly hosting provider. The app is ready for static prerendering and server-side delivery.

- Connect your GitHub repository to Vercel.
- Ensure `npm install` and `npm run build` complete successfully.
- Publish the `main` branch.
