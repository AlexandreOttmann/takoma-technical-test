# Skillex Online Education - Frontend Replica

A replica of the [Skillex Webflow template](https://skillex.webflow.io/) built with modern web technologies. The idea was to replicate the design and functionality of the original template as closely as possible under **2 hours**.

![Skillex Preview](https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=400&fit=crop)

## 🚀 Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth, professional animations

## ✨ Features

- **Responsive Design** - Fully responsive across all device sizes
- **Smooth Animations** - Entrance animations, hover effects, and scroll-triggered animations
- **Interactive Components**:
  - Fixed header with scroll detection
  - Animated hero cards with hover effects
  - Tab-based category filtering
  - Customer testimonial carousel
  - Newsletter signup form
  - Interactive video player placeholder

## 📦 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🎨 Component Structure

```
src/
├── components/
│   ├── Header.tsx        # Fixed navigation header
│   ├── Hero.tsx          # Hero section with animated cards
│   ├── Categories.tsx    # Tabbed course categories
│   ├── Skills.tsx        # Skills section with stats
│   ├── Testimonials.tsx  # Customer testimonials carousel
│   └── Footer.tsx        # Footer with newsletter signup
├── App.tsx               # Main app component
├── index.css             # Tailwind CSS imports
└── main.tsx              # App entry point
```

## 🎬 Animations

The application uses Framer Motion for smooth, performant animations:

- **Header**: Slide down on page load
- **Hero Cards**: Staggered entrance with rotation and hover effects
- **Sections**: Fade and slide up on scroll into view
- **Testimonials**: Smooth sliding carousel with navigation
- **Hover Effects**: Scale, shadow, and color transitions on interactive elements

## 🎯 Key Features Implemented

### 1. Header
- Fixed positioning with background change on scroll
- Smooth animations on initial load
- Responsive navigation menu

### 2. Hero Section
- Large, bold typography
- Animated course cards with:
  - Background images
  - Gradient overlays
  - Staggered entrance animations
  - Rotation and positioning effects
  - Hover interactions
- Search form with custom-styled button

### 3. Categories Section
- Tab-based navigation
- Grid layout of course cards
- Hover effects on course cards
- Emoji icons for visual interest

### 4. Skills Section
- Two-column layout
- Stats counters with large numbers
- Feature cards with icons
- Video player placeholder with play button

### 5. Testimonials
- Horizontal carousel with smooth sliding
- Navigation buttons
- Gradient backgrounds on testimonial cards
- Disabled state handling

### 6. Footer
- Multi-column layout
- Newsletter signup form
- Social media links with hover effects
- Responsive design

## 🎨 Design Decisions

1. **Color Scheme**: Maintained the original design's color palette with:
   - Gray-900 for primary text
   - Lime-400 for primary CTA buttons
   - Blue accents for branding
   - Gradient overlays on cards

2. **Typography**: Bold, modern typography with clear hierarchy

3. **Spacing**: Generous padding and margins for breathing room

4. **Animations**: Subtle, professional animations that enhance UX without being distracting

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile (< 768px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

## 🔧 Customization

### Changing Colors

Edit the Tailwind configuration or use inline classes. Key colors:
- Primary CTA: `bg-lime-400`
- Text: `text-gray-900`
- Accent: `text-blue-600`

### Adding New Sections

Follow the existing pattern:
1. Create a new component in `src/components/`
2. Import Framer Motion for animations
3. Add to `App.tsx`

### Modifying Animations

Animation parameters are in each component. Adjust:
- `duration`: Animation length
- `delay`: Stagger timing
- `initial/animate`: Start and end states

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This is a learning project replicating the Skillex Webflow template for educational purposes.

## 🙏 Credits

- Original Design: [Halo Lab](https://www.halolab.com/)
- Template: [Skillex Webflow](https://skillex.webflow.io/)
- Images: [Unsplash](https://unsplash.com/)

## 🤝 Contributing

This is a demonstration project, but feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or issues, please open an issue on the repository.

---

Made with ❤️ using React, TypeScript, Tailwind CSS, and Framer Motion
# takoma-technical-test
