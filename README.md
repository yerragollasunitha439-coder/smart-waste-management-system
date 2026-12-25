# EcoTrack — Smart Waste Management System

A responsive frontend portfolio project built with **HTML, CSS and vanilla JavaScript**.

## Features
- Dashboard with report, pending, bin and collection statistics
- Submit waste reports with issue type, priority, location and optional photo filename
- Search and filter waste reports
- Update report status
- Sample smart-bin fill-level monitoring
- Collection task management based on submitted reports
- Analytics by status, priority and location
- Export reports to CSV
- Responsive layout for desktop and mobile
- Browser `localStorage` persistence

## Run locally
1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or open it with VS Code and use Live Server.
4. Submit a sample report and explore the dashboard.

## Files
- `index.html` — page structure
- `style.css` — styling and responsive layout
- `script.js` — demo data and interactions

## Important demo limitations
This is a **frontend-only prototype**. Data is saved in the current browser using `localStorage`; it is not shared between users or devices. Bin readings and weekly collection chart values are sample data. The photo input records the filename only and does not upload or store the image. The map and real GPS view are not connected.

For a production system, add:
- Firebase or Supabase for authentication and shared database storage
- Cloud storage for uploaded photos
- IoT sensor integration for real bin fill levels
- A map service and location permissions for real coordinates
- Role-based access for residents, collection staff and administrators
- Server-side validation and audit logs

## Suggested GitHub repository description
A responsive Smart Waste Management dashboard for reporting waste issues, monitoring sample bin levels, managing collections and viewing analytics using HTML, CSS and JavaScript.
