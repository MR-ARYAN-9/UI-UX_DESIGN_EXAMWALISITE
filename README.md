# ExamPro - Premium Exam Preparation Platform

A modern, intelligent exam preparation platform built with Next.js, Tailwind CSS, and Framer Motion. Designed to transform cluttered content-based websites into premium, structured learning products.

## 🎯 Project Vision

ExamPro guides students through a complete learning journey:

**Landing → Select Exam → Dashboard → Study → Practice → Analyze → Improve**

The experience feels like a high-quality SaaS product, not a basic website.

## 🚀 Features

### ✨ Core Features

- **Smart Dashboard**: Personalized progress tracking with visual charts
- **Structured Content**: Organized study materials with clear hierarchy
- **Practice Tests**: Interactive test interface with mini animations
- **Performance Analytics**: Detailed insights on strengths and weaknesses
- **Adaptive Learning**: Content recommendations based on performance
- **Daily Streaks**: Motivation tracking and engagement indicators
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop

### 🎨 Design Highlights

- **Modern UI**: Clean, premium interface with soft shadows and smooth transitions
- **Micro-interactions**: Button hovers, card lifts, smooth page transitions
- **Smooth Animations**: Framer Motion-powered animations
- **Custom Cursor**: Subtle premium cursor effects
- **Dark Theme**: Professional dark mode with indigo and green accents

### 🌟 **NEW: Premium Animations & Effects** 🎬

Experience an **award-winning, futuristic interface** inspired by Apple, Stripe, Linear, and Awwwards:

**Advanced Features:**
- ✨ **Animated Particle Background**: Canvas-based floating particles with physics simulation
- 🎪 **Glassmorphism**: Premium frosted glass effect with blur and transparency
- 💫 **Floating Elements**: Magnetic elements that respond to mouse movement
- ✨ **Neon Glow Effects**: Premium glowing text and borders
- 📊 **Animated Counters**: Smooth number animations for stats
- 📈 **Animated Progress Bars**: Smooth width transitions with glow
- 🎨 **Gradient Animations**: Multi-color gradients flowing through text
- 🔄 **Rotating Icons**: Continuously rotating elements for "liveness"
- 🎯 **Hover Lift Effects**: Cards elevate with expanding shadows
- 🌊 **Staggered Animations**: Sequential item animations for visual storytelling
- 🎭 **Page Transitions**: Smooth fade + scale entrance animations

**Pages with Full Animation Integration:**
- Landing page: Animated background, floating shapes, gradient text, animated counters
- Dashboard: Glassmorphic cards, animated stats, rotating icons, glow pulses
- All pages: Smooth transitions, interactive hover effects, premium feel

📖 **Documentation:** See [PREMIUM_ANIMATIONS.md](./PREMIUM_ANIMATIONS.md) and [PLATFORM_SHOWCASE.md](./PLATFORM_SHOWCASE.md)

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Fonts**: Poppins (Headings), Inter (Body)

## 📁 Project Structure

```
app/
├── components/
│   ├── ui/
│   │   ├── Button.tsx          # Reusable button component
│   │   ├── Loading.tsx         # Loading spinner & transitions
│   │   └── RadioGroup.tsx      # Radio group for forms
│   ├── Navigation.tsx          # Navbar & Footer
│   ├── Hero.tsx               # Landing page hero section
│   ├── Features.tsx           # Features showcase section
│   └── Cards.tsx              # Reusable card components
├── lib/
│   └── utils.ts               # Utility functions
├── globals.css                # Global styles & design system
├── layout.tsx                 # Root layout
├── page.tsx                   # Landing page
├── exams/
│   └── page.tsx              # Exam selection page
├── dashboard/
│   └── page.tsx              # Dashboard with analytics
├── study/
│   └── page.tsx              # Study materials page
├── test/
│   └── page.tsx              # Practice test interface
└── results/
    └── page.tsx              # Results & analysis page
```

## 🎨 Design System

### Colors

```
Primary:    #6366F1 (Indigo)
Accent:     #22C55E (Green)
Background: #020617 (Dark Slate)
Surface:    #0F172A (Dark Blue)
```

### Typography

- **Headings**: Poppins Bold/ExtraBold
- **Body**: Inter Regular/Medium/Semibold
- **Sizes**: XL (5xl), LG (4xl), MD (3xl)

### Components

- **Card Radius**: 20px (rounded-card)
- **Shadows**: Soft (soft), Soft Large (soft-lg)
- **Spacing**: 4px base unit (Tailwind default)

## 📄 Pages

### 1. **Landing Page** (`/`)
- Hero section with headline "Crack Exams Smarter"
- Features showcase
- Stats display
- Call-to-action buttons

### 2. **Exam Selection** (`/exams`)
- Grid of exam categories (JEE, NEET, UPSC)
- Exam details with topic/question counts
- Easy navigation to dashboard

### 3. **Dashboard** (`/dashboard`)
- Personalized greeting
- Key metrics (streak, daily goal, weekly progress, topics)
- Weekly progress chart
- Topic distribution
- Weak topics section
- Recently accessed content
- Sidebar navigation

### 4. **Study Materials** (`/study`)
- Sidebar with organized topics
- Main content area with lessons
- Content sections (introduction, formulas, key points)
- Topic navigation
- Practice test CTA

### 5. **Practice Test** (`/test`)
- Clean question interface
- Multiple choice options
- Question timer
- Progress indicator
- Question navigator
- Next/Previous navigation

### 6. **Results** (`/results`)
- Score summary with percentage
- Detailed breakdown (correct/incorrect/skipped)
- Topic-wise performance
- Answer distribution pie chart
- Strengths section
- Areas to improve section
- Personalized recommendations
- Action buttons to review or try another test

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Open in browser:**
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 📚 Key Components

### Navigation
- **Navbar**: Fixed top navigation with logo and CTA
- **Footer**: Multi-column footer with links and info
- **Sidebar**: Dashboard sidebar with navigation

### Cards
- **FeatureCard**: Icon + title + description
- **StatsCard**: Large number display
- **BenefitItem**: Checkmark + text

### Interactive Elements
- **Buttons**: Primary, secondary, outline variants
- **Progress Bars**: Animated progress indicators
- **Charts**: Line, bar, and pie charts
- **Forms**: Radio groups and input fields

## ✨ Micro-interactions

- Button hover: Scale + glow effect
- Card hover: Lift + subtle shadow increase
- Page transitions: Fade + slide animations
- List items: Stagger animations
- Progress bars: Animated fill
- Charts: Animated data visualization

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All pages are fully responsive with mobile-first design.

## 🎯 Customization

### Change Colors

Edit `app/tailwind.config.ts`:
```typescript
colors: {
  primary: '#YourColor',
  accent: '#YourColor',
  background: '#YourColor',
}
```

### Change Fonts

Edit `app/layout.tsx`:
```typescript
import { YourFont } from 'next/font/google'
```

### Modify Animations

Edit component files and adjust Framer Motion `variants` and `transitions`.

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "next": "^15.1.6",
  "framer-motion": "^11.11.0",
  "recharts": "^2.15.0",
  "lucide-react": "^0.408.0",
  "tailwindcss": "^3.4.1"
}
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Import project on Vercel.com
3. Click Deploy

### Deploy to Other Platforms

The project is a standard Next.js application and can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Heroku
- DigitalOcean

## 📝 Future Enhancements

- [ ] User authentication
- [ ] Database integration
- [ ] AI-powered learning recommendations
- [ ] Real-time progress sync
- [ ] Video content integration
- [ ] Community forums
- [ ] Leaderboards
- [ ] Mobile native app

## 🤝 Contributing

This is a template project. Feel free to modify and extend it based on your needs.

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Recharts Documentation](https://recharts.org/)

---

**Built with ❤️ for students preparing for their exams.**
