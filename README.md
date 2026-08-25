# Travel Unbounded

A responsive full-stack travel website built as part of the Full Stack Developer assignment.

The application allows users to explore travel destinations and submit a travel enquiry. Enquiries are validated on both the frontend and backend and persisted in MongoDB.

## Features

- Responsive travel website
- Travel-focused home page
- Hero section with CTA
- India and international destination sections
- Reusable destination card component
- Destination listing page
- About page
- Travel enquiry form
- Client-side form validation
- Server-side form validation
- Email validation
- Phone number validation
- Future travel date validation
- Number of travelers validation
- Hotel category selection
- Country code support
- Number of children validation
- Loading state during form submission
- User-friendly error handling
- Success confirmation popup
- Automatic navigation to the home page after successful submission
- MongoDB database persistence
- REST API for enquiries
- Responsive design for desktop, tablet and mobile

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- CSS

### Backend

- Node.js
- Express.js
- REST API
- CORS
- dotenv

### Database

- MongoDB Atlas
- Mongoose

## Project Structure

```text
Travel-Unbounded/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── enquiryController.js
│   │   ├── models/
│   │   │   └── Enquiry.js
│   │   ├── routes/
│   │   │   └── enquiryRoutes.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── destinations/
    │   │   │   └── page.tsx
    │   │   ├── enquiry/
    │   │   │   ├── page.tsx
    │   │   │   └── index.css
    │   │   ├── page.tsx
    │   │   ├── layout.tsx
    │   │   └── globals.css
    │   │
    │   └── components/
    │       ├── DestinationCard/
    │       ├── FeaturedDestinations/
    │       ├── Hero/
    │       └── Navbar/
    │
    ├── public/
    ├── package.json
    └── next.config.ts