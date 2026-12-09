# SkyCast

A beginner-friendly weather website built with plain **HTML**, **CSS**, and **JavaScript**. It uses the free [Open-Meteo API](https://open-meteo.com/) so it works right away with no API key required.

## Features

- Clean, glassmorphic homepage
- City search box (supports pressing **Enter** or clicking **Search**)
- Current temperature (`°C`) and city/country name
- Weather condition label and custom SVG weather icons
- Humidity (`%`) and wind speed (`km/h`)
- Responsive, mobile-friendly layout

## Project Structure

```text
skycast/
├── index.html   # Page structure
├── style.css    # Styling and responsive layout
├── script.js    # Weather fetching and DOM updates
└── README.md    # Setup and deployment guide
```

## Run Locally

### Option 1: Open directly in a browser
Double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari.

### Option 2: Run with a local server (recommended)
If you have **VS Code**, install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

Or use Python / Node.js from the `skycast` folder:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Upload to GitHub & Deploy on Vercel

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SkyCast weather app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/skycast.git
   git push -u origin main
   ```
2. **Deploy on Vercel**:
   - Sign in at [vercel.com](https://vercel.com/) with your GitHub account.
   - Click **Add New... -> Project** and import your `skycast` repository.
   - Leave Framework Preset as **Other** (no build command or output directory needed for static HTML/CSS/JS).
   - Click **Deploy**.
