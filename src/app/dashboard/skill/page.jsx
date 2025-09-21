import React from "react";
import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { FileText, BookOpen, Briefcase } from "lucide-react";

const Page = () => {
  return (
    <div className="flex justify-center items-center min-h-screen gap-8 flex-wrap p-8">
      {/* Card 1 - Resume Builder */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="pink"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <FileText className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/skill/resume">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Resume Builder
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Build a professional resume that stands out in seconds.
          </p>
        </div>
      </SpotlightCard>

      {/* Card 2 - Preparation */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="blue"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <BookOpen className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/skill/preparation">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Preparation
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Get essential resources for interview and exam prep.
          </p>
        </div>
      </SpotlightCard>

      {/* Card 3 - Job Simulation */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="yellow"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Briefcase className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/skill/jobsimulation">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Job Simulation
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Practice real-world job scenarios with mock simulations.
          </p>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default Page;
