# Poorvi M - Portfolio Website

A modern, visually stunning portfolio website showcasing ML engineering expertise and projects. Built with React, Vite, and TailwindCSS with smooth animations powered by GSAP.

## 🎨 Design

The portfolio features a Sentinel AI-inspired dark theme with:
- Deep purple background (`#0f0a1f`, `#1a0f35`)
- Bright accent purple (`#B794F6`) for highlights and glowing effects
- Smooth scroll animations with GSAP ScrollTrigger
- Responsive design across all devices
- Accessible navigation and semantic HTML

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.10
- **Styling**: TailwindCSS 3.4.14 with PostCSS
- **Animations**: GSAP 3.14.2 with ScrollTrigger plugin
- **Version Control**: Git & GitHub
- **Deployment**: Vercel

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Poorvi-M/Portfolio.git
   cd Portfolio/poorvi-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser

4. **Build for production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed navigation with social links
│   ├── Hero.jsx            # Main hero section with title
│   ├── About.jsx           # About me section
│   ├── Work.jsx            # Projects showcase
│   ├── ProjectCard.jsx     # Individual project cards
│   ├── Skills.jsx          # Technical skills & tools
│   ├── Contact.jsx         # Contact section with social links
│   └── Cursor.jsx          # Custom cursor effect
├── data/
│   └── projects.js         # Projects and skills data
├── App.jsx                 # Main app component
├── index.css               # Global styles and theme
└── main.jsx                # React entry point
```

## 🚀 Deployment

The portfolio is deployed on Vercel and automatically updates on every push to the main branch.

**Live Site**: [View Portfolio](https://poorvi-portfolio.vercel.app)

### Deploy Your Own
1. Fork/clone this repository
2. Push to GitHub
3. Connect your repo to Vercel at [vercel.com](https://vercel.com)
4. Vercel will automatically build and deploy

## 🎯 Sections

- **Navbar**: Fixed navigation with Home, About, Work, and Skills links
- **Hero**: Main heading with scroll indicator
- **About**: Professional background and expertise
- **Work**: Showcase of recent projects with GitHub links
- **Skills**: Technical skills organized by category
- **Contact**: Email and social media links

## 💜 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Surface | `#0f0a1f` | Main background |
| Surface Light | `#1a0f35` | Secondary background |
| Accent | `#B794F6` | Highlights, borders, hover states |
| Text | `#FFFFFF` | Primary text |

## 📝 Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🔗 Links

- **GitHub**: [github.com/Poorvi-M/Portfolio](https://github.com/Poorvi-M/Portfolio)
- **Email**: poorvi08mitra@gmail.com
- **Location**: Mysore, India

## 📜 License

This project is open source and available under the MIT License.

---

Built with ❤️ by Poorvi M