# UNEBGOH Website

Official website for l'Université Évangélique de l'Église Baptiste Gosen d'Haïti (UNEBGOH).

## 🎓 About

UNEBGOH is an evangelical university in Gros-Morne, Haiti, offering programs in:
- Theology and Religious Sciences
- Education Sciences
- Nursing Sciences

**Mission**: Former pour transformer la société haïtienne (Training to transform Haitian society)

## 🚀 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Playfair Display, Source Sans Pro, Montserrat

## 📁 Project Structure

```
unebgoh-website/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Home page
│   ├── a-propos/            # About page
│   ├── programmes/          # Programs page
│   ├── contact/             # Contact page
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── sitemap.ts           # XML sitemap
│   └── robots.ts            # Robots.txt
├── components/              # React components
│   ├── layout/             # Header, Footer, WhatsApp button
│   ├── home/               # Home page sections
│   ├── about/              # About page sections
│   ├── programs/           # Programs page sections
│   ├── contact/            # Contact page components
│   └── ui/                 # shadcn/ui components
├── lib/                    # Utility functions
└── public/                 # Static assets
    └── images/             # Images and assets
        ├── logo/           # Logo files
        ├── hero/           # Hero images
        ├── team/           # Team photos
        ├── gallery/        # Gallery photos
        └── certificates/   # Official documents
```

## 🎨 Design System

### Colors
- **Primary** (Blue Royal): `#1E3A8A`
- **Secondary** (Cardinal Red): `#B91C1C`
- **Accent** (Gold): `#D4AF37`
- **Neutral**: White `#FFFFFF`, Dark Gray `#1F2937`

### Typography
- **Headings**: Playfair Display
- **Body**: Source Sans Pro
- **CTAs/Buttons**: Montserrat

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
cd unebgoh-website
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📄 Pages

### Home (`/`)
- Hero section with CTA
- Animated statistics
- Why choose UNEBGOH (6 features)
- Faculties preview
- Testimonials carousel
- Final CTA section

### About (`/a-propos`)
- Vision & Mission
- 5 core values
- Interactive history timeline
- PLANEPURNOH section
- Founder's quote

### Programs (`/programmes`)
- Programs filter
- Study duration cards
- Theology faculty programs
- Education sciences programs
- Nursing sciences programs
- Admission requirements accordion

### Contact (`/contact`)
- Contact information cards
- Validated contact form
- Google Maps embed
- Quick action buttons

## 🎯 Features

- ✅ Fully responsive design (mobile-first)
- ✅ Smooth animations with Framer Motion
- ✅ Form validation with Zod
- ✅ SEO optimized (meta tags, Open Graph, structured data)
- ✅ Accessibility compliant (WCAG AA)
- ✅ Performance optimized
- ✅ Sitemap and robots.txt
- ✅ WhatsApp integration
- ✅ French language

## 📱 Contact Information

- **Address**: #153, Rue Stenio Vincent, Gros-Morne, Artibonite, Haïti
- **Phone**: +509 4152-6720, +509 4757-3527, +509 3321-1055
- **Email**: gosenuniversite22@gmail.com
- **Hours**: Mon-Fri 8:00-17:00, Sat 8:00-12:00

## 🖼️ Assets

Place your assets in the `public/images/` directory following this structure:
- `logo/` - Logo files (SVG preferred)
- `hero/` - Hero background images (1920x1080 min)
- `team/` - Team member photos (400x400 square)
- `gallery/` - Campus and event photos
- `certificates/` - Official documents (JPG/PDF)

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically

### Custom Server
1. Build the project: `npm run build`
2. Start: `npm start`
3. Configure reverse proxy (nginx/Apache)

## 📈 Future Enhancements

- [ ] Admissions page (fees, scholarships, application)
- [ ] Team page (profiles with modals)
- [ ] Graduates page (archive, verification system)
- [ ] Gallery page (photos/videos)
- [ ] News/Blog page with CMS
- [ ] Documents page (official documents viewer)
- [ ] Backend integration (Supabase/Firebase)
- [ ] CMS integration (Sanity/Strapi)
- [ ] Multilingual support (Creole)
- [ ] Online application system
- [ ] Diploma verification system

## 📝 License

© 2025 UNEBGOH - All rights reserved

## 👥 Support

For technical support or questions about the website:
- Email: gosenuniversite22@gmail.com
- WhatsApp: +509 4152-6720

---

**Made with ❤️ for UNEBGOH - Former pour Transformer**
