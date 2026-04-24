## Patel’s Rasoi – Cooking Studio

This repository contains the full source code for **Patel’s Rasoi**, an Indian cooking studio website built for a real client.  The goal of the project is to provide an inviting online presence where visitors can learn about Indian cuisine, book classes, hire a private chef, rent the studio space, and contact the owner – all while delivering real‑time updates about new cooking classes.  The entire application is localized for the German market.

### Features

* **Homepage (Startseite)** – hero section with a warm introduction, studio background and reasons to learn Indian cooking.
* **Cooking Classes (Kochkurse)** – list upcoming classes including date, time, available spots and price; display a countdown timer for the next event.
* **Private Chef (Privatkoch)** – invite the chef to cook at your home with a booking request form.
* **Rent the Space (Raum mieten)** – provide details and a contact form to hire the studio for private events.
* **Contact (Kontakt)** – contact details, map and a general enquiry form.
* **Admin panel** – secure interface to add new classes with date, time, maximum participants, price and description.
* **Real‑time notifications** – when a new class is added in the admin panel, subscribed users receive an in‑browser notification and an email alert.
* **Fully responsive design** – works across desktop, tablet and mobile.
* **Localization** – all pages are written in German for the Frankfurt/Germany market.

### Tech Stack

* **Frontend:** React (Vite template), TypeScript, React Router, Tailwind CSS
* **Backend:** Java, Spring Boot (Web, JPA), PostgreSQL
* **Real‑time:** Server‑Sent Events (SSE) for push notifications
* **Database:** PostgreSQL (default) / Supabase as a hosted alternative
* **Deployment:** Frontend on Vercel, Backend on Render

### Running Locally

1. **Clone the repo:**

   ```bash
   git clone https://github.com/Patidarmadhuri/patels-rasoi-cooking-studio.git
   cd patels-rasoi-cooking-studio
   ```

2. **Backend:**

   Ensure you have PostgreSQL running or configure `spring.datasource.url` in `backend/src/main/resources/application.properties` to match your environment.

   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

   The API will start on `http://localhost:8080` with endpoints under `/api`.

3. **Frontend:**

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   The React development server runs on `http://localhost:5173` (default Vite port).

4. **Real‑time notifications:**

   The frontend subscribes to `/api/classes/stream` using the `EventSource` API.  When the admin adds a new class, all connected clients will receive a notification toast.

### Repository Structure

```
patels-rasoi-cooking-studio/
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/example/rasoi/
│       ├── RasoiApplication.java
│       ├── entity/
│       │   ├── CookingClass.java
│       │   └── Booking.java
│       ├── repository/
│       │   ├── CookingClassRepository.java
│       │   └── BookingRepository.java
│       ├── controller/
│       │   ├── CookingClassController.java
│       │   └── BookingController.java
│       └── service/
│           ├── CookingClassService.java
│           ├── BookingService.java
│           └── NotificationService.java
├── frontend/
│   ├── index.html
│   ├── vite.config.ts
│   ├── package.json
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── components/
│       │   ├── Navbar.tsx
│       │   ├── HomePage.tsx
│       │   ├── ClassesPage.tsx
│       │   ├── PrivateChefPage.tsx
│       │   ├── RentSpacePage.tsx
│       │   ├── ContactPage.tsx
│       │   ├── AdminPage.tsx
│       │   └── NotificationToast.tsx
│       ├── hooks/
│       │   └── useClasses.ts
│       └── api/
│           ├── classes.ts
│           └── bookings.ts
└── README.md
```

### Screenshots

Include screenshots of the homepage, classes list, booking form and admin panel here.

### Topics/Tags

`react`, `spring-boot`, `postgresql`, `vite`, `full-stack`, `cooking`, `german`, `notifications`