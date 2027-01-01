
<div align="center">

# MyCloset – Outfit Curator

### Your digital wardrobe. Your personal style.

A modern web application for organizing your wardrobe,
creating outfits and simplifying everyday styling.

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

[Live Demo](https://mycloset-outfit-curator.lovable.app)

</div>

---

## 🌷 Project Overview

MyCloset is a responsive digital wardrobe application designed
to help users organize their clothing, discover outfit
combinations and manage their personal style in one place.

The project combines a minimalist fashion-inspired interface
with user authentication, persistent data storage and
personal wardrobe management.

It was developed as part of the ITAcademy Frontend
Development program.

---

## ✨ Features

### User Authentication

- User registration and login
- User logout
- Password reset
- Personalized user accounts

### Wardrobe Management

- Add new clothing items
- Upload clothing images
- Browse personal wardrobe
- Edit and delete clothing items
- Search and filter items by category

### Outfit Management

- Create personalized outfits
- View saved outfit combinations
- Delete outfits
- Store wardrobe and outfit data in a database

### User Experience

- Responsive design
- Minimalist and elegant interface
- Intuitive navigation
- Consistent visual styling

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TypeScript | Type-safe development |
| Vite | Development and build tooling |
| Tailwind CSS 4 | Styling and responsive design |
| TanStack Router | Application navigation |
| TanStack Start | Application framework |
| Supabase | Backend services |
| Lovable | AI-assisted application development |
| Git & GitHub | Version control |

---

## 🔐 Authentication & Security

MyCloset uses an external Supabase project for backend
functionality.

### Supabase Authentication

Handles user registration, login, logout and password reset.

### Supabase Database

The application uses three main database tables:

- `wardrobe_items`
- `outfits`
- `outfit_items`

### Supabase Storage

Clothing images are stored in a private storage bucket
named `clothing-images`.

### Row Level Security (RLS)

Row Level Security policies are configured to restrict
access to each user's own wardrobe items, outfits
and associated data.

---

## 🎨 Design & User Experience

The visual design is inspired by modern fashion platforms.

The application features a neutral color palette,
clean typography, consistent spacing and simple navigation.

The interface is designed to adapt to desktop computers,
tablets and mobile devices.

---

## 📸 Screenshots

<p align="center">
  <img src="./screenshots/Screenshot%202026-12-30%20181559.png" width="48%" alt="MyCloset preview 1">
  <img src="./screenshots/Screenshot%202026-12-30%20181637.png" width="48%" alt="MyCloset preview 2">
</p>

<p align="center">
  <img src="./screenshots/Screenshot%202026-12-30%20181659.png" width="48%" alt="MyCloset preview 3">
  <img src="./screenshots/Screenshot%202026-12-30%20181748.png" width="48%" alt="MyCloset preview 4">
</p>

[View all application screenshots](./screenshots)

---

## 📁 Project Structure

```text
mycloset-outfit-curator/
├── public/
├── screenshots/
├── src/
├── supabase/
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

- `public/` – Public application assets
- `screenshots/` – Application previews
- `src/` – Application source code
- `supabase/` – Supabase configuration and database resources
- `.env.example` – Example environment configuration

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/kristinajeremic/mycloset-outfit-curator.git
```

### 2. Open the project directory

```bash
cd mycloset-outfit-curator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a local `.env` file using `.env.example` as a template.

Replace the example values with your own Supabase project
configuration.

Configure the required database tables, authentication,
storage bucket and Row Level Security policies in Supabase.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Additional commands

```bash
npm run build
npm run lint
npm run test
```

---

## 🤖 AI-Assisted Development

This project was developed with the assistance of AI tools:

- **Lovable** – Application generation, interface design
  and functionality implementation.
- **ChatGPT** – Assistance with requirements, prompt writing,
  Supabase integration, testing and documentation.

The generated application was reviewed and tested through
the user interface and Supabase Dashboard.

---

## 🌱 Future Improvements

- Favorite outfit collections
- Seasonal wardrobe organization
- Outfit planning calendar
- Personalized outfit recommendations
- Dark mode support

---

## 👩🏻‍💻 Author

**Kristina Jeremić**

Frontend Development Student at ITAcademy.

[GitHub Profile](https://github.com/kristinajeremic)

---

<div align="center">

Made with creativity, curiosity and a love for fashion. 🤍

MyCloset © 2026

</div>
