"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Users, Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

interface CourseCardProps {
  id: string;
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

export default function CourseCard({
  id,
  title,
  description,
  image,
  duration,
  price,
  difficulty,
  rating = 0,
  studentsEnrolled = 0,
  instructor,
}: CourseCardProps) {
  const [imgSrc, setImgSrc] = useState(image);
  const [imgError, setImgError] = useState(false);

  const difficultyColor = {
    Beginner: "bg-green-100 text-green-800",
    Intermediate: "bg-yellow-100 text-yellow-800",
    Advanced: "bg-red-100 text-red-800",
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow">
        <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600">
          {!imgError ? (
            <Image
              src={imgSrc}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              onError={() => {
                setImgError(true);
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white">
              <div className="text-center p-4">
                <div className="text-4xl mb-2">📚</div>
                <div className="text-sm font-semibold">{title.substring(0, 30)}</div>
              </div>
            </div>
          )}
          <div className="absolute top-4 right-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColor[difficulty]}`}
            >
              {difficulty}
            </span>
          </div>
        </div>

        <CardContent className="flex-1 pt-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {title}
          </h3>
          {instructor && (
            <p className="text-sm text-gray-600 mb-3">by {instructor}</p>
          )}
          <p className="text-sm text-gray-600 mb-4 line-clamp-3">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
            {studentsEnrolled > 0 && (
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{studentsEnrolled} students</span>
              </div>
            )}
            {rating > 0 && (
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>{rating.toFixed(1)}</span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between border-t border-gray-200 bg-gray-50">
          <div className="text-2xl font-bold text-blue-600">
            ${price}
          </div>
          <Link href={`/apply?course=${id}`}>
            <Button>Enroll Now</Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
