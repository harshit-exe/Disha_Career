import React from "react";
import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { FileText, Mail, Lightbulb, Shield } from "lucide-react";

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
          <Link href="/dashboard/skill/resume/resume-builder">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
            Resume Builder
            </h2>
          </Link>
          <p className="text-sm opacity-80">
          Build a professional resume that stands out in seconds.
          </p>
        </div>
      </SpotlightCard>

      {/* Card 2 - Cover Letter */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="blue"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Mail className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/skill/resume/cover-letter">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
            Cover Letter 
            </h2>
          </Link>
          <p className="text-sm opacity-80">
          Make Cover Letter In One Click
          </p>
        </div>
      </SpotlightCard>

      {/* Card 3 - Project Recommender */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="yellow"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Lightbulb className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/skill/resume/project-recommender">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
            Project Recommender
            </h2>
          </Link>
          <p className="text-sm opacity-80">
          Build real-world project
          </p>
        </div>
      </SpotlightCard>
      
      {/* Card 4 - Blockchain */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="green"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Shield className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/blockchain-verify">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
            Blockchain
            </h2>
          </Link>
          <p className="text-sm opacity-80">
          Blockchain based Resume
          </p>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default Page;
