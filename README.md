# Room Booking Server

REST API for booking meeting rooms in offices: one-time and recurring bookings, invitations, email notifications and role-based access.

Built with NestJS, TypeScript, PostgreSQL and TypeORM.

## Features

- **Bookings**: one-time and recurring bookings; create, update, cancel, list all or your own
- **Invitations**: invite colleagues to a booking
- **Auth**: sign up, sign in with JWT, change and reset password by email
- **Roles**: role-based access with guards; admins can create users
- **Offices and rooms**: offices with floors, rooms and room devices
- **Email**: Nodemailer with Handlebars templates
- **Database**: PostgreSQL with TypeORM and migrations

## Tech stack

NestJS 9 · TypeScript · PostgreSQL · TypeORM · Passport (JWT, local) · class-validator · Nodemailer · Handlebars · Jest

## API overview

| Method | Path | Description |
|---|---|---|
| POST | `/signup` | Register |
| POST | `/signin` | Sign in, returns a JWT |
| POST | `/auth/change-password` | Change password |
| POST | `/auth/reset-password` | Reset password by email |
| GET | `/bookings` | List bookings |
| GET | `/bookings/own` | Current user's bookings |
| GET | `/bookings/:id` | Booking details |
| POST, PATCH | `/bookings/one-time` | Create or update a one-time booking |
| POST, PATCH | `/bookings/recurring` | Create or update a recurring booking |
| DELETE | `/bookings/one-time/:id`, `/bookings/recurring/:id` | Cancel a booking |
| POST | `/invitations` | Invite users to a booking |
| GET, POST | `/offices`, `/offices/:id` | Offices |
| GET | `/rooms`, `/rooms/info` | Rooms |
| GET, POST | `/users`, `/users/:id` | Users |
| POST | `/admin/user` | Admin: create a user |

## Getting started

```bash
npm install
cp .env.example .env   # fill in your values
npm run migration:run
npm run start:dev
```

The server runs on `http://localhost:5000` by default.

## Environment variables

| Variable | Purpose |
|---|---|
| `PORT` | Server port (default 5000) |
| `DATABASE_URL` | PostgreSQL connection URL |
| `TYPEORM_HOST`, `TYPEORM_PORT`, `TYPEORM_USERNAME`, `TYPEORM_PASSWORD`, `TYPEORM_DATABASE` | PostgreSQL connection settings |
| `JWTSECRET` | Secret for signing JWTs |
| `MAIL_HOST`, `MAIL_USER`, `MAIL_PASSWORD`, `MAIL_FROM` | SMTP settings for outgoing email |
| `EMAIL_VERIFICATION_URL` | Base URL for links in emails |

## My role

Team project with three developers. I wrote 95 of 136 commits (about 70%), including:

- the booking module: one-time and recurring bookings
- the data model: entities and almost all database migrations
- the invitations module
- authentication and user management, together with a teammate
