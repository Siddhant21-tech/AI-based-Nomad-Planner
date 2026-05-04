# Nomad Planner

Nomad Planner is a comprehensive, modern React application designed for digital nomads and frequent travelers. It provides a centralized dashboard to manage every aspect of your remote working lifestyle—from finding the perfect stays and optimizing your budget, to predicting internet connectivity and tracking your "Nomad Score".

## 🚀 Features

- **Personalized Dashboard**: Get an overview of your upcoming trips, current budget, and nomad score.
- **Mood Tracking**: The application adapts to your current mood, potentially influencing your scheduled activities.
- **Travel Planner**: Plan your trips, flights, and transportation with ease.
- **Stay Finder**: Find the best accommodations suited for remote work.
- **Schedule Planner**: Organize your daily tasks and meetings across different time zones.
- **Budget Optimizer**: Keep track of your expenses and manage your travel budget efficiently.
- **Connectivity Predictor**: Anticipate internet reliability in various destinations to ensure uninterrupted work.
- **Nomad Score**: Gamify your digital nomad experience by tracking your travel achievements.
- **Famous Places**: Discover popular attractions and workspaces around the world.
- **AI Chat Assistant**: Get instant help, recommendations, and travel advice from an integrated AI assistant.

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router v7
- **Styling & Animations**: Framer Motion for smooth, interactive UI animations.
- **Icons**: React Icons
- **Data Visualization**: Recharts for budget and score analytics.

## 📦 Prerequisites

Before you begin, ensure you have met the following requirements:
* You have installed the latest version of [Node.js](https://nodejs.org/) and npm.

## 💻 Getting Started

Follow these steps to run the project locally:

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repository-url>
   cd nomad-planner
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173` (or the port specified by Vite) in your web browser.

## 🏗️ Building for Production

To create a production-ready build, run:

```bash
npm run build
```
This will compile your code into the `dist` folder. You can preview the production build locally by running:

```bash
npm run preview
```

## 🌍 Deployment

### Deploying to GitHub Pages
This project is configured to easily deploy to GitHub Pages. Run the following command:
```bash
npm run deploy
```
*Note: Make sure your `homepage` field in `package.json` is set correctly if deploying to a subpath.*

### Deploying to Render
A `render.yaml` configuration file is included in the root directory for seamless deployment to [Render](https://render.com/). Just connect your GitHub repository to Render, and it will automatically use the configuration to build and serve the static application.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
