import React from "react";
import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Bot, Map, BookOpen } from "lucide-react";

const Page = () => {
  return (
    <div className="flex justify-center items-center min-h-screen gap-8 flex-wrap p-8">
      {/* Card 1 - Virtual Mentor */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="pink"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Bot className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/mentor">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Virtual Mentor
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Get guidance from an AI-powered virtual career mentor anytime.
          </p>
        </div>
      </SpotlightCard>

      {/* Card 2 - AI Generated Roadmap */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="blue"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Map className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/path/roadmap">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              AI Generated Roadmap
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Personalized learning roadmap designed for your career goals.
          </p>
        </div>
      </SpotlightCard>

      {/* Card 3 - AI Powered Course Recommender */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="yellow"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <BookOpen className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/path/course-recommender">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              AI Powered Course Recommender
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Smart suggestions for best-fit courses based on your interests.
          </p>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default Page;
