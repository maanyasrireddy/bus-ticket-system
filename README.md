# Parivahan Bus Reservation System

A simple and modern bus ticket booking web application built with HTML, CSS, and JavaScript. The project provides a smooth user experience for browsing available bus routes, selecting seats, completing a payment form, and viewing booking details through an admin dashboard.

## Features

- Home page with attractive bus travel landing section
- Bus search page with route-based search functionality
- Seat selection and passenger information form
- Payment page with booking confirmation flow
- Admin dashboard showing recent bookings and total revenue
- Firebase Firestore integration for storing booking records
- Responsive and clean UI design

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Firebase Hosting
- Firebase Firestore

## Project Structure

- index.html - Home page
- search.html / search.js - Bus search and route selection
- booking.html / booking.js - Seat selection and booking details
- payment.html / payment.js - Payment and ticket confirmation flow
- admin.html / admin.js - Admin dashboard for bookings overview
- firebase.js - Firebase configuration and Firestore initialization
- style.css - Main styling for the application

## Getting Started

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   ```

2. Open the project folder:
   ```bash
   cd "bus ticketing System"
   ```

3. Start a local server (recommended):
   ```bash
   python -m http.server 8000
   ```

4. Open your browser and visit:
   ```text
   http://localhost:8000
   ```

## Firebase Setup

This project is already connected to Firebase Firestore using the configuration in firebase.js.

If you want to use your own Firebase project:

1. Create a Firebase project in the Firebase Console.
2. Enable Firestore Database.
3. Replace the configuration values in firebase.js with your own project credentials.
4. Deploy the app using Firebase Hosting if needed.

## Deployment

If Firebase CLI is installed, you can deploy the project with:

```bash
firebase deploy
```

## Notes

- The app uses browser local storage for temporary booking data and Firebase Firestore for storing confirmed bookings.
- The file app.py is currently empty and can be extended later if you want to add a backend or server-side logic.

## License

This project is open for learning and personal use.
