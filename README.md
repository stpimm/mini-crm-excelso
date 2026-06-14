# Work Sample Test - System Developer Office Excelso 

A simple Customer Relationship Management application for culinary businesses. It operates under a Schema-First approach, Clean Architecture, and MVVM model. Styled with custom themes inspired by the Wise design language.

## Prerequisites

- Node.js (version 18 or higher)
- npm (version 9 or higher)

## Project Structure

- `packages/schemas/`: Single source of truth containing Zod schemas and shared types.
- `backend/`: Express + TypeScript API server. Saves data to local JSON file `db.json`.
- `frontend/`: React + TypeScript UI styled with Tailwind CSS following MVVM guidelines.

## Getting Started

1. **Install Dependencies**
   Run the following command at the root directory:
   ```bash
   npm install
   ```

2. **Run in Development Mode**
   Start both backend and frontend concurrently from the root directory:
   ```bash
   npm run dev
   ```
   Or run them individually:
   - Backend: `npm run dev:backend` (accessible on `http://localhost:3000`)
   - Frontend: `npm run dev:frontend` (accessible on `http://localhost:5173`)

3. **Build Packages**
   Build schemas, backend, and frontend targets:
   ```bash
   npm run build
   ```
