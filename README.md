# DevResume - React Developer Portfolio

A modern, responsive, and aesthetically pleasing developer portfolio/resume website built with React and Vanilla CSS.

## Features

- 🌗 **Dark / Light Mode**: Seamless theme switching with persistent state.
- ✨ **Scroll Animations**: Smooth reveal animations as you scroll down the page.
- 📱 **Responsive Design**: Looks great on desktop, tablet, and mobile devices.
- 🐈 **My Cats Section**: Special section showcasing pets with animated cards and detail modals.
- 🚀 **Fast Performance**: Built with Vite for rapid development and optimized builds.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (Node Package Manager)

## How to Run Locally

1. **Clone or Download the Project**
   Make sure you are in the project folder (`my_resume`).

2. **Install Dependencies**
   Run the following command to install all required packages:

   ```bash
   npm install
   ```

3. **Start the Development Server**
   Start the Vite local development server:

   ```bash
   npm run dev
   ```

4. **View the Website**
   Open your browser and navigate to the URL provided in the terminal, usually:
   ```
   http://localhost:5173/
   ```

## Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be generated in the `dist` directory, ready to be deployed to hosting platforms like Vercel, Netlify, or GitHub Pages.

## Customization

- **Profile Picture**: Replace `public/profile.png` with your own photo.
- **Cat Images**: Replace the images in `public/cats/` up to your preference.
- **Theme Colors**: Edit the CSS variables in `src/styles/variables.css` to change the main color palette.
- **Content**: Update the React components in `src/components/` (e.g., `About.jsx`, `Experience.jsx`, `Projects.jsx`) with your actual information.
