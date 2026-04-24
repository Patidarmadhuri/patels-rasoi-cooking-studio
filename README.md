# Patel’s Rasoi – Cooking Studio

Full-stack Indian cooking studio website built for a client. Visitors can learn about Indian cuisine, book cooking classes, hire a private chef, rent the studio space, and contact the owner. The site is localized for the German market and includes real-time notifications when new classes are added.

## Features
- Home page introducing the studio and Indian cooking
- Cooking classes list with dates, times, spots available, prices and countdown timer
- Private chef booking form
- Room rental inquiry form
- Contact details and general enquiry form
- Admin panel to add new classes (date, time, capacity, price, description)
- Real-time notifications to subscribers via browser and email
- Fully responsive design, German language

## Tech Stack
- Frontend: React (Vite), TypeScript, Tailwind CSS, React Router
- Backend: Java, Spring Boot (Web, JPA), PostgreSQL
- Real-time: Server-Sent Events (SSE)
- Deployment: Vercel (frontend), Render (backend)

## Running Locally
Clone the repo and run the backend via `./mvnw spring-boot:run` in `backend`. Configure `spring.datasource.url` for your PostgreSQL instance. Then start the React frontend with `npm install` and `npm run dev` in `frontend` (port 5173). The frontend subscribes to `/api/classes/stream` for live updates.

## Structure
`backend/` contains Spring Boot code (entities, repositories, services, controllers) and `frontend/` contains a React app with pages for home, classes, private chef, rent space, contact and admin. See the full directory tree for details.

## Screenshots
Add screenshots of the homepage, classes list, booking form, and admin panel here.

## Topics/Tags
react, spring-boot, postgresql, vite, full-stack, cooking, german, notifications
