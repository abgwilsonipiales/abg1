## Crush Readme

This file provides a set of guidelines for building, linting, and testing the codebase.

### Build, Lint, and Test Commands

- **Build:** `npm run build`
- **Lint:** `npm run lint`
- **Test:** `npm run test`
- **Run a single test:** `npm test -- src/tests/auth.test.js`

### Code Style and Conventions

- **Imports:** Use absolute paths for imports from the `src` directory.
- **Formatting:** Use Prettier for consistent code formatting.
- **Types:** Use TypeScript for type safety.
- **Naming Conventions:** Use camelCase for variables and functions, and PascalCase for components.
- **Error Handling:** Use try/catch blocks for handling errors in async functions.
- **API:** Use the Supabase client for all API requests.
- **State Management:** Use React Context for state management.
- **Components:** Create components in the `src/components` directory.
- **Styling:** Use Tailwind CSS for styling.
- **Routing:** Use React Router for routing.
- **Environment Variables:** Use a `.env` file for environment variables.
- **Database:** Use Prisma for database migrations.
- **Deployment:** Use Cloudflare Workers for deployment.
