# PopX — React UI Assignment

A pixel-perfect React implementation of the **PopX** mobile app interface, built from the provided Adobe XD design. The app is centered on the webpage with a fixed mobile viewport , mimicking a real mobile experience on desktop.

---

## 🔗 Links

| | URL |
|---|---|
| **Live Demo** | `https://popx-ui-rho.vercel.app/`|
| **GitHub Repo** | `https://github.com/Ganesh-E5/popx-ui` |
| **Design Reference** | [Adobe XD Design](https://xd.adobe.com/view/b68eea25-003d-4a5d-8fdd-d463eeb20b32-e3dd) |

---

## 📱 Pages

| Route | Component | Description |
|---|---|---|
| `/` | `Home` | Welcome screen with Create Account & Login CTAs |
| `/signup` | `Signup` | Registration form with name, phone, email, password, company, and agency toggle |
| `/login` | `Login` | Sign-in form with email and password fields |
| `/profile` | `Profile` | Account settings page with avatar, name, email, and bio |

---

## 🛠️ Tech Stack

- **React 18** — UI library
- **React Router DOM v6** — Client-side routing
- **Tailwind CSS** — Utility-first styling for pixel-perfect layout
- **Vite** — Fast development build tool

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Ganesh-E5/popx-ui.git
cd popx-ui

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy.

---

## 📁 Project Structure

```
src/
├── assets/
│   └── image/
│       ├── photo.png        # Profile avatar image
│       └── camera.svg       # Camera icon for avatar upload
├── Components/
│   ├── Home.jsx             # Landing / welcome screen
│   ├── Login.jsx            # Login form
│   ├── Signup.jsx           # Registration form
│   └── Profile.jsx          # Account settings / profile view
├── routes/
│   └── router.jsx           # React Router configuration
├── App.jsx                  # Root layout with centered mobile shell
├── main.jsx                 # App entry point
└── index.css                # Global styles / Tailwind imports
```
