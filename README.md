# 🕷 Benjamin Vijayaraj — 3D Spider-Man Portfolio

> An immersive Three.js portfolio where Spider-Man swings through a procedural NYC cityscape as you scroll.  
> Built with **MERN Stack** (MongoDB · Express · React · Node.js) + **Three.js / React Three Fiber**.

---

## ✨ Features

- **3D Spider-Man** swings across a procedurally generated apartment building cityscape
- **Scroll-driven camera** — camera follows Spider-Man progress through the city as you scroll
- **Portfolio sections** appear every ~3 viewport lengths (Hero → About → Skills → Projects → Tools → Contact)
- **Glitch text**, scan-line effects, neon red/blue color scheme
- **Contact form** saves to MongoDB (optional)
- **Placeholder system** — easy to fill in with real data via the API
- **Vercel-ready** deployment

---

## 📁 Project Structure

```
spiderman-portfolio/
├── client/                    ← React + Three.js frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── SpiderManWorld.jsx   ← Main Three.js 3D scene
│   │   │   ├── LoadingScreen.jsx
│   │   │   ├── Navigation.jsx
│   │   │   ├── SectionDots.jsx
│   │   │   └── sections/
│   │   │       ├── HeroSection.jsx
│   │   │       ├── AboutSection.jsx
│   │   │       ├── SkillsSection.jsx
│   │   │       ├── ProjectsSection.jsx
│   │   │       ├── ToolsSection.jsx
│   │   │       └── ContactSection.jsx
│   │   ├── index.css               ← Global styles + animations
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                    ← Express + MongoDB backend
│   ├── routes/
│   │   ├── portfolio.js            ← Portfolio data API
│   │   └── contact.js              ← Contact form + MongoDB
│   ├── index.js
│   └── .env.example
│
├── vercel.json                ← Vercel deployment config
├── package.json               ← Root scripts
└── README.md
```

---

## 🚀 Local Development

### Prerequisites

- **Node.js** v18+ → [nodejs.org](https://nodejs.org)
- **npm** v9+
- (Optional) **MongoDB Atlas** free tier for contact form persistence

---

### Step 1 — Clone & Install

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/spiderman-portfolio.git
cd spiderman-portfolio

# Install all dependencies (root + client + server)
npm run install:all
```

If `install:all` fails, run manually:
```bash
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
```

---

### Step 2 — Configure Environment

**Server** (`server/.env`):
```bash
cp server/.env.example server/.env
```
Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://USER:PASS@cluster.mongodb.net/portfolio
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

> ⚠️ `MONGODB_URI` is optional. Without it, the server runs fine but the contact form won't persist messages.

**Client** (`client/.env`):
```bash
cp client/.env.example client/.env
```
```env
VITE_API_URL=http://localhost:5000
```

---

### Step 3 — Run Development Servers

```bash
# From project root — starts both client (port 5173) and server (port 5000)
npm run dev
```

Or separately:
```bash
# Terminal 1 — Backend
cd server && npm run dev

# Terminal 2 — Frontend
cd client && npm run dev
```

Open → **http://localhost:5173**

---

## 🌐 Deploy to Vercel

### Option A — Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login
vercel login

# From project root
vercel

# Follow prompts:
# - Set up and deploy? → Yes
# - Which scope? → Your account
# - Link to existing project? → No
# - Project name → spiderman-portfolio (or your choice)
# - Root directory → ./ (leave default)
```

### Option B — Vercel Dashboard

1. Push to GitHub: `git push origin main`
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Set **Framework Preset** → Other
5. Set **Root Directory** → `./`
6. **Build Command** → `cd client && npm install && npm run build`
7. **Output Directory** → `client/dist`
8. Add **Environment Variables**:
   - `MONGODB_URI` → your MongoDB connection string
   - `NODE_ENV` → `production`
9. Click **Deploy**

### Option C — Frontend-Only (Vercel Static)

If you only want to deploy the frontend (no contact form DB):

```bash
cd client
npm run build
vercel --prod
```

---

## 🎨 Customizing Your Portfolio

### Update Personal Info

Edit `server/routes/portfolio.js` — this is the single source of truth:

```js
const portfolioData = {
  hero: {
    name: "Benjamin Vijayaraj",          // ← Your name
    title: "AI Engineer & Full Stack Developer",
  },
  about: {
    university: "Vellore Institute of Technology - AP",
    cgpa: 7.77,
    description: "Your bio here...",     // ← Your description
  },
  projects: [
    {
      id: 1,
      title: "Your Project Name",        // ← Real project title
      description: "What it does...",    // ← Remove [PLACEHOLDER]
      tech: ["Python", "MCP"],
      github: "https://github.com/...",  // ← Real GitHub URL
      live: "https://your-app.com",      // ← Live demo URL
    },
    // Add more projects...
  ],
  contact: {
    github: "https://github.com/BenjaminVijayaraj5102004",
    email: "your@email.com",             // ← Your email
    linkedin: "https://linkedin.com/in/YOUR_PROFILE",
    twitter: "https://twitter.com/YOUR_HANDLE",
  }
}
```

### Add/Modify 3D Buildings

In `client/src/components/SpiderManWorld.jsx`, find `CityBlock` and add to the buildings array:
```js
{ pos: [x, 0, z], h: height, color: '#hexcolor' }
```

### Change Spider-Man Swing Path

In `SpiderManModel` component's `useFrame`:
```js
const totalPath = scrollProgress * 40 - 20  // ← Adjust range
const swingAmplitude = 4                     // ← Swing height
```

### Colors & Theme

Edit `client/src/index.css` CSS variables:
```css
:root {
  --spidey-red: #CC0000;    /* Main accent */
  --spidey-blue: #003DA5;   /* Secondary */
  --spidey-dark: #0A0A0F;   /* Background */
}
```

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| 3D Engine | Three.js + React Three Fiber + Drei |
| Styling | Tailwind CSS + Framer Motion |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Deployment | Vercel |
| Fonts | Bebas Neue + DM Sans + JetBrains Mono |

---

## 📦 Available Scripts

```bash
npm run dev          # Start both client + server (development)
npm run client       # Start only React frontend
npm run server       # Start only Express backend
npm run build        # Build client for production
npm run install:all  # Install all dependencies
npm start            # Start production server
```

---

## 🛠 Troubleshooting

**WebGL / Three.js not rendering?**
- Make sure your browser supports WebGL (all modern browsers do)
- Try a hardware-accelerated browser (Chrome, Firefox, Edge)

**3D scene is slow?**
- Reduce star count in `SpiderManWorld.jsx`: `count={3000}` → `count={1000}`
- Lower shadow map: `shadow-mapSize-width={2048}` → `shadow-mapSize-width={1024}`

**`npm run dev` port conflict?**
- Client default: 5173, Server default: 5000
- Change in `vite.config.js` and `server/index.js`

**MongoDB connection error?**
- The app works without MongoDB (contact form just won't save)
- Check your IP is whitelisted in MongoDB Atlas network access

**Vercel build fails?**
- Ensure `client/dist` is in `.gitignore` (not committed)
- Check build logs for missing packages

---

## 📄 License

MIT — Free to use and modify. If you use this as a base, a star ⭐ on GitHub is appreciated!

---

*Built with Three.js + React + Vite · Inspired by [bruno-simon.com](https://bruno-simon.com)*
