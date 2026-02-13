[README.md](https://github.com/user-attachments/files/25307589/README.md)
<div align="center">
  <h1>⚔️ Arknights - Rhodes Island Web App</h1>
  
  <p>
    <strong>A modern React web application inspired by the Arknights universe</strong>
  </p>
  
  <p>
    <a href="#about">About</a> •
    <a href="#features">Features</a> •
    <a href="#built-with">Built With</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#usage">Usage</a> •
    <a href="#roadmap">Roadmap</a> •
    <a href="#contributing">Contributing</a> •
    <a href="#license">License</a> •
    <a href="#contact">Contact</a> •
    <a href="#acknowledgments">Acknowledgments</a>
  </p>

  <img src="https://img.shields.io/badge/React-18.2.0-61dafb?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Vite-5.0.8-646cff?style=for-the-badge&logo=vite" alt="Vite">
  <img src="https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet" alt="Leaflet">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
</div>

---
About The Project

Rhodes Island is a pharmaceutical company dedicated to researching and treating Oripathy while protecting the Infected. This web application showcases information about operators, allows navigation between different sections, and displays Rhodes Island's location on an interactive map.

### Main Page Description

The **Home Page** serves as the central hub of the Rhodes Island web application, featuring:

- **Hero Section**: A striking introduction with Rhodes Island's mission statement and key statistics (200+ Operators, 50+ Missions, 10M+ Doctors)
- **Featured Operators Grid**: Displays 6 elite operators with detailed cards showing their rarity, role, faction, and abilities
- **Features Section**: Highlights the four core pillars of Rhodes Island:
  - 🛡️ **Protection**: Safeguarding the Infected and fighting for their rights
  - 🔬 **Research**: Actively seeking a cure for Oripathy
  - 🤝 **Community**: A united family of operators from diverse backgrounds
  - ⚔️ **Training**: Elite training programs to develop operator skills

The page uses a dark theme with cyan accents (#00d4ff), creating an immersive gaming experience with smooth animations and responsive design that adapts seamlessly from desktop to mobile devices.

---

## ✨ Features

- **📱 Fully Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **🎨 Modern UI/UX**: Gaming-inspired interface with smooth animations and transitions
- **🗺️ Interactive Map**: Leaflet integration showing Rhodes Island headquarters location
- **📧 Contact Form**: Functional form with validation for user inquiries
- **🎯 Operator Database**: Comprehensive listing of operators with detailed information
- **🧭 Intuitive Navigation**: Sticky header with active page indicators
- **⚡ Fast Performance**: Built with Vite for lightning-fast development and build times
- **♿ Accessible**: Semantic HTML and ARIA labels for better accessibility

---

## 🛠️ Built With

### Core Technologies

* [![React][React.js]][React-url] - Frontend framework for building user interfaces
* [![Vite][Vite]][Vite-url] - Next generation frontend tooling
* [![React Router][ReactRouter]][ReactRouter-url] - Declarative routing for React

### Third-Party Components

* [![Leaflet][Leaflet]][Leaflet-url] - **Interactive maps library** - Used to display Rhodes Island's headquarters location on the Contact page with markers and popups
* [![React Leaflet][ReactLeaflet]][ReactLeaflet-url] - **React components for Leaflet** - Provides React bindings for Leaflet maps, making integration seamless

---

## 🚀 Getting Started

Follow these steps to get a local copy up and running.

### Prerequisites

* Node.js (version 16 or higher)
  ```sh
  # Check if you have Node.js installed
  node --version
  ```

* npm (comes with Node.js)
  ```sh
  npm --version
  ```

### Installation

1. Clone the repository
   ```sh
   git clone https://github.com/yourusername/arknights-app.git
   ```

2. Navigate to project directory
   ```sh
   cd arknights-app
   ```

3. Install NPM packages
   ```sh
   npm install
   ```

4. Start the development server
   ```sh
   npm run dev
   ```

5. Open your browser and navigate to
   ```
   http://localhost:5173
   ```

---

## 💻 Usage

### Available Routes

- `/` or `/home` - Home page with featured operators and statistics
- `/operators` - Complete operator database (12 operators)
- `/contact` - Contact page with form and interactive map

### Project Structure

```
arknights-app/
├── src/
│   ├── components/          # Reusable components
│   │   ├── header/         # Navigation header
│   │   ├── footer/         # Footer with social links
│   │   ├── operator-card/  # Operator display card
│   │   └── map-location/   # Leaflet map component
│   ├── pages/              # Page components
│   │   ├── home/           # Home page
│   │   ├── operators/      # Operators listing
│   │   └── contact/        # Contact form & map
│   ├── App.jsx             # Main app component
│   └── main.jsx            # Entry point
├── public/                 # Static assets
├── index.html              # HTML template
└── package.json            # Dependencies
```

### Code Conventions

- **Folders**: `kebab-case` (e.g., `operator-card`, `map-location`)
- **Components**: `PascalCase` (e.g., `Header.jsx`, `OperatorCard.jsx`)
- **Variables**: `camelCase` (e.g., `formData`, `allOperators`)
- **CSS Classes**: `kebab-case` (e.g., `hero-section`, `operator-card`)
- **Boolean Variables**: `is/has/should` prefix (e.g., `isActive`, `hasError`)

---

## 🗺️ Roadmap

- [x] Implement responsive design with flexbox and media queries
- [x] Add interactive map with Leaflet
- [x] Create operator database with JSON data
- [x] Build contact form with validation
- [ ] Add operator filtering by rarity and role
- [ ] Implement dark/light mode toggle
- [ ] Add multi-language support with i18n
- [ ] Create operator detail pages
- [ ] Add search functionality
- [ ] Implement animations with Framer Motion

See the [open issues](https://github.com/yourusername/arknights-app/issues) for a full list of proposed features and known issues.

---

## 🤝 Contributing

Contributions make the open source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📧 Contact

Your Name - [@yourusername](https://twitter.com/yourusername) - your.email@example.com

Project Link: [https://github.com/yourusername/arknights-app](https://github.com/yourusername/arknights-app)

---

## 🙏 Acknowledgments

### Tutorials and Resources That Helped

* **[React Documentation](https://react.dev/)** - Official React documentation for learning hooks, components, and best practices
* **[Vite Guide](https://vitejs.dev/guide/)** - Comprehensive guide for setting up and configuring Vite
* **[React Router Tutorial](https://reactrouter.com/en/main/start/tutorial)** - Official tutorial for implementing routing in React applications
* **[Leaflet Quick Start Guide](https://leafletjs.com/examples/quick-start/)** - Tutorial for integrating Leaflet maps into web applications
* **[React Leaflet Documentation](https://react-leaflet.js.org/)** - Guide for using Leaflet with React components
* **[CSS Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)** - Complete guide to CSS Flexbox layout
* **[Responsive Web Design Tutorial](https://www.w3schools.com/css/css_rwd_intro.asp)** - Learning responsive design with media queries
* **[Best README Template](https://github.com/othneildrew/Best-README-Template)** - Template used as inspiration for this README

### Inspiration and Assets

* [Arknights Official Website](https://www.arknights.global/) - Game that inspired this project
* [Hypergryph](https://www.hypergryph.com/) - Developers of Arknights
* [Figma Gaming UI Community](https://www.figma.com/community/search?model_type=files&q=gaming%20ui) - Design inspiration
* [Shields.io](https://shields.io/) - Badges used in this README
* [Font Awesome](https://fontawesome.com) - Icons and social media icons
* [Google Fonts](https://fonts.google.com/) - Typography

### Technologies and Libraries

* [React](https://react.dev/)
* [Vite](https://vitejs.dev/)
* [React Router](https://reactrouter.com/)
* [Leaflet](https://leafletjs.com/)
* [React Leaflet](https://react-leaflet.js.org/)
* [OpenStreetMap](https://www.openstreetmap.org/) - Map tiles provider

---

<div align="center">
  <p>Made with ❤️ for the Arknights community</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>

<!-- MARKDOWN LINKS & IMAGES -->
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[Vite]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[ReactRouter]: https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white
[ReactRouter-url]: https://reactrouter.com/
[Leaflet]: https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white
[Leaflet-url]: https://leafletjs.com/
[ReactLeaflet]: https://img.shields.io/badge/React_Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white
[ReactLeaflet-url]: https://react-leaflet.js.org/
