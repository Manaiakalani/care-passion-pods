# 🐱🚀 Care Activity Pods

**Propose, vote on, and join group activities — called pods — from one real-time community dashboard.**

Care Activity Pods is a community-driven platform for organizing and joining group activities. Whether it's a hiking trip, a cooking class, or a game night, pods make it easy to find people who share your interests: teammates propose an activity, an admin reviews it, three votes activate it, and anyone can then join.

Built with HTML, CSS, vanilla JavaScript, and Firebase Firestore. Features a space theme with floating rocket cats, plus dark and light modes. 🌌

> **Live demo:** no hosted demo is currently published from this repository. Run it locally with the steps below — it works against Firebase Firestore for real-time shared data.

**Keywords:** activity pods · group activities · community platform · pod proposals · team morale · voting board · Firebase Firestore · dark mode · space theme

![Dashboard Dark Mode](screenshots/dashboard-dark.png)

## ✨ Features

- **Activity Dashboard** — View all active pods with member counts and scheduled dates
- **Pod Proposals** — Browse proposed pods and vote to activate them
- **Create a Pod** — Submit a new activity idea with details and requirements
- **Join & Vote** — Join active pods or vote on proposals (3 votes to activate!)
- **Dark/Light Mode** — Toggle between dark space theme and clean light mode
- **Mobile Optimized** — Responsive design with hamburger menu for mobile devices
- **Admin Dashboard** — Review, approve, or reject pod proposals
- **Reporting** — View participation stats, activity breakdowns, and trends

## 📸 Screenshots

### Dashboard
| Dark Mode | Light Mode |
|:-:|:-:|
| ![Dashboard Dark](screenshots/dashboard-dark.png) | ![Dashboard Light](screenshots/dashboard-light.png) |

### Pod Proposals & How It Works
| Proposals | How It Works |
|:-:|:-:|
| ![Proposals](screenshots/proposals-dark.png) | ![How It Works](screenshots/how-it-works-dark.png) |

### Create a Pod
![Create Modal](screenshots/create-modal-dark.png)

### Mobile Views
| Dashboard | Navigation Menu |
|:-:|:-:|
| ![Mobile Dashboard](screenshots/mobile-dashboard-dark.png) | ![Mobile Menu](screenshots/mobile-menu-dark.png) |

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Firebase Firestore (real-time NoSQL database)
- **Theme**: CSS custom properties with dark/light mode support
- **Testing**: Playwright (visual regression + fit-and-finish tests)
- **Hosting**: GitHub Pages / Firebase Hosting / Netlify / Vercel

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Node.js (for running tests)

### Running Locally
```bash
# Clone the repository
git clone https://github.com/Manaiakalani/care-passion-pods.git
cd care-passion-pods

# Open in browser
open index.html
# Or serve locally
npx serve .
```

The app connects to Firebase Firestore, so data is shared in real-time across all visitors. To point it at your own Firebase project, configure Firebase Auth and Firestore as described below.

### Admin Authentication & Firestore Security Rules

Admin access uses Firebase Authentication email/password sign-in. No admin password or admin email is committed to this repository.

1. **Enable Auth providers** in the Firebase console (Authentication → Sign-in method):
   - **Anonymous** — backs the normal user flows (creating, voting, joining, leaving pods). Without it, writes are rejected by Firestore rules.
   - **Email/Password** — used only for admin sign-in.
2. **Create the admin user** under Authentication → Users (email + password).
3. **Configure the admin allowlist** using one (or both) of:
   - **Email allowlist (client + rules):** add the lowercase admin email to `adminEmails` in `config.js`:
     ```js
     window.CARE_PODS_CONFIG = {
         adminEmails: ["admin@your-domain.com"]
     };
     ```
     Then replace `replace_with_admin_email` in `firestore.rules` (inside `isAdmin()`) with the same lowercase email. Leaving `adminEmails` empty or the rules placeholder unchanged fails closed — no admin access.
   - **Custom claim (recommended, rules only):** grant an `admin: true` claim to the admin user with the Firebase Admin SDK:
     ```js
     const admin = require("firebase-admin");
     admin.initializeApp();
     admin.auth().setCustomUserClaims("<ADMIN_UID>", { admin: true });
     ```
     The user must sign out and back in (or refresh their token) for the claim to take effect. With a custom claim you can leave `adminEmails` empty and the rules email placeholder untouched.
4. **Deploy the Firestore rules** from the repo root (requires the Firebase CLI and a selected project):
   ```bash
   firebase use <your-project-id>
   firebase deploy --only firestore:rules
   ```

`firestore.rules` requires authentication for all writes, keeps reads public for normal app flows, restricts approve/reject (`pending` → `proposal`/`rejected`) to admins, and limits non-admin pod updates to voting/joining/leaving/scheduling. Admin-only pages and buttons are hidden in the UI for non-admins, but enforcement happens in Firestore rules.

> **Security note:** the previous hardcoded client-side admin password has been removed from the code, but it still exists in git history. Treat it as compromised and do not reuse it. Never commit real credentials or private keys.

### Running Tests
```bash
# Install dependencies
npm install

# Run all tests
npm test

# Run fit-and-finish tests only
npm run test:fit

# Run screenshot tests only
npm run test:screenshots
```

## 📁 Project Structure

```
care-passion-pods/
├── index.html          # Main HTML page
├── styles.css          # All styles (light/dark themes, responsive)
├── app.js              # App logic and Firebase integration
├── config.js           # App config (admin email allowlist; empty = fail closed)
├── firestore.rules     # Firestore security rules (auth writes, admin actions)
├── firebase.json       # Firebase CLI config (Firestore rules, emulators)
├── theme.js            # Dark/light mode toggle
├── space.js            # Space background animation (stars, shooting stars, cats)
├── favicon.svg         # SVG favicon (space cat)
├── logo.png            # App logo
├── cat-*.png           # Rocket cat images (blue, orange, green, purple)
├── playwright.config.js
├── tests/
│   ├── fit-and-finish.spec.js  # UI polish and functionality tests
│   └── screenshots.spec.js     # Screenshot capture for README
└── screenshots/        # Auto-generated screenshots
```

## 🌗 Dark & Light Mode

The app defaults to dark mode with a space-themed background featuring twinkling stars, shooting stars, and floating rocket cats. Toggle to light mode for a clean, bright interface. Your preference is saved to localStorage.

## 📱 Mobile Support

Fully responsive with:
- Hamburger navigation menu on screens ≤768px
- Touch-friendly 44px minimum tap targets
- Stacked layouts for cards and forms
- Full-width modals on small screens
- Additional optimizations at 480px for small phones

## 🤝 How It Works

1. **Create** — Submit a pod idea via "Create a Pod"
2. **Review** — Admin reviews and approves the proposal
3. **Vote** — Approved pods appear on Pod Proposals for voting
4. **Activate** — 3 votes activates the pod and moves it to the dashboard
5. **Join** — Anyone can join active pods from the dashboard

## 👤 About

Created by **Antonio Alejandro** — helping teams build connections through shared activities.

## 🤝 Contributing

Issues and pull requests are welcome.

1. Fork the repository and create a feature branch.
2. Keep changes small and focused, and preserve the dark/light theme and mobile behavior.
3. Run `npm install && npm test` before opening a PR.
4. Never commit real admin emails, passwords, API keys, or service-account credentials. Use the custom-claim admin path if you don't want to edit `firestore.rules`.

## 📄 License

This project is open source under the ISC License (see `package.json`).
