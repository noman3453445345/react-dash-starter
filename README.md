# React Dashboard Starter

A lightweight, responsive React dashboard template with routing, interactive charts, dark mode, and a clean UI. Built as a starting point for admin panels and internal tools.

![React](https://img.shields.io/badge/React-18-61dafb)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Sidebar Navigation** -- Collapsible sidebar with React Router v6
- **Stats Cards** -- At-a-glance KPI cards with trend indicators
- **Interactive Charts** -- Revenue line chart and user source bar chart powered by Recharts
- **Dark Mode** -- Toggle between light and dark themes (persisted in localStorage)
- **Responsive Design** -- Mobile-friendly layout with hamburger menu and adaptive grid

## Screenshots

> _Screenshots coming soon -- run the app locally to preview._

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
git clone https://github.com/danjasnowski/react-dash-starter.git
cd react-dash-starter
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
  App.jsx              # Root component with routing and theme state
  index.jsx            # Entry point
  components/
    Sidebar.jsx        # Navigation sidebar with theme toggle
    Dashboard.jsx      # Main dashboard view with stats and charts
    StatsCard.jsx      # Reusable stat/KPI card component
    Chart.jsx          # Recharts line and bar chart components
  styles/
    app.css            # Global styles with CSS custom properties
public/
  index.html           # HTML template
```

## Tech Stack

- **React 18** -- Function components and hooks
- **React Router v6** -- Client-side routing
- **Recharts** -- Composable charting library
- **CSS Custom Properties** -- Theming without a CSS-in-JS library

## Customization

### Adding a new page

1. Create a component in `src/components/`
2. Add a `<Route>` in `App.jsx`
3. Add a `<NavLink>` in `Sidebar.jsx`

### Theming

Edit the CSS custom properties in `:root` and `[data-theme='dark']` blocks in `src/styles/app.css`.

## Roadmap

- [ ] Add a data table component
- [ ] User authentication stub
- [ ] Notification bell with dropdown
- [ ] Deploy to Vercel/Netlify

## License

MIT
