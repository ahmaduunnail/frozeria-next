# Assessment BNSP

A full-stack assessment management application built with modern web technologies.

## DEMO

https://drive.google.com/file/d/16H-an7FPun1S8M2wxclCbctrJq8mMUrN/view?usp=sharing



## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Backend**: Node.js with tRPC for type-safe APIs
- **Database**: MongoDB
- **Storage**: AWS S3 (with MinIO support for local development)
- **Styling**: Tailwind CSS with shadcn components
- **Form Management**: React Hook Form with Zod validation
- **State Management**: TanStack React Query

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- MinIO or AWS S3 credentials (optional, for file storage)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```

3. Set up your environment variables (create `.env.local`):
   ```
   DATABASE_URL=your_mongodb_connection_string
   AWS_REGION=us-east-1
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   ```

4. Seed the database:
   ```bash
   bun run seed
   ```

### Development

Start the development server:
```bash
bun run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `bun run dev` - Start the development server
- `bun run build` - Build the application for production
- `bun start` - Start the production server
- `bun run lint` - Run ESLint
- `bun run format` - Format code with Prettier
- `bun run typecheck` - Type check with TypeScript
- `bun run seed` - Seed the database with initial data

## Project Structure

```
├── app/                 # Next.js app directory with pages and components
├── backend/             # Backend API logic and database seeds
├── docker/              # Docker configuration files
├── public/              # Static assets
├── components.json      # shadcn component configuration
└── package.json         # Project dependencies
```
