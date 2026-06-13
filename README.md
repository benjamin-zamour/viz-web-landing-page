# HOOPS Visualize Web - Landing Page & Samples

## About this project

This project is a **replacement proposal** for the landing page of the **HOOPS Visualize Web** customer package and the accompanying samples.

It combines:

- 📄 A **modern landing page** showcasing HOOPS Visualize Web
- 🎯 **Interactive samples** demonstrating the platform's capabilities
- 📚 **Complete integrated** documentation

## Requirements

- **Node.js** (version 18 or higher recommended)
- **npm** (version 9 or higher)

## Installation

### ⚠️ Important: Installation with --force

The latest versions of HOOPS packages use **React 18** and **Docusaurus** v3. To install dependencies correctly, you **MUST** use the `--force` flag:

```bash
npm install --force
```

> **Note:** The `--force` flag is necessary to resolve dependency conflicts between React 18 versions and HOOPS packages. Without it, the installation will fail.

## Quick Start

```bash
# Install dependencies
npm install --force

# Start the development server
npm start

# Build for production
npm run build
```

## Demo Configuration

To configure the demo address, the development server host, and the port, edit `docusaurus.config.ts`.

This project centralizes these runtime settings in that file, so you should update it there rather than in documentation pages or sample components.

## Current Project Status

- Some default Docusaurus pages are still present and have not all been removed yet.
- At this stage, only the `background` sample is considered 100% functional.

## Project Structure

```
├── docs/              # Documentation and samples
│   ├── intro.mdx
│   ├── background/   # Background samples
│   └── custom-shaders/  # Custom shaders samples
├── blog/              # Blog articles
├── src/               # React components
│   ├── components/
│   └── pages/
├── static/            # Static assets
└── docusaurus.config.ts  # Docusaurus configuration
```

## Features

- 🎨 Modern user interface based on Docusaurus
- ⚛️ React 18 components
- 🔧 Interactive and customizable samples
- 📱 Responsive design
- 🎯 Integrated documentation with practical examples

## Technologies Used

- **Docusaurus 3** - Documentation framework
- **React 18** - UI library
- **TypeScript** - Static typing
- **HOOPS Visualize Web** - 3D visualization engine

## Resources

- [HOOPS Visualize Web Documentation](https://docs.techsoft3d.com/hoops/visualizeweb/)
- [Docusaurus Documentation](https://docusaurus.io/)

## License

Please refer to the licenses associated with HOOPS Visualize Web and Docusaurus packages.
