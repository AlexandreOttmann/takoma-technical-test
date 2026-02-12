# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### 1. Navigate to the project directory
```bash
cd my-project
```

### 2. Start the development server
```bash
npm run dev
```

### 3. Open your browser
The app will be running at: **http://localhost:5173/**

That's it! The application is now running with hot module replacement (HMR) enabled.

## 📝 What You'll See

The application is a complete replica of the Skillex online education platform featuring:

### ✨ Interactive Features
- **Fixed Header**: Becomes solid white with shadow when you scroll
- **Animated Hero Cards**: Hover over the colorful cards in the hero section
- **Category Tabs**: Click different categories to switch views
- **Testimonials Carousel**: Use the navigation arrows to scroll through reviews
- **Forms**: Try the search bar and newsletter signup (UI only, no backend)

### 🎬 Animations to Notice
1. **On Page Load**: Watch the header slide down and hero cards animate in
2. **On Scroll**: Sections fade and slide up as they enter the viewport
3. **On Hover**: Cards scale up and shadows expand
4. **Hero Cards**: Rotate and position themselves with smooth transitions

## 🛠️ Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |

## 📱 Testing Responsive Design

Resize your browser window or use Chrome DevTools Device Mode to see:
- **Mobile** (< 768px): Stacked layout, simplified navigation
- **Tablet** (768px - 1024px): Adjusted grid layouts
- **Desktop** (> 1024px): Full multi-column layouts

## 🎨 Key Technologies

- **React 18** with TypeScript for type safety
- **Tailwind CSS v4** for styling (using the new @tailwindcss/vite plugin)
- **Framer Motion** for all animations
- **Vite** for lightning-fast development

## 📂 Project Structure

```
my-project/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx       # Navigation with scroll detection
│   │   ├── Hero.tsx         # Animated hero with cards
│   │   ├── Categories.tsx   # Tab-based course grid
│   │   ├── Skills.tsx       # Features and stats
│   │   ├── Testimonials.tsx # Customer reviews carousel
│   │   └── Footer.tsx       # Footer with newsletter
│   ├── App.tsx              # Main component
│   ├── main.tsx             # Entry point
│   └── index.css            # Tailwind imports
├── public/                  # Static assets
├── vite.config.ts           # Vite configuration
└── package.json             # Dependencies
```

## 🔧 Customization Tips

### Change Colors
The main brand color is the lime green button. To change it:
```tsx
// In any component, change:
className="bg-lime-400"
// To your preferred color:
className="bg-blue-500"
```

### Modify Animations
In any component using Framer Motion:
```tsx
<motion.div
  initial={{ opacity: 0, y: 50 }}  // Starting state
  animate={{ opacity: 1, y: 0 }}   // End state
  transition={{ duration: 0.6 }}   // Animation speed
>
```

### Add New Content
To add a new course in the Categories section:
1. Open `src/components/Categories.tsx`
2. Add to the `courses` array:
```tsx
{ 
  title: 'Your Course', 
  duration: '3 month', 
  image: '🚀', 
  color: 'from-green-400 to-green-600' 
}
```

## 🎯 Next Steps

1. **Explore the Code**: Each component is well-commented
2. **Experiment**: Try changing colors, text, or animations
3. **Add Features**: Consider adding a backend, authentication, or real course data
4. **Deploy**: Build with `npm run build` and deploy to Vercel, Netlify, or your preferred host

## 💡 Pro Tips

- **Hot Reload**: Save any file and see changes instantly
- **Type Safety**: TypeScript will catch errors as you type
- **Tailwind**: Use the [Tailwind CSS Documentation](https://tailwindcss.com/docs) for utility classes
- **Framer Motion**: Check [Framer Motion Docs](https://www.framer.com/motion/) for more animation options

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Vite will automatically try the next available port (5174, 5175, etc.)
# Or specify a port:
npm run dev -- --port 3000
```

**Dependencies not installed?**
```bash
npm install
```

**TypeScript errors?**
```bash
# Clean build and restart
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite Guide](https://vitejs.dev/guide/)

---

Happy coding! 🎉
