# Modern Portfolio Website

A modern, responsive portfolio website built with Angular and Bootstrap, featuring a clean design, smooth animations, and dark/light theme support.

## Features

- Component-based architecture
- Responsive design for all devices
- Dark/Light theme toggle with persistent storage
- Smooth animations and transitions
- Bootstrap 5 for styling
- Section-based layout with smooth scrolling
- Contact form with validation
- Modern UI with gradient accents

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Angular CLI (latest version)

## Installation

1. Clone the repository

```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

## Project Structure

```
src/
├── app/
│   ├── components/        # Shared components
│   │   ├── navbar/
│   │   ├── footer/
│   │   └── theme-switcher/
│   ├── sections/         # Main page sections
│   │   ├── hero/
│   │   ├── skills/
│   │   ├── experience/
│   │   ├── projects/
│   │   └── contact/
│   ├── services/         # Services
│   │   ├── theme.service.ts
│   │   └── data.service.ts
│   └── models/          # Interfaces
│       ├── project.interface.ts
│       └── experience.interface.ts
└── assets/
    └── images/          # Image assets
```

## Customization

### Adding Projects

Edit the `projects` array in `src/app/sections/projects/projects.component.ts`:

```typescript
projects: Project[] = [
  {
    id: number,
    title: string,
    description: string,
    technologies: string[],
    imageUrl: string,
    githubUrl: string,
    liveUrl?: string
  }
];
```

### Updating Experience

Edit the `experiences` array in `src/app/sections/experience/experience.component.ts`:

```typescript
experiences: Experience[] = [
  {
    id: number,
    position: string,
    company: string,
    duration: string,
    description: string[],
    technologies: string[]
  }
];
```

## Building for Production

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
