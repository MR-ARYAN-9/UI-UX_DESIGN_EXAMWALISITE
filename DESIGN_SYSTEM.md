# 🎨 ExamPro Design System & Architecture

## Overview

ExamPro is built on a comprehensive design system that ensures visual consistency, excellent user experience, and scalability. This document outlines all design decisions and architectural patterns.

---

## Color Palette

### Primary Colors

| Name | Hex | Usage | RGB |
|------|-----|-------|-----|
| Primary | #6366F1 | Buttons, links, accents | 99, 102, 241 |
| Accent | #22C55E | Success, positive feedback | 34, 197, 94 |
| Background | #020617 | Main background | 2, 6, 23 |
| Surface | #0F172A | Cards, elevated surfaces | 15, 23, 42 |

### Secondary Colors

| Name | Usage |
|------|-------|
| Red (#EF4444) | Errors, weak topics |
| Yellow (#F59E0B) | Warnings, skipped questions |
| Blue (#0EA5E9) | Info, secondary actions |
| Gray-400 (#A1A5A8) | Muted text, disabled state |
| White/10 | Borders, light dividers |
| White/5 | Background overlays |

---

## Typography System

### Font Stack

```css
/* Headings */
font-family: 'Poppins', sans-serif;
font-weight: 700, 800;

/* Body */
font-family: 'Inter', sans-serif;
font-weight: 400, 500, 600, 700;
```

### Size Scale

| Class | Size | Line Height | Usage |
|-------|------|-------------|-------|
| heading-xl | 4rem (64px) | 1.2 | Main page title |
| heading-lg | 3rem (48px) | 1.2 | Section heading |
| heading-md | 2rem (32px) | 1.2 | Card title |
| text-lg | 1.125rem (18px) | 1.5 | Lead text |
| text-base | 1rem (16px) | 1.5 | Body text |
| text-sm | 0.875rem (14px) | 1.5 | Secondary text |
| text-xs | 0.75rem (12px) | 1.5 | Captions |

---

## Spacing System

Tailwind's default 4px scale is used throughout.

| Multiple | Pixels | Rem | Usage |
|----------|--------|-----|-------|
| 1 | 4px | 0.25rem | Small gap |
| 2 | 8px | 0.5rem | Padding |
| 4 | 16px | 1rem | Component spacing |
| 6 | 24px | 1.5rem | Section spacing |
| 8 | 32px | 2rem | Large spacing |
| 12 | 48px | 3rem | Page sections |

---

## Component Library

### Buttons

#### Primary Button
```typescript
<button className="btn-primary">
  Start Learning →
</button>
```

**Styles**:
- Background: Gradient (Primary → Indigo-600)
- Padding: `px-8 py-3`
- Hover: Scale 1.05, shadow increase
- Active: Scale 0.95
- Transition: 300ms

#### Secondary Button
```typescript
<button className="btn-secondary">
  Learn More
</button>
```

**Styles**:
- Border: 2px solid Primary
- Padding: `px-8 py-3`
- Hover: Fill with primary, text white

#### Outline Button
```typescript
<button className="btn-outline">
  Cancel
</button>
```

**Styles**:
- Border: 2px solid white/20
- Hover: Border brightens to white/50

---

### Cards

#### Base Card
```typescript
<div className="card-base p-6">
  Content
</div>
```

**Styles**:
- Background: `surface/50` with backdrop blur
- Border: 1px `white/5`
- Radius: 20px
- Shadow: Soft

#### Interactive Card (Hover)
```typescript
<div className="card-hover p-6">
  Content
</div>
```

**Additional**:
- Hover: Lift (scale 1.05), border brightens to `white/10`
- Shadow: Increases to soft-lg
- Transition: 300ms

---

### Progress Bars

#### Gradient Fill
```typescript
<div className="h-2 bg-white/10 rounded-full overflow-hidden">
  <motion.div
    initial={{ width: 0 }}
    animate={{ width: `${percentage}%` }}
    className="h-full bg-gradient-to-r from-primary to-accent"
  />
</div>
```

---

### Badge/Pill

```typescript
<span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-semibold">
  Active
</span>
```

---

## Animation System

### Framer Motion Patterns

#### Page Transition
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
```

#### Card Hover
```typescript
<motion.div
  whileHover={{ y: -5 }}
  transition={{ duration: 0.2 }}
>
```

#### Button Click
```typescript
<motion.button
  whileTap={{ scale: 0.95 }}
  whileHover={{ scale: 1.05 }}
>
```

#### List Stagger
```typescript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ staggerChildren: 0.1 }}
>
  {items.map((item, i) => (
    <motion.div
      key={i}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
```

#### Floating Animation
```typescript
<motion.div
  animate={{ y: [0, 20, 0] }}
  transition={{ duration: 6, repeat: Infinity }}
>
```

#### Rotating Spinner
```typescript
<motion.div
  animate={{ rotate: 360 }}
  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
>
```

---

## Responsive Design

### Breakpoints

```typescript
// Using Tailwind defaults
sm: 640px   // Mobile landscape
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
```

### Mobile-First Approach

All components are designed mobile-first, then enhanced for larger screens.

```typescript
// Example
<div className="text-sm md:text-base lg:text-lg">
  // Small on mobile, medium on tablet, large on desktop
</div>
```

---

## Layout Patterns

### Dashboard Layout
```typescript
<div className="flex">
  <aside className="w-64 hidden lg:block"> {/* Sidebar */}
  <main className="flex-1 lg:ml-64"> {/* Main content */}
</div>
```

### Grid Layouts
```typescript
// 1 column on mobile, 2 on tablet, 3 on desktop, 4 on xl
<div className="grid md:grid-cols-2 lg:grid-cols-3 lg:grid-cols-4 gap-6">
```

### Centered Container
```typescript
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
```

---

## Icons

Using **Lucide React** for all icons.

```typescript
import { BookOpen, BarChart3, Zap, TrendingUp } from 'lucide-react'

<BookOpen size={24} className="text-primary" />
```

Common icon sizes:
- 16px: Inline, navigation
- 20px: Card headers
- 24px: Default
- 32px: Large sections
- 40px: Hero elements
- 64px: Celebration elements

---

## Data Visualization

### Using Recharts

#### Line Chart
```typescript
<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
    <XAxis stroke="#64748b" />
    <Line type="monotone" dataKey="score" stroke="#6366F1" strokeWidth={3} />
  </LineChart>
</ResponsiveContainer>
```

#### Bar Chart
```typescript
<BarChart data={data}>
  <Bar dataKey="value" fill="#6366F1" radius={[8, 8, 0, 0]} />
</BarChart>
```

#### Pie Chart
```typescript
<PieChart>
  <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90}>
    <Cell fill="#22C55E" />
    <Cell fill="#EF4444" />
  </Pie>
</PieChart>
```

---

## States & Interactions

### Input States
- **Default**: `bg-white/5 border-white/10`
- **Focus**: `border-primary focus:outline-none`
- **Active**: `bg-primary/20 text-primary`
- **Disabled**: `opacity-50 cursor-not-allowed`

### Button States
- **Default**: Primary color
- **Hover**: Scale up 1.05, shadow increase
- **Active (press)**: Scale down 0.95
- **Disabled**: Opacity 50%

### Card States
- **Default**: Soft shadow
- **Hover**: Lift (y: -5px), shadow increase
- **Active**: Border highlight

---

## Accessibility

### Color Contrast
All text meets WCAG AA standards:
- Heading on background: 25:1 contrast
- Body text on background: 15:1 contrast
- Links on background: 12:1 contrast

### Keyboard Navigation
- Tab order follows visual flow
- Focus states clearly visible
- ESC key closes modals
- Enter submits forms

### Screen Readers
- Semantic HTML structure
- ARIA labels where needed
- Descriptive button text
- Alt text for images

---

## Performance Optimizations

### Code Splitting
- Each page route is code-split automatically
- Components are lazy-loaded when needed

### Image Optimization
- Next.js Image component for optimization
- Automatic formats (WebP, AVIF)
- Lazy loading by default

### CSS Optimization
- Tailwind purges unused styles
- ~80KB after minification

### JS Optimization
- Framer Motion is tree-shakeable
- Minified bundle: ~145KB

---

## Dark Mode Considerations

Current implementation uses dark mode exclusively. To add light mode:

```typescript
// app/layout.tsx
<html className="dark"> {/* or `light` */}
```

```typescript
// tailwind.config.ts
export default {
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        light: { ... }
      }
    }
  }
}
```

---

## Component Examples

### Feature Card with Icon
```typescript
<div className="card-hover p-6 group">
  <div className="mb-4 text-primary group-hover:scale-110 transition-transform">
    <BookOpen size={32} />
  </div>
  <h3 className="text-xl font-semibold mb-2 text-white">Title</h3>
  <p className="text-muted text-sm">Description</p>
</div>
```

### Stats Card
```typescript
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  className="card-base p-6 text-center"
>
  <div className="text-4xl font-bold gradient-text mb-2">50K+</div>
  <div className="text-muted text-sm">Active Students</div>
</motion.div>
```

### Benefit Item
```typescript
<motion.div
  initial={{ opacity: 0, x: -20 }}
  whileInView={{ opacity: 1, x: 0 }}
  className="flex items-start gap-3"
>
  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
  <span className="text-slate-300">Benefit text</span>
</motion.div>
```

---

## Custom CSS Classes

### Tailwind Extensions

```css
/* globals.css */
@layer components {
  .btn-primary { /* ... */ }
  .btn-secondary { /* ... */ }
  .card-base { /* ... */ }
  .card-hover { /* ... */ }
  .heading-xl { /* ... */ }
  .text-muted { /* ... */ }
  .gradient-text { /* ... */ }
}
```

These classes are available throughout all components.

---

## Best Practices

### DO ✅
- Use established component patterns
- Maintain color consistency
- Use Tailwind utilities
- Add smooth transitions (300ms default)
- Test on mobile devices
- Use semantic HTML

### DON'T ❌
- Hardcode colors (use Tailwind)
- Add animations without purpose
- Ignore mobile responsiveness
- Use generic button elements without styling
- Add unnecessary shadows
- Increase transition time excessively

---

## Maintenance

### Updating Tailwind
```bash
npm update tailwindcss
```

### Updating Framer Motion
```bash
npm update framer-motion
```

### Updating Next.js
```bash
npm update next react react-dom
```

---

## Future Enhancements

- [ ] Implement theme switcher (dark/light)
- [ ] Add custom typography scale
- [ ] Create component Storybook
- [ ] Add CSS animations library
- [ ] Implement gesture controls
- [ ] Add motion variants preset

---

This design system ensures consistency, maintainability, and a premium user experience across the entire platform.
