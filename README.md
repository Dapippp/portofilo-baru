# 🎨 Premium Portfolio Website

Portfolio website modern dan responsive yang dibuat dengan React, TypeScript, dan Tailwind CSS.

![Portfolio Preview](https://img.shields.io/badge/Status-Ready-success)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## ✨ Features

- 🎯 **Fully Responsive** - Optimal untuk semua device (mobile, tablet, desktop)
- ⚡ **Fast Performance** - Build size 119 KB (gzipped)
- 🎨 **Modern Design** - Glassmorphism effects dengan animasi smooth
- 🌙 **Dark Theme** - Premium dark color scheme
- 📱 **Mobile-First** - Perfect experience di smartphone
- ♿ **SEO Optimized** - Meta tags dan semantic HTML
- 🎭 **Smooth Animations** - Framer Motion animations

## 🛠️ Tech Stack

- **Framework**: React 18 dengan Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Build Tool**: Vite

## 📦 Sections

1. **Hero** - Intro dengan animated background dan rotating roles
2. **About** - Bio, skills showcase dengan progress bars
3. **Projects** - Filterable project gallery
4. **Experience** - Timeline untuk work experience & education
5. **Contact** - Contact form dengan validation

## 🚀 Quick Start

### Installation

```bash
# Clone repository
git clone https://github.com/dapip/portfolio-premium.git

# Navigate to folder
cd portfolio-premium

# Install dependencies
npm install

# Run development server
npm run dev
```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📝 Customization

### Update Personal Information

Edit `src/data/portfolio.ts`:

```typescript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  email: "your@email.com",
  // ... other settings
};
```

### Modify Projects, Experience, Skills

All data tersimpan di `src/data/portfolio.ts` - mudah untuk customize!

### Change Colors

Edit `tailwind.config.js` untuk custom color scheme:

```javascript
colors: {
    primary: { /* your colors */ },
    accent: { /* your colors */ },
}
```

## 📱 Mobile Responsive

Website fully tested di:

- ✅ iPhone (12 Pro, 13, 14, etc.)
- ✅ Android devices
- ✅ Tablets (iPad, Galaxy Tab)
- ✅ Desktop browsers

## 🌐 Deploy

### Netlify Drop (Recommended)

1. Build project: `npm run build`
2. Drag `dist` folder ke [Netlify Drop](https://app.netlify.com/drop)
3. Done! 🎉

### Vercel

```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages

```bash
npm run build
# Push dist folder to gh-pages branch
```

## 📄 License

MIT License - feel free to use for your own portfolio!

## 👤 Author

**Davif Adi Prayogo (Dapip)**

- Email: davifadi45@gmail.com
- GitHub: [@dapip](https://github.com/dapip)

---

Made with ❤️ by Davif Adi Prayogo
