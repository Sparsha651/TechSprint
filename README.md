ACRE AURA – REAL ESTATE PLATFORM

Discover Properties. Connect People. Simplify Real Estate.

1. Project Overview

Acre Aura is a web-based real estate platform designed to simplify property discovery and improve interactions between buyers and sellers.

The main idea behind Acre Aura is to bring property exploration, buyer and seller services, and community interaction together in one user-friendly platform.

It provides an organized digital space where buyers can explore properties, sellers can showcase their properties, and users can connect through the community section.

2. Inspiration

Acre Aura was inspired by the challenges people face when searching for properties and connecting with potential buyers or sellers.

Traditional property discovery can involve scattered information and multiple communication channels. Our goal is to make the process more organized, accessible, and convenient through a single digital platform.

Source-Antler India ( App -HouseEazy)

3. Key Features

- Home Page: Introduces the platform and provides easy navigation.
- Login and Signup: Provides user entry and registration interfaces.
- OTP Verification Interface: Provides an OTP verification step in the user interface.
- Property Listings: Displays property information for exploration.
- Buyer Section: Allows buyers to explore available property listings.
- Seller Section: Provides an interface for sellers to submit property details.
- Search and Filters: Helps users find properties based on search terms and categories.
- Community: Provides a space for community-related posts and interactions.
- Leads: Guides users towards the relevant buyer or seller section.
- Responsive Design: Designed to provide a user-friendly experience across different screen sizes.

4. Technologies Used

Technology| Purpose
Next.js| Frontend framework and App Router
React.js| Building user interfaces
JavaScript| Application logic and interactions
Context API| Sharing property-related data
React Hooks| Managing component state
CSS| Styling and responsive layouts
Git and GitHub| Version control and collaboration

5. Project Structure

Acre-Aura/
|
|-- public/
|
|-- src/
|   |-- app/
|   |   |-- home/
|   |   |-- login/
|   |   |-- signup/
|   |   |-- verify-otp/
|   |   |-- properties/
|   |   |-- community/
|   |   |-- leads/
|   |
|   |-- components/
|   |   |-- common/
|   |   |-- home/
|   |   |-- buyer/
|   |   |-- seller/
|   |   |-- community/
|   |
|   |-- context/
|   |
|   |-- data/
|
|-- package.json
|-- README.md

6. Installation and Setup

Follow these steps to run the project locally.

Step 1: Clone the Repository

git clone https://github.com/Sparsha651/TechSprint.git

Step 2: Navigate to the Project Folder

cd TechSprint

Step 3: Install Dependencies

npm install

Step 4: Start the Development Server

npm run dev

Step 5: Open in Browser

Visit the following URL:

http://localhost:3000

The application will run on the local development server.

7. Team Members and Contributions

Acre Aura was developed collaboratively by two team members.

Team Member| Contribution
Sparsha T S| Frontend development, login/signup and OTP interfaces, homepage, community section, leads role selection, reusable components, and application structure.
Varsha| Properties section, buyer and seller interfaces, property search, listing forms, and related features.

8. Design System

Acre Aura follows a consistent visual identity with a modern and professional appearance.

Color Palette

Design Element| Hex Code
Primary Navy Blue| "#10264F"
Deep Blue| "#0B3D68"
Coral| "#F07861"
White| "#FFFFFF"
Light Background| "#F5F7FB"

Typography

- Font Family: Inter / Sans-serif
- Clear and readable headings.
- Consistent font sizes and weights.
- Simple and user-friendly text styling.

UI Components

- Reusable navigation bar and logo.
- Headers and buttons.
- Property cards.
- Search bars and filters.
- Forms and input fields.
- Community cards and sections.

9. Project Objective

The objective of Acre Aura is to create a convenient and organized real estate platform that connects property exploration with buyer-seller interactions and community engagement.

10. Future Enhancements

The following features are planned for future development:

1. Firebase Realtime Database: Integrate Firebase Realtime Database to store and synchronize property and user-related data in real time.
2. Firebase Authentication: Implement secure user authentication using Firebase Authentication.
3. AI Chatbot: Develop an AI-powered chatbot using Google's Gemini AI to assist users with property-related queries and improve the user experience.

---

ACRE AURA – Discover Properties. Connect People. Simplify Real Estate.



This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
