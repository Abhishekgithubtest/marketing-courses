"use client";

import { useEffect, useState } from "react";
import TestimonialCard from "@/components/TestimonialCard";

interface Testimonial {
  _id: string;
  name: string;
  photo?: string;
  role: string;
  company: string;
  rating: number;
  review: string;
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    fetch("/api/testimonials")
      .then((res) => res.json())
      .then((data) => setTestimonials(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setTestimonials([]);
      });
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Student Testimonials
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our successful students who transformed their careers with MarketLearn
          </p>
        </div>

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
      </div>
    </div>
  );
}
