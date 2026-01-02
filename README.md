# 🚀 Premium Portfolio Website

A stunning, modern portfolio website built with cutting-edge technologies featuring glassmorphism design, smooth animations, and a premium user experience.

![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-cyan)

## ✨ Features

- 🎨 **Premium Design**: Glassmorphism effects, gradient backgrounds, and modern aesthetics
- 🌙 **Dark Mode**: Beautiful dark theme optimized for viewing comfort
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- ⚡ **High Performance**: Built with Vite for lightning-fast development and builds
- 🎭 **Smooth Animations**: Framer Motion powered animations throughout
- 🎯 **SEO Optimized**: Proper meta tags and semantic HTML
- 🔧 **Type Safe**: Written in TypeScript for better developer experience

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Utilities**: clsx

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Portofolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 Customization

### Personal Information

Update your personal information in `src/data/portfolio.ts`:
- Name, title, and tagline
- Bio and contact information
- Location and availability status

### Projects

Add or edit your projects in `src/data/portfolio.ts`:
```typescript
{
  id: 1,
  title: 'Your Project',
  description: 'Project description',
  image: 'image-url',
  technologies: ['React', 'Node.js'],
  category: 'web',
  liveUrl: 'https://...',
  githubUrl: 'https://github.com/...',
  featured: true,
}
```

### Experience & Education

Update your work experience and education in `src/data/portfolio.ts`.

### Skills

Modify your skills list in `src/data/portfolio.ts` with your own technologies and proficiency levels.

### Social Links

Update social media links in `src/data/portfolio.ts`.

### Colors & Styling

Customize the color scheme in `tailwind.config.js`:
- Primary colors
- Accent colors
- Dark mode colors
- Animations and effects

## 📁 Project Structure

```
Portofolio/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── sections/   # Page sections (Hero, About, etc.)
│   │   ├── ui/         # Reusable UI components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── data/           # Portfolio data
│   ├── types/          # TypeScript types
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Vite and deploy

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/yourrepo",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**Your Name**
- Website: [yourwebsite.com](https://yourwebsite.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [@yourprofile](https://linkedin.com/in/yourprofile)

---

⭐ Star this repo if you found it helpful!
