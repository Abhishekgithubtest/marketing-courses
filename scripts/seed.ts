import mongoose from "mongoose";
import Course from "../lib/models/Course";
import Testimonial from "../lib/models/Testimonial";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://yamini:yamini123@cluster0.jhxvcad.mongodb.net/abhishek?retryWrites=true&w=majority&appName=Cluster0";

const sampleCourses = [
  {
    title: "Digital Marketing Fundamentals",
    description: "Master the basics of digital marketing including SEO, SEM, social media, and content marketing.",
    longDescription: "This comprehensive course covers all aspects of digital marketing from ground up. Learn how to create effective marketing campaigns, understand customer behavior, and drive business growth through digital channels.",
    image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=800&h=600&fit=crop",
    duration: "8 weeks",
    price: 299,
    difficulty: "Beginner",
    rating: 4.8,
    studentsEnrolled: 1250,
    instructor: "Sarah Johnson",
    category: "Digital Marketing",
    syllabus: [
      "Introduction to Digital Marketing",
      "SEO Fundamentals",
      "Social Media Marketing",
      "Content Marketing Strategy",
      "Email Marketing",
      "Analytics and Reporting"
    ],
    prerequisites: ["Basic computer skills", "Internet browsing knowledge"],
    isActive: true
  },
  {
    title: "Advanced SEO Strategies",
    description: "Take your SEO skills to the next level with advanced techniques, link building, and technical SEO.",
    longDescription: "Deep dive into advanced SEO strategies that will help you rank higher in search engines. Learn technical SEO, advanced keyword research, international SEO, and enterprise-level optimization techniques.",
    image: "https://images.unsplash.com/photo-1562577309-2592ab84b1bc?w=800&h=600&fit=crop",
    duration: "10 weeks",
    price: 399,
    difficulty: "Advanced",
    rating: 4.9,
    studentsEnrolled: 856,
    instructor: "Michael Chen",
    category: "SEO",
    syllabus: [
      "Technical SEO Deep Dive",
      "Advanced Keyword Research",
      "Link Building Strategies",
      "Local SEO",
      "International SEO",
      "Enterprise SEO"
    ],
    prerequisites: ["Basic SEO knowledge", "Understanding of HTML/CSS"],
    isActive: true
  },
  {
    title: "Social Media Marketing Masterclass",
    description: "Learn to create engaging content and grow your brand across Facebook, Instagram, LinkedIn, and Twitter.",
    longDescription: "Become a social media marketing expert. This course teaches you how to build a strong social media presence, create viral content, run successful ad campaigns, and measure your ROI across all major platforms.",
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=800&h=600&fit=crop",
    duration: "6 weeks",
    price: 249,
    difficulty: "Intermediate",
    rating: 4.7,
    studentsEnrolled: 2100,
    instructor: "Emma Davis",
    category: "Social Media",
    syllabus: [
      "Social Media Strategy",
      "Content Creation & Curation",
      "Facebook & Instagram Marketing",
      "LinkedIn for Business",
      "Twitter Marketing",
      "Social Media Analytics"
    ],
    prerequisites: ["Basic marketing knowledge", "Familiarity with social media platforms"],
    isActive: true
  },
  {
    title: "Email Marketing & Automation",
    description: "Build powerful email campaigns, automate your marketing, and increase conversions with proven strategies.",
    longDescription: "Master email marketing from strategy to execution. Learn how to build email lists, create compelling campaigns, set up automation workflows, and optimize for maximum engagement and conversions.",
    image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&h=600&fit=crop",
    duration: "5 weeks",
    price: 199,
    difficulty: "Beginner",
    rating: 4.6,
    studentsEnrolled: 1450,
    instructor: "David Martinez",
    category: "Email Marketing",
    syllabus: [
      "Email Marketing Fundamentals",
      "List Building Strategies",
      "Email Copywriting",
      "Marketing Automation",
      "A/B Testing",
      "Email Analytics"
    ],
    prerequisites: ["None"],
    isActive: true
  },
  {
    title: "Content Marketing & Copywriting",
    description: "Create compelling content that converts. Learn storytelling, copywriting, and content strategy.",
    longDescription: "Discover the art and science of content marketing. Learn how to create content that resonates with your audience, drives traffic, and converts visitors into customers. Master copywriting techniques used by top marketers.",
    image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=600&fit=crop",
    duration: "7 weeks",
    price: 279,
    difficulty: "Intermediate",
    rating: 4.8,
    studentsEnrolled: 1680,
    instructor: "Lisa Anderson",
    category: "Content Marketing",
    syllabus: [
      "Content Strategy Development",
      "Copywriting Fundamentals",
      "Storytelling for Brands",
      "Blog Writing",
      "Video Content Creation",
      "Content Distribution"
    ],
    prerequisites: ["Good writing skills", "Basic marketing knowledge"],
    isActive: true
  },
  {
    title: "Google Ads & PPC Mastery",
    description: "Master paid advertising with Google Ads, display advertising, and remarketing campaigns.",
    longDescription: "Become a Google Ads expert. Learn how to create profitable PPC campaigns, optimize ad spend, use advanced targeting, and maximize your ROI on the world's largest advertising platform.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    duration: "8 weeks",
    price: 349,
    difficulty: "Intermediate",
    rating: 4.7,
    studentsEnrolled: 1320,
    instructor: "Robert Kim",
    category: "PPC",
    syllabus: [
      "Google Ads Fundamentals",
      "Search Campaigns",
      "Display Advertising",
      "Shopping Campaigns",
      "Remarketing Strategies",
      "Campaign Optimization"
    ],
    prerequisites: ["Basic digital marketing knowledge"],
    isActive: true
  },
  {
    title: "Growth Hacking for Startups",
    description: "Learn rapid growth strategies, viral marketing, and growth hacking techniques used by successful startups.",
    longDescription: "Discover the growth hacking strategies that helped startups like Airbnb, Dropbox, and Uber achieve explosive growth. Learn how to find creative, low-cost solutions to grow your business rapidly.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop",
    duration: "6 weeks",
    price: 329,
    difficulty: "Advanced",
    rating: 4.9,
    studentsEnrolled: 945,
    instructor: "Alex Thompson",
    category: "Growth Marketing",
    syllabus: [
      "Growth Hacking Fundamentals",
      "Viral Marketing Strategies",
      "Product-Led Growth",
      "Referral Programs",
      "Growth Experiments",
      "Scaling Strategies"
    ],
    prerequisites: ["Marketing experience", "Understanding of startups"],
    isActive: true
  },
  {
    title: "Marketing Analytics & Data Science",
    description: "Learn to measure, analyze, and optimize your marketing campaigns using data-driven insights.",
    longDescription: "Master marketing analytics and make data-driven decisions. Learn Google Analytics, data visualization, attribution modeling, and how to extract actionable insights from your marketing data.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80",
    duration: "9 weeks",
    price: 379,
    difficulty: "Advanced",
    rating: 4.8,
    studentsEnrolled: 789,
    instructor: "Dr. Jennifer Lee",
    category: "Analytics",
    syllabus: [
      "Marketing Analytics Fundamentals",
      "Google Analytics Mastery",
      "Data Visualization",
      "Attribution Modeling",
      "Predictive Analytics",
      "Dashboard Creation"
    ],
    prerequisites: ["Marketing experience", "Basic statistics knowledge"],
    isActive: true
  }
];

type TestimonialData = {
  name: string;
  email: string;
  photo: string;
  role: string;
  company: string;
  rating: number;
  review: string;
  isApproved: boolean;
  isFeatured: boolean;
  courseId?: mongoose.Types.ObjectId; // Added courseId property
};

const sampleTestimonials: TestimonialData[] = [
  {
    name: "John Smith",
    email: "john.smith@example.com",
    photo: "https://i.pravatar.cc/150?img=12",
    role: "Marketing Manager",
    company: "TechCorp Inc",
    rating: 5,
    review: "This course completely transformed my digital marketing skills. The instructor's real-world examples and practical assignments helped me implement strategies that increased our company's online presence by 300%. Highly recommended!",
    isApproved: true,
    isFeatured: true
  },
  {
    name: "Emily Rodriguez",
    email: "emily.r@example.com",
    photo: "https://i.pravatar.cc/150?img=45",
    role: "Freelance Marketer",
    company: "Self-Employed",
    rating: 5,
    review: "The SEO course was exactly what I needed to take my freelance career to the next level. I've tripled my client base and can now charge premium rates thanks to the advanced techniques I learned here.",
    isApproved: true,
    isFeatured: true
  },
  {
    name: "Michael Chang",
    email: "m.chang@example.com",
    photo: "https://i.pravatar.cc/150?img=33",
    role: "Social Media Specialist",
    company: "BrandWave Agency",
    rating: 5,
    review: "Outstanding content! The social media marketing course provided actionable strategies that I implemented immediately. Our engagement rates increased by 250% within the first month. Worth every penny!",
    isApproved: true,
    isFeatured: true
  },
  {
    name: "Sarah Williams",
    email: "sarah.w@example.com",
    photo: "https://i.pravatar.cc/150?img=23",
    role: "Content Creator",
    company: "Digital Dreams Co",
    rating: 4,
    review: "Great course with comprehensive coverage of content marketing. The copywriting modules were particularly helpful. I wish there were more case studies, but overall an excellent learning experience.",
    isApproved: true,
    isFeatured: false
  },
  {
    name: "David Patel",
    email: "david.p@example.com",
    photo: "https://i.pravatar.cc/150?img=51",
    role: "Startup Founder",
    company: "GrowthLabs",
    rating: 5,
    review: "The growth hacking course helped me scale my startup from 0 to 10,000 users in just 3 months. The viral marketing strategies and referral program frameworks are pure gold. Best investment I've made this year!",
    isApproved: true,
    isFeatured: true
  },
  {
    name: "Jennifer Kim",
    email: "jen.kim@example.com",
    photo: "https://i.pravatar.cc/150?img=29",
    role: "E-commerce Manager",
    company: "ShopSmart",
    rating: 5,
    review: "The email marketing course exceeded my expectations. Our email campaigns now generate 45% of our total revenue. The automation workflows have saved us countless hours while increasing conversions.",
    isApproved: true,
    isFeatured: true
  },
  {
    name: "Robert Johnson",
    email: "rob.j@example.com",
    photo: "https://i.pravatar.cc/150?img=15",
    role: "PPC Specialist",
    company: "AdPro Agency",
    rating: 5,
    review: "Fantastic Google Ads course! Reduced our client's cost per acquisition by 60% using the optimization techniques taught here. The instructor's expertise really shines through in every lesson.",
    isApproved: true,
    isFeatured: false
  },
  {
    name: "Amanda Chen",
    email: "amanda.c@example.com",
    photo: "https://i.pravatar.cc/150?img=38",
    role: "Data Analyst",
    company: "Metrics Solutions",
    rating: 5,
    review: "The marketing analytics course bridged the gap between my technical skills and marketing knowledge. Now I can provide actionable insights that directly impact business decisions. Excellent curriculum!",
    isApproved: true,
    isFeatured: true
  },
  {
    name: "Thomas Brown",
    email: "thomas.b@example.com",
    photo: "https://i.pravatar.cc/150?img=60",
    role: "Business Owner",
    company: "Brown's Boutique",
    rating: 4,
    review: "As a small business owner with no marketing background, this course was incredibly helpful. I can now manage my own digital marketing and have seen a 150% increase in online sales. Very practical and easy to follow.",
    isApproved: true,
    isFeatured: false
  },
  {
    name: "Lisa Martinez",
    email: "lisa.m@example.com",
    photo: "https://i.pravatar.cc/150?img=41",
    role: "Brand Strategist",
    company: "Creative Minds",
    rating: 5,
    review: "The content marketing course helped me develop a comprehensive strategy for our clients. The storytelling framework and content distribution tactics are exceptional. My clients are seeing amazing results!",
    isApproved: true,
    isFeatured: true
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    console.log("\n🗑️  Clearing existing data...");
    await Course.deleteMany({});
    await Testimonial.deleteMany({});
    console.log("✅ Existing data cleared");

    // Insert courses
    console.log("\n📚 Inserting sample courses...");
    const insertedCourses = await Course.insertMany(sampleCourses);
    console.log(`✅ Inserted ${insertedCourses.length} courses`);

    // Link some testimonials to courses
    const coursesWithTestimonials = insertedCourses.slice(0, 6);
    sampleTestimonials.forEach((testimonial, index) => {
      if (index < coursesWithTestimonials.length) {
        testimonial.courseId = coursesWithTestimonials[index]._id as unknown as mongoose.Types.ObjectId;
      }
    });

    // Insert testimonials
    console.log("\n💬 Inserting sample testimonials...");
    const insertedTestimonials = await Testimonial.insertMany(sampleTestimonials);
    console.log(`✅ Inserted ${insertedTestimonials.length} testimonials`);

    // Display summary
    console.log("\n" + "=".repeat(50));
    console.log("✨ Database seeding completed successfully! ✨");
    console.log("=".repeat(50));
    console.log(`\n📊 Summary:`);
    console.log(`   - Courses: ${insertedCourses.length}`);
    console.log(`   - Testimonials: ${insertedTestimonials.length}`);
    console.log(`   - Featured Testimonials: ${sampleTestimonials.filter(t => t.isFeatured).length}`);
    console.log("\n🚀 Your application is ready to use!\n");

  } catch (error) {
    console.error("\n❌ Error seeding database:", error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("👋 Disconnected from MongoDB\n");
    process.exit(0);
  }
}

// Run the seed function
seedDatabase();
