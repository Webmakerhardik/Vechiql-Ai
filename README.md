
# 🚗 Vehiql AI – Intelligent Car Marketplace

**Discover. Explore. Experience. Drive.**

Vehiql AI is a modern, AI-powered car marketplace designed to make buying and exploring cars smarter, faster, and more convenient. Built with Next.js, Supabase, Prisma, and Google's Gemini AI, the platform combines intelligent vehicle discovery with a seamless car-shopping experience.

Whether you're searching for your dream car, exploring detailed vehicle information, calculating monthly EMIs, or scheduling a test drive, Vehiql brings everything together in one place.

---

## ✨ Features

### 🤖 AI-Powered Car Discovery
- Intelligent vehicle search using AI.
- AI-powered image-based vehicle discovery.
- Smart vehicle information extraction.
- Explore cars with detailed specifications.

### 🚘 Car Marketplace
- Browse and explore available vehicles.
- View detailed car information and specifications.
- Search and filter cars based on preferences.
- Save your favourite vehicles for later.

### 💰 Smart EMI Calculator
- Calculate estimated monthly installments.
- Explore financing options based on vehicle prices.
- Make more informed car-buying decisions.

### 📅 Test Drive Booking
- Schedule test drives for your preferred vehicles.
- Manage test drive reservations.
- Track booking information.

### 🔐 Authentication & Security
- Secure authentication using Clerk.
- Protected user and administrator routes.
- Role-based access and authorization.
- API protection using ArcJet.

### 📊 Admin Dashboard
- Manage vehicle listings.
- Add and update car information.
- Monitor test drive bookings.
- Manage marketplace activities.

### 🎨 Modern User Interface
- Responsive design for desktop, tablet, and mobile.
- Built with Tailwind CSS and Shadcn UI.
- Clean layouts and interactive components.
- Smooth and user-friendly experience.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | Full-stack React framework |
| React 19 | User interface |
| Supabase | Backend services and database integration |
| Prisma ORM | Database management |
| PostgreSQL | Relational database |
| Clerk | Authentication and user management |
| Google Gemini AI | AI-powered vehicle features |
| ArcJet | Security and request protection |
| Tailwind CSS | Styling and responsive design |
| Shadcn UI | Reusable UI components |
| Lucide React | Icons |

---

## 📂 Project Structure

```text
Vehiql-Ai/
│
├── actions/                 # Server actions
├── app/                    # Next.js application routes
│   ├── admin/              # Admin dashboard
│   ├── cars/               # Car listings and details
│   ├── reservations/       # Reservations
│   ├── saved-cars/         # Saved vehicles
│   ├── sign-in/            # Authentication
│   ├── sign-up/            # User registration
│   └── test-drive/         # Test drive booking
│
├── components/             # Reusable UI components
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities and configurations
├── prisma/                 # Prisma schema
├── public/                 # Static assets
├── middleware.js           # Route protection
├── next.config.mjs         # Next.js configuration
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run Vehiql AI locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Webmakerhardik/Vechiql-Ai.git
```

### 2. Navigate to the Project

```bash
cd Vechiql-Ai
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
# Database Configuration
DATABASE_URL=
DIRECT_URL=

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Google Gemini AI
GEMINI_API_KEY=

# ArcJet Security
ARCJET_KEY=
```

**Important:** Add your actual credentials to the environment file. Never commit your `.env` file or expose secret API keys on GitHub.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

Make sure your PostgreSQL database is configured and accessible through the provided connection strings.

If your database schema needs to be synchronized for a fresh development database, run:

```bash
npx prisma db push
```

### 6. Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

http://localhost:3000

You're ready to explore Vehiql AI! 🎉

---

## 🔑 Environment Variables Explained

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection URL |
| `DIRECT_URL` | Direct database connection URL |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk public authentication key |
| `CLERK_SECRET_KEY` | Clerk secret authentication key |
| `GEMINI_API_KEY` | Google Gemini API key |
| `ARCJET_KEY` | ArcJet security API key |

The Clerk sign-in and sign-up URL variables configure the authentication routes.

---

## 🚀 Deployment

Vehiql AI can be deployed using **Vercel**.

1. Push your project to GitHub.
2. Import the repository into Vercel.
3. Configure all required environment variables in Vercel project settings.
4. Ensure your PostgreSQL database is accessible.
5. Deploy the application.

**Note:** Run Prisma generation during installation/build and ensure your production database schema is synchronized before using the application.

---

## 🔮 Future Improvements

- Advanced AI-powered vehicle recommendations.
- More personalized car discovery.
- Enhanced vehicle comparison features.
- Advanced financing and loan integrations.
- Real-time notifications for bookings.
- Improved analytics for administrators.

---

## 👨‍💻 Developer

**Hardik Gupta**

Full Stack Developer | AI Enthusiast | Software Engineer

- GitHub: [@Webmakerhardik](https://github.com/Webmakerhardik)
- Project Repository: [Vehiql-Ai](https://github.com/Webmakerhardik/Vechiql-Ai)

---

## ⭐ Support

If you find Vehiql AI interesting, consider giving the repository a ⭐ on GitHub.

Your support and feedback are always appreciated!

**Built with ❤️ and a passion for technology by Hardik Gupta.**
