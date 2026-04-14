# Booking System With Auth

This project is a seat booking system built with Node.js, Express, TypeScript, Drizzle ORM, PostgreSQL, and JWT-based authentication.

It includes:

- User registration and login
- Email verification
- Forgot and reset password flow
- Access and refresh token authentication
- Seat listing and seat booking APIs

The booking module exposes endpoints for fetching seat data and reserving a seat for a logged-in user.

## Project Structure

- `src/modules/auth` handles authentication, verification, password recovery, and token renewal
- `src/modules/booking` handles seat listing and booking
- `src/db` contains the database connection and schema
- `drizzle` contains generated migration files and schema snapshots

## Scripts

From `package.json`:

- `generate` - `drizzle-kit generate`
- `migrate` - `drizzle-kit migrate`
- `push` - `drizzle-kit push`
- `studio` - `drizzle-kit studio`
- `dev` - `tsc-watch --onSuccess "node dist/index"`
- `build` - `tsc -p .`

## Setup

1. Install dependencies.

    ```bash
    npm install
    ```

2. Generate the Drizzle migration files.

    ```bash
    npm run generate
    ```

3. Run the database migrations.

    ```bash
    npm run migrate
    ```

4. Start the database with Docker.

    ```bash
    docker compose up -d
    ```

5. Start the app in development mode.

    ```bash
    npm run dev
    ```

## Environment Variables

Make sure your `.env` file includes the required database, JWT, and email settings.

- `DATABASE_URL`
- `PORT`
- `NODE_ENV`
- `ACCESS_TOKEN_SECRET`
- `ACCESS_TOKEN_EXPIRES_IN`
- `REFRESH_TOKEN_SECRET`
- `REFRESH_TOKEN_EXPIRES_IN`
- SMTP settings for email verification and password reset

## Main API Areas

- `/api/auth` for register, login, verify, refresh, logout, and password reset
- `/api/bookings` for seat listing and booking

## Notes

- The app uses PostgreSQL through Drizzle ORM.
- Auth is handled with JWT access and refresh tokens.
- Seat booking requires an authenticated user.
