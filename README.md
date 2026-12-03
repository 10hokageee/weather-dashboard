# Weather Dashboard 🌤️

A responsive weather dashboard built with **React, TypeScript, Vite, Tailwind CSS, and Redux**.

The project is based on the [Weather Dashboard — Community Figma Design](https://www.figma.com/design/QlE5zpk5cRi9OKCa9c0imT/Weather-Dashboard--Community-?node-id=0-1&p=f&t=ySHcMFmGQvNc3xyz-0).

## ✨ Features

- Current weather overview.
- Multi-day weather forecast.
- Detailed daily weather information.
- Weather information for multiple cities.
- Light and dark theme support.
- Responsive layout for mobile, tablet, and desktop screens.
- Weather charts and visual data representation.

## 🛠️ Tech Stack

- **React** — building the user interface.
- **TypeScript** — static typing and improved code reliability.
- **Vite** — fast development environment and build tool.
- **Tailwind CSS** — utility-first styling and responsive design.
- **Redux** — global state management.
- **Lucide React** — lightweight and customizable icons.

## 🎨 Design

The UI design is based on the following Figma community file:

[Weather Dashboard — Figma](https://www.figma.com/design/QlE5zpk5cRi9OKCa9c0imT/Weather-Dashboard--Community-?node-id=0-1&p=f&t=ySHcMFmGQvNc3xyz-0)

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Vite will provide a local URL, usually:

```text
http://localhost:5173
```

## 📦 Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Starts the development server     |
| `npm run build`   | Builds the project for production |
| `npm run preview` | Previews the production build     |

## 📁 Project Structure

```text
src/
├── components/       # Reusable UI components
├── modules/          # Application pages
├── features/         # Redux slices
├── Root.tsx          # Root application component
├── App.tsx           # Application entry point
└── App.css           # Global styles
```

_The structure may vary depending on the actual project organization._

## 📱 Responsive Design

The application is designed to provide a consistent user experience across different screen sizes:

- **Mobile** — optimized layout for smartphones.
- **Tablet** — adapted components and spacing.
- **Desktop** — full dashboard experience for larger screens.

## 🏗️ Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

