# 📚 Islamic Book Hub

A modern, beautifully designed web application for discovering and accessing authentic Islamic books. Built with Next.js 16 and featuring a professional UI with smooth animations and excellent user experience.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss)

## ✨ Features

### 📖 Book Library

- **128 Authentic Islamic Books** catalogued across 20+ categories
- **Advanced Search** with instant filtering across titles, authors, and tags
- **Category Navigation** for easy browsing (Aqeedah, Fiqh, Hadith, Quran Studies, Seerah, and more)
- **Book Metadata** including author, category, subcategory, tags, and descriptions

### 🎨 Modern UI/UX Design

- **Professional Interface** inspired by contemporary book discovery platforms
- **Gradient Book Covers** with unique category-based color schemes
- **Geometric Patterns** for visual appeal and Islamic aesthetic
- **Hover Interactions** with smooth animations and quick actions
- **Loading Skeletons** with shimmer effects for better perceived performance
- **Empty States** with helpful messaging and suggestions

### 🚀 Interactive Features

- **Ripple Effects** on all interactive elements
- **Staggered Grid Animations** for book card entrance
- **Keyboard Shortcuts** (⌘K / Ctrl+K for search)
- **Smooth Transitions** throughout the interface
- **Animated Statistics** dashboard with number counters
- **Mobile Navigation** with slide-out sidebar and overlay

### 📱 Responsive Design

- **Mobile-First** approach with touch-friendly interactions
- **Tablet Optimized** with adaptive grid layouts
- **Desktop Enhanced** with multi-column displays and fixed sidebar
- **PWA Ready** with manifest for installable app experience

### ♿ Accessibility

- **Keyboard Navigation** support
- **Focus States** with visible outlines
- **ARIA Labels** for screen readers
- **Reduced Motion** support for accessibility preferences
- **Semantic HTML** structure

## 🛠️ Tech Stack

- **Framework:** [Next.js 16.1.6](https://nextjs.org) with App Router & Turbopack
- **Language:** [TypeScript 5](https://www.typescriptlang.org)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com)
- **Animations:** Custom CSS keyframes with ripple effects
- **Icons:** Inline SVG (Heroicons style)
- **Deployment:** Optimized for [Vercel](https://vercel.com)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd islamic-book-hub
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
islamic-book-hub/
├── app/
│   ├── page.tsx              # Main home page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles & animations
│   └── manifest.ts           # PWA manifest
├── components/
│   ├── EnhancedBookCard.tsx  # Book card with gradients & animations
│   ├── NavigationSidebar.tsx # Fixed sidebar with mobile toggle
│   ├── EnhancedSearchBar.tsx # Search with keyboard shortcuts
│   ├── EnhancedStats.tsx     # Animated statistics dashboard
│   ├── EmptyState.tsx        # Beautiful empty state
│   └── LoadingSkeleton.tsx   # Shimmer loading screens
├── lib/
│   ├── books-data.ts         # 128 books catalog
│   ├── types.ts              # TypeScript interfaces
│   ├── design-tokens.ts      # Design system tokens
│   └── utils.ts              # Utility functions (ripple effect)
└── public/                   # Static assets
```

## 🎨 Design System

### Color Palette

- **Primary:** Islamic Green (#059669 - Emerald 600)
- **Secondary:** Gold Accents (#F59E0B - Amber 500)
- **Category Gradients:** 20+ unique combinations for visual categorization

### Typography

- **Headings:** Bold, large sizes (text-4xl, text-5xl)
- **Body:** Medium weight, comfortable reading
- **Metadata:** Small, muted for secondary information

### Animations

- **Fade In Up:** Staggered card entrance
- **Shimmer:** Loading skeleton effect
- **Ripple:** Button click feedback
- **Hover:** Scale, shadow, and color transitions

## 📚 Book Categories

The library includes books across these categories:

- Aqeedah (Islamic Creed)
- Fiqh (Islamic Jurisprudence)
- Hadith Collections
- Hadith Sciences
- Quran Studies
- Seerah (Prophet's Biography)
- Biographies of Companions
- Seeking Knowledge
- Spirituality & Purification
- Manners & Ethics
- Family & Marriage
- Dawah (Islamic Propagation)
- Children's Education
- General Islamic Knowledge
- Islamic History
- Islamic Politics
- Islamic Economics

## 🚀 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and configure build settings
4. Deploy with one click

### Manual Deployment

```bash
npm run build
vercel deploy --prod
```

## 🗺️ Roadmap

### Phase 2 - Enhanced Features

- [ ] PDF preview modal
- [ ] Bookmark functionality
- [ ] Reading list management
- [ ] Recently viewed tracking
- [ ] Advanced filters (language, author, date)
- [ ] Sort options (rating, views, alphabetical)

### Phase 3 - User Features

- [ ] User accounts and authentication
- [ ] Reading progress tracking
- [ ] Notes and highlights
- [ ] Collections/playlists
- [ ] Social sharing
- [ ] Dark mode support

### Phase 4 - Performance

- [ ] Virtual scrolling for large lists
- [ ] Image lazy loading optimization
- [ ] Service worker for offline support
- [ ] Enhanced PWA capabilities
- [ ] SEO optimization

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Design inspiration from BookBase (Figma Community)
- Book collection: 128 authentic Islamic texts
- Icons: Heroicons style inline SVG
- Font: Geist Sans by Vercel

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Built with ❤️ for the Muslim community**
