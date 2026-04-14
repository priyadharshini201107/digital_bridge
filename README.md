# Digital Bridge – Web Platform for Government School Students

## Project Structure

```
digital-bridge/
├── index.html        ← Home Page (Hero, Features, How it Works, Testimonials, CTA)
├── about.html        ← About Page (Mission, Vision, Team, Values)
├── resources.html    ← Resources Page (Search, Filter, Study Material Cards)
├── dashboard.html    ← Student Dashboard (Sidebar, Courses, Progress, Notifications)
├── login.html        ← Login / Sign Up Page (Form Validation, Password Strength)
├── style.css         ← All styles (responsive, animations, theme)
├── script.js         ← All JavaScript (navbar, filtering, validation, animations)
├── components.js     ← Shared HTML helper (not required – inline nav/footer used)
└── README.md         ← This file
```

## How to Run

1. **Using VS Code Live Server** (Recommended):
   - Open the `digital-bridge` folder in VS Code
   - Right-click `index.html` → "Open with Live Server"
   - Navigate pages using the navbar

2. **Using any local HTTP server**:
   ```bash
   cd digital-bridge
   python3 -m http.server 5500
   # Open http://localhost:5500
   ```

3. **Direct open** (basic): Double-click `index.html` in the folder
   - Note: Page transitions use opacity animation which works best with a server

## Pages & Features

| Page           | File              | Features |
|----------------|-------------------|----------|
| Home           | index.html        | Hero SVG, animated counters, features grid, how-it-works, testimonials, CTA |
| About          | about.html        | Mission/Vision cards, problem statement, team grid, core values |
| Resources      | resources.html    | Live search (JS), category filter tabs, dropdown filter, 14 resource cards |
| Dashboard      | dashboard.html    | Sticky sidebar, stat cards, course cards with progress bars, notifications, leaderboard, bar chart |
| Login/Sign Up  | login.html        | Tab switching, JS form validation, password strength meter, eye toggle |

## Design System

- **Colors**: Blue (#2563a8 primary), Green (#28a460 accent), White/Off-white backgrounds
- **Fonts**: Sora (headings), DM Sans (body) — loaded from Google Fonts
- **Icons**: Font Awesome 6.5 — loaded from CDN
- **Responsive**: Mobile-first, hamburger menu, collapsible sidebar on mobile

## Technologies

- Pure HTML5, CSS3, Vanilla JavaScript — no frameworks
- CSS Variables for theming
- CSS Animations (keyframes, transitions)
- Intersection Observer API for scroll-reveal
- JS form validation with real-time feedback

## Student-Friendly Features

- Smooth page transitions (opacity fade)
- Scroll-reveal animations
- Floating hero illustration
- Animated progress bars on dashboard
- Live search + multi-filter for resources
- Password strength indicator on sign-up
- Toast notifications for feedback
- Leaderboard to motivate students
- Weekly study hour bar chart (CSS-based)
