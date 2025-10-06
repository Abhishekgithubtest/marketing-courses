# MarketLearn - Marketing Courses Platform

A full-stack Next.js 14 web application for offering online business and digital marketing courses, built with TypeScript, MongoDB, and modern UI components.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design using Tailwind CSS and custom components
- **Course Management**: Browse, search, and filter marketing courses
- **Multi-step Application Form**: Seamless course enrollment process
- **Testimonials System**: Student reviews and ratings
- **Feedback & Support**: Integrated feedback and technical support systems
- **MongoDB Integration**: Full-stack CRUD operations with Mongoose ORM
- **Framer Motion Animations**: Smooth, engaging user interactions
- **SEO Optimized**: Proper metadata and OG tags for all pages

## 📋 Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Lucide React** (icons)

### Backend
- **Next.js API Routes**
- **MongoDB** with **Mongoose**
- **Node.js**

### UI Components
- Custom components inspired by Shadcn UI
- Form handling with React Hook Form + Zod (ready for integration)

## 🛠️ Installation

### Prerequisites
- Node.js 18+ installed
- MongoDB installed locally OR MongoDB Atlas account

### Setup Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   - Update `.env.local` with your MongoDB connection string
   
   For local MongoDB:
   ```
   MONGODB_URI=mongodb://localhost:27017/marketing-courses
   ```
   
   For MongoDB Atlas:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/marketing-courses
   ```

3. **Start MongoDB (if using local installation)**
   ```bash
   mongod
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📂 Project Structure

```
marketing-courses/
├── app/
│   ├── about/              # About page
│   ├── api/                # API routes
│   │   ├── courses/        # Courses API
│   │   ├── feedback/       # Feedback API
│   │   ├── testimonials/   # Testimonials API
│   │   ├── apply/          # Applications API
│   │   └── support/        # Support tickets API
│   ├── apply/              # Application form page
│   ├── courses/            # Courses listing page
│   ├── feedback/           # Feedback form page
│   ├── technical-support/  # Support page
│   ├── testimonials/       # Testimonials page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   ├── CourseCard.tsx      # Course card component
│   └── TestimonialCard.tsx # Testimonial card component
├── lib/
│   ├── models/             # Mongoose models
│   │   ├── Course.ts
│   │   ├── Feedback.ts
│   │   ├── Testimonial.ts
│   │   ├── Application.ts
│   │   └── Support.ts
│   ├── dbConnect.ts        # MongoDB connection utility
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## 🎨 Key Pages

1. **Home** (`/`) - Hero section, featured courses, testimonials
2. **Courses** (`/courses`) - Browse and search courses
3. **About** (`/about`) - Company mission and vision
4. **Apply** (`/apply`) - Multi-step course application form
5. **Testimonials** (`/testimonials`) - Student reviews
6. **Feedback** (`/feedback`) - Submit feedback
7. **Technical Support** (`/technical-support`) - Get help

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## 📝 Development Scripts

```bash
npm run dev      # Run development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run linter
```

## 🎯 Future Enhancements

- User authentication with NextAuth.js
- Payment integration (Stripe/PayPal)
- Admin dashboard
- Email notifications
- Course progress tracking
- Certificate generation
- Dark mode support

---

**Happy Learning! 🎓**
