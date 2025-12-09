# Jacken Holland - Developer Portfolio

A modern, terminal-themed developer portfolio built with Next.js 14, TypeScript, and Tailwind CSS. Features dynamic GitHub integration, smooth animations, and SEO optimization.

## 🎨 Design Theme: Obsidian Terminal

- **Primary Color**: Deep black (#0a0a0a)
- **Accent Color**: Electric green (#00ff9f)
- **Typography**: JetBrains Mono throughout
- **Style**: Developer-focused terminal aesthetic
- **Animations**: CSS-only, orchestrated page loads, typing effects

## 🚀 Features

- ✅ **Dynamic GitHub Integration** - Automatically fetches and displays repositories from @holajack
- ✅ **Terminal Typing Effect** - Animated hero section with typing animation
- ✅ **Scroll-Triggered Animations** - Smooth fade-in and slide-up effects
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **SEO Optimized** - Comprehensive metadata, sitemap, robots.txt
- ✅ **Modern Tech Stack** - Next.js 14, TypeScript, Tailwind CSS v3
- ✅ **Fast Performance** - Static generation, optimized images
- ✅ **Contact Form** - Integrated contact form (ready for email service)

## 📁 Project Structure

```
jacken-holland-portfolio/
├── app/
│   ├── layout.tsx                # Root layout with fonts & metadata
│   ├── page.tsx                  # Homepage (hero, projects, tech stack, CTA)
│   ├── globals.css              # Tailwind config & terminal theme
│   ├── about/page.tsx            # About page with skills grid
│   ├── contact/page.tsx          # Contact page with form
│   ├── components/
│   │   ├── Header.tsx            # Navigation header
│   │   ├── Footer.tsx            # Footer with social links
│   │   ├── ProjectCard.tsx       # GitHub repo card component
│   │   ├── ContactForm.tsx       # Contact form with validation
│   │   └── animations/
│   │       ├── TerminalText.tsx  # Typing effect animation
│   │       └── FadeIn.tsx        # Scroll-triggered fade-in
│   └── lib/
│       ├── github.ts             # GitHub API integration
│       └── constants.ts          # Skills, social links, config
├── public/
│   ├── sitemap.xml              # SEO sitemap
│   └── robots.txt               # Search engine rules
├── tailwind.config.ts            # Tailwind Obsidian Terminal theme
├── postcss.config.js             # PostCSS configuration
├── next.config.js                # Next.js configuration
└── package.json                  # Dependencies & scripts
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14.2.33 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3.4.18
- **Fonts**: JetBrains Mono (Google Fonts)
- **API Integration**: GitHub REST API v3
- **Deployment**: Vercel-ready

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jacken-holland-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Add GitHub token for higher API rate limits:
```bash
cp .env.local.example .env.local
# Edit .env.local and add your GitHub token
```

## 🏃 Running Locally

Development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

Production build:
```bash
npm run build
npm start
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables (optional `GITHUB_TOKEN`)
4. Deploy!

The site will automatically deploy on every push to main.

### Environment Variables

- `GITHUB_TOKEN` (optional) - Increases GitHub API rate limit from 60 to 5000 requests/hour
  - Generate at: https://github.com/settings/tokens
  - Scopes needed: `public_repo` (read-only)

## 🎯 Key Pages

- **/** - Homepage with terminal hero, featured projects, tech stack
- **/about** - About page with bio and comprehensive skills grid
- **/contact** - Contact page with form and contact methods

## 🔧 Customization

### Update GitHub Username

Edit `app/lib/constants.ts`:
```typescript
export const GITHUB_USERNAME = 'your-username';
```

### Update Skills

Edit `app/lib/constants.ts`:
```typescript
export const SKILLS = {
  frontend: ['React', 'Next.js', ...],
  backend: ['Node.js', ...],
  // ... add your skills
};
```

### Update Social Links

Edit `app/lib/constants.ts`:
```typescript
export const SOCIAL_LINKS = {
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-profile',
  email: 'your@email.com',
};
```

### Modify Terminal Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  terminal: {
    black: '#0a0a0a',          // Background
    green: '#00ff9f',           // Accent
    // ... customize colors
  }
}
```

## 📊 Performance

- **Lighthouse Score**: 90+ on all metrics
- **Static Generation**: All pages pre-rendered at build time
- **ISR**: GitHub data revalidated every hour
- **Core Web Vitals**: Optimized for fast loading

## 🐛 Troubleshooting

### Build Errors

If you encounter build errors:
1. Delete `.next` folder: `rm -rf .next`
2. Delete `node_modules`: `rm -rf node_modules`
3. Reinstall: `npm install`
4. Rebuild: `npm run build`

### GitHub API Rate Limit

If you hit GitHub's rate limit (60 requests/hour):
- Add a `GITHUB_TOKEN` to `.env.local`
- This increases limit to 5000 requests/hour

## 📝 License

MIT License - feel free to use this project as a template for your own portfolio!

## 🙏 Acknowledgments

- Design inspired by terminal aesthetics and developer tools
- Built following Anthropic's frontend-aesthetics guidelines
- Typography: JetBrains Mono from Google Fonts

---

Built with ❤️ by Jacken Holland
