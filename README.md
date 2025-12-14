# MStudio GPT

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Pre-requisites

This project uses the following versions to seamlessly work.

1. Node v22.17.0
2. NPM v10.9.2

## Dependencies

The project uses following packages:

1. [TailwindCSS v4.1](https://tailwindcss.com/) for styling
2. [ShadCn](https://ui.shadcn.com/), [Radix UI](https://www.radix-ui.com/) for components and styling
3. [Axios](https://axios-http.com/docs/intro) for api calls
4. [Framer Motion](https://www.framer.com/motion/) for animations
5. [Socket.io](https://socket.io/) for real-time communication
6. [Lucide react](https://github.com/lucide-icons/lucide-react) for icons
7. [Zustand](https://github.com/pmndrs/zustand) for state management

## Project Structure

A typical structure for this project would look like this:

```
mstudio-gpt/
├── app/                      # Main application folder (App Router)
│   ├── api/                  # API routes
│   ├── (main)/               # Example route group for main app pages
│   │   ├── page.tsx          # Main application page
│   │   └── layout.tsx        # Layout for the main app
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Root page (e.g., landing or login)
│   └── template.tsx          # Template page (e.g., sidebar and header)
│
├── components/               # Shared, reusable React components
│   ├── forms/                # Form-specific components (e.g., create-music.tsx)
│   ├── layout/               # Layout components (e.g., profile-header.tsx)
│   └── ui/                   # Basic UI elements from ShadCn/Radix (e.g., button.tsx)
│
├── lib/                      # Utility functions and helpers (e.g., socket.io client setup)
│
├── public/                   # Static assets (images, fonts, etc.)
│
├── store/                    # Global state management (Zustand)
│   ├── musicStore.ts         # Store for music generation state
│   └── userStore.ts          # Store for user state and credits
│
├── .env.local                # Local environment variables
├── next.config.mjs           # Next.js configuration
├── package.json              # Project dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```


## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
