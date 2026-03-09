# Vatsal Varshney - AI/ML Engineer Portfolio

A professional AI/ML engineer portfolio website built with Next.js, Tailwind CSS, and Framer Motion. The portfolio presents Vatsal Varshney as an AI engineer and intelligent-systems builder, featuring AI systems, projects, developer dashboard, and research interests.

## Features

- **Hero Section**: Identity presentation with role, focus areas, and CTAs
- **AI Systems Section**: Showcase of AI systems built with pipeline diagrams
- **Projects Section**: Research-style project cards with problem statements, ML approaches, and technologies
- **Developer Dashboard**: Platform statistics (LeetCode, Codeforces, GitHub, LinkedIn)
- **Research & Learning**: Technical interests with proficiency indicators
- **Leadership Experience**: CDO role at Skillkug
- **Contact Section**: Social links and email

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Chart.js / React ChartJS 2

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and sign in
3. Click "Add New Project" and select your repository
4. Click "Deploy" - Vercel will automatically detect Next.js

### Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com) and sign in
3. Click "Add new site" > "Import an existing project"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18
6. Click "Deploy"

## Project Structure

```
portfolio/
├── src/
│   └── app/
│       ├── globals.css      # Global styles and animations
│       ├── layout.tsx      # Root layout
│       └── page.tsx       # Main portfolio page
├── public/
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── postcss.config.js
```

## Customization

- Edit `src/app/page.tsx` to modify content
- Update `tailwind.config.js` for custom colors
- Modify `src/app/globals.css` for additional styles

## License

MIT

