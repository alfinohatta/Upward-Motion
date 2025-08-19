# Upward Motion - Next.js

Welcome to the Upward Motion project! This is a modern, responsive web application built with Next.js, React, and a suite of powerful tools. This project was bootstrapped.

## Project Overview

Upward Motion is a fictional online marketplace designed to connect businesses with talented freelancers from around the world. The platform showcases various services, talent collections, and provides a seamless user experience for both clients and freelancers.

## Tech Stack

This project is built with a modern, robust, and scalable technology stack:

- **Framework**: [Next.js](https://nextjs.org/) (v15) - A React framework for building server-side rendered and static web applications.
- **Language**: [TypeScript](https://www.typescriptlang.org/) - A statically typed superset of JavaScript that enhances code quality and maintainability.
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/) - A collection of beautifully designed, accessible, and customizable React components.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
- **Icons**: [Lucide React](https://lucide.dev/) - A clean and consistent icon library.

## Project Structure

The project follows a standard Next.js App Router structure. Here's a breakdown of the key directories:

```
.
├── public/                  # Static assets (images, fonts, etc.)
├── src/
│   ├── app/                 # Next.js App Router directory
│   │   ├── globals.css      # Global CSS styles
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # Main page component
│   ├── components/
│   │   ├── layout/          # Layout components (Header, Footer)
│   │   ├── sections/        # Page sections (Hero, About, Services, etc.)
│   │   └── ui/              # ShadCN UI components
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # Utility functions
├── package.json             # Project dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## Getting Started

To get the project up and running on your local machine, follow these simple steps.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18 or later) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/upward-motion.git
    cd upward-motion
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

### Running the Development Server

Once the dependencies are installed, you can start the development server:

```bash
npm run dev
```

This will start the development server on `http://localhost:9002`. Open this URL in your browser to see the application in action. The app will automatically reload if you make any changes to the source files.

## Available Scripts

-   `npm run dev`: Starts the development server with Turbopack for faster performance.
-   `npm run build`: Builds the application for production.
-   `npm run start`: Starts a production server.
-   `npm run lint`: Lints the code using Next.js's built-in ESLint configuration.
-   `npm run typecheck`: Runs the TypeScript compiler to check for type errors.

## Learn More

To learn more about the technologies used in this project, check out the following resources:

-   [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
-   [React Documentation](https://react.dev/) - learn about React.
-   [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about Tailwind CSS.
-   [ShadCN UI Documentation](https://ui.shadcn.com/docs) - learn about ShadCN UI components.
