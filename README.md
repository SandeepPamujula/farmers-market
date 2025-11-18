# Farmers Marketplace

A Next.js monolith application for a farmers marketplace with AWS Lambda deployment support.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Zod** - Schema validation
- **Storybook** - Component development and testing
- **AWS CDK** - Infrastructure as code
- **OpenNext** - Next.js to AWS Lambda adapter
- **Tailwind CSS** - Styling

## Project Structure

```
root/
 ├── app/                     # App Router
 │     ├── api/               # API routes
 │     │     └── profile/
 │     │           └── route.ts
 │     ├── profile/page.tsx   # Profile UI
 │     └── layout.tsx
 │
 ├── components/
 │     └── ProfileCard/
 │           ├── ProfileCard.tsx
 │           └── ProfileCard.stories.tsx
 │
 ├── models/
 │     └── profile.schema.ts  # Zod schema
 │
 ├── infra/                   # AWS CDK Infrastructure
 │     ├── bin/infra.ts
 │     └── lib/infra-stack.ts
 │
 ├── .storybook/
 ├── next.config.js
 ├── open-next.config.ts
 └── package.json
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Storybook

Run Storybook:

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) to view components.

## Building for Production

### Build the Next.js App

```bash
npm run build
npx open-next build
```

This creates Lambda-ready artifacts in `.open-next/`.

## Deployment

### Deploy Infrastructure with AWS CDK

```bash
cd infra
npm install
cdk bootstrap
cdk deploy
```

## Features

- Profile API endpoint (`/api/profile`)
- Profile page with data fetching
- ProfileCard component with Storybook stories
- AWS CDK infrastructure for Lambda deployment
- Type-safe API responses with Zod

## Next Steps

- Add login/authentication
- Add farmer/product marketplace
- Add admin dashboards

