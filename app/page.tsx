"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, TrendingUp, Users, Award, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseCard from "@/components/CourseCard";
import TestimonialCard from "@/components/TestimonialCard";
import { motion } from "framer-motion";

interface Course {
  _id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  price: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  rating?: number;
  studentsEnrolled?: number;
  instructor?: string;
}

interface Testimonial {
  _id: string;
  name: string;
  photo?: string;
  role: string;
  company: string;
  rating: number;
  review: string;
}

export default function HomePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    // Fetch top courses
    fetch("/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(Array.isArray(data) ? data.slice(0, 3) : []))
      .catch((err) => {
        console.error(err);
        setCourses([]);
      });

    // Fetch featured testimonials
    fetch("/api/testimonials?featured=true")
      .then((res) => res.json())
      .then((data) => setTestimonials(Array.isArray(data) ? data.slice(0, 3) : []))
      .catch((err) => {
        console.error(err);
        setTestimonials([]);
      });
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Grow Your Startup or Career with{" "}
                <span className="text-yellow-300">Marketing Skills</span>
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-8">
                Master digital marketing, SEO, social media, and business growth
                strategies with our expert-led online courses.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/apply">
                  <Button
                    size="lg"
                    className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 text-lg px-8 py-6 h-auto"
                  >
                    Apply Now <ArrowRight className="ml-2" />
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 h-auto"
                  >
                    Explore Courses
                  </Button>
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold">1000+</div>
                  <div className="text-blue-200 text-sm">Students</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">50+</div>
                  <div className="text-blue-200 text-sm">Courses</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">4.8/5</div>
                  <div className="text-blue-200 text-sm">Rating</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 to-pink-500 rounded-3xl blur-3xl opacity-30" />
                <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                  <div className="space-y-4">
                    {[
                      { icon: TrendingUp, text: "Boost Your Business Growth" },
                      { icon: Users, text: "Learn from Industry Experts" },
                      { icon: Award, text: "Get Certified Credentials" },
                      { icon: CheckCircle, text: "Lifetime Access to Content" },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="flex items-center gap-4 bg-white/10 rounded-xl p-4"
                      >
                        <item.icon className="h-6 w-6 text-yellow-300" />
                        <span className="font-medium">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Courses
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start your journey with our most popular marketing courses designed
              to transform your skills.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard
                key={course._id}
                id={course._id}
                title={course.title}
                description={course.description}
                image={course.image}
                duration={course.duration}
                price={course.price}
                difficulty={course.difficulty}
                rating={course.rating}
                studentsEnrolled={course.studentsEnrolled}
                instructor={course.instructor}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/courses">
              <Button size="lg" variant="outline">
                View All Courses <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What Our Students Say
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Join thousands of successful students who transformed their careers
                with MarketLearn.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial._id}
                  name={testimonial.name}
                  photo={testimonial.photo}
                  role={testimonial.role}
                  company={testimonial.company}
                  rating={testimonial.rating}
                  review={testimonial.review}
                />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/testimonials">
                <Button size="lg" variant="outline">
                  Read More Reviews <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join our community of learners and start your marketing journey today.
          </p>
          <Link href="/apply">
            <Button
              size="lg"
              className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 text-lg px-8 py-6 h-auto"
            >
              Apply Now <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
