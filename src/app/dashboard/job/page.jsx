import React from "react";
import Link from "next/link";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { TrendingUp, Briefcase, Calendar } from "lucide-react";

const Page = () => {
  return (
    <div className="flex justify-center items-center min-h-screen gap-8 flex-wrap p-8">
      {/* Card 1 - Trend and Salary */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="pink"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <TrendingUp className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/trend">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Trend and Salary
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Explore latest industry trends and salary insights.
          </p>
        </div>
      </SpotlightCard>

      {/* Card 2 - Job Opening */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="blue"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Briefcase className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/job-openings">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Job Opening
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Find job opportunities matching your skills and goals.
          </p>
        </div>
      </SpotlightCard>

      {/* Card 3 - Events and Updates */}
      <SpotlightCard 
        className="h-[400px] w-[300px] flex items-center justify-center" 
        darkTheme={true}
        variant="yellow"
      >
        <div className="text-white text-center px-4 z-10 relative">
          <div className="flex justify-center mb-4">
            <Calendar className="w-12 h-12 text-[#B482FF]" />
          </div>
          <Link href="/dashboard/events">
            <h2 className="text-2xl font-bold mb-2 cursor-pointer hover:text-gray-300 transition duration-200">
              Events and Updates
            </h2>
          </Link>
          <p className="text-sm opacity-80">
            Stay updated with job fairs, webinars & career events.
          </p>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default Page;
