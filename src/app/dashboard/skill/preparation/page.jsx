import React from "react";
import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Mic, FileText } from "lucide-react";

const Page = () => {
  return (
    <div className="flex justify-center items-center min-h-screen gap-8 flex-wrap p-8">
      {/* Card 1 - Mock Interview */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="pink"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Mic className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/skill/preparation/interview">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Mock Interview 
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Give Mock Interview To Ace In Your Path
          </p>
        </div>
      </SpotlightCard>

      {/* Card 2 - Mocktest */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="blue"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <FileText className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/skill/preparation/mocktest">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Mocktest 
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Practice mock test in one click
          </p>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default Page;
