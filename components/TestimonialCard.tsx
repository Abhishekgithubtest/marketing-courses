"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  name: string;
  photo?: string;
  role?: string;
  company?: string;
  rating: number;
  review: string;
}

export default function TestimonialCard({
  name,
  photo = "/images/avatar-placeholder.jpg",
  role,
  company,
  rating,
  review,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="h-full hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative h-16 w-16 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src={photo}
                alt={name}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">{name}</h4>
              {(role || company) && (
                <p className="text-sm text-gray-600">
                  {role}
                  {role && company && " at "}
                  {company}
                </p>
              )}
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className={`h-4 w-4 ${
                      index < rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <Quote className="absolute -top-2 -left-2 h-8 w-8 text-blue-100" />
            <p className="text-gray-700 relative z-10 italic">{review}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
