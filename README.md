# SafeHer – Women Safety & Emergency Assistance Platform

SafeHer is a frontend-based women’s safety and emergency assistance platform built using React and Vite. It provides a user-friendly dashboard with safety tools, emergency contact management, location sharing, safe places, and role-based dashboards.

This project is developed as an internship project prototype.

## Features

- **User Dashboard:** Safety overview and SOS demonstration.
- **Emergency Contacts:** Add, manage, and save trusted contacts.
- **My Location:** Access browser geolocation and share location.
- **SOS Demo:** Interactive SOS confirmation and demo activity tracking.
- **Alert History:** View, search, and filter demo activities.
- **My Profile:** Manage personal profile information.
- **Safe Places:** Browse sample safe-place categories and open Google Maps searches.
- **Volunteer Dashboard:** View sample assistance requests and accept or decline them.
- **Admin Dashboard:** View illustrative statistics and demo activities.
- **Role-Based Navigation:** Switch between User, Volunteer, and Admin demo roles.
- **Settings:** Manage preferences with browser local storage.
- **Responsive Design:** Dashboard layout adapts to different screen sizes.

## Technologies Used

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Lucide React Icons
- Browser Geolocation API
- Local Storage API

## Installation and Setup

Follow these steps to run the project locally.

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd women-safety-platform
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Project Structure

```text
women-safety-platform/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Demo Limitations

**Important:** SafeHer is currently a frontend prototype.

- SOS alerts are demonstrations only. No emergency services or contacts are notified.
- Volunteer requests and Admin statistics use sample data.
- Role selection is a frontend demonstration, not secure authentication or access control.
- Data persistence uses browser local storage.
- Safe-place listings are illustrative and are not verified emergency resources.
- No backend, database, or real-time emergency response system is currently connected.

## Future Improvements

- Backend and database integration.
- Secure user authentication and authorization.
- Real-time location tracking.
- Verified safe-place listings.
- Real-time emergency notifications.
- Volunteer and emergency response coordination.

## Project Purpose

The goal of SafeHer is to demonstrate how a digital platform can bring together personal safety tools, emergency contacts, location sharing, and assistance-related features in one accessible interface.

---

**Developed as an internship frontend project.**