"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Clock,
  Calendar,
  Briefcase,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Award
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getSalaryForecasts, getInDemandSkills, getTrendingJobs } from "@/lib/jobAnalysisService";

// Resume Score Card with API Integration
const ResumeScoreCard = () => {
  const [data, setData] = useState({ score: 78, projects: 4, keywords: 15 });
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[#2a2d3e] rounded-xl p-6 h-full"
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white font-semibold text-base">Resume Score</h3>
        <span className="text-gray-400 text-xs">today</span>
      </div>
      <div className="flex items-end gap-4 mb-4">
        <div>
          <div className="text-3xl font-bold text-white">{String(data.projects).padStart(2, '0')}</div>
          <div className="text-sm text-gray-400">Projects</div>
        </div>
        <div>
            <div className="text-3xl font-bold text-[#FF6B6B]">{data.keywords}</div>
          <div className="text-sm text-gray-400">Keywords</div>
        </div>
      </div>
      <div className="text-right text-xs text-gray-400 mb-2">{data.score} / 100</div>
      <div className="w-full bg-gray-600 rounded-full h-2">
        <motion.div 
          className="bg-gradient-to-r from-[#926AE4] to-[#B482FF] h-2 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${data.score}%` }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </motion.div>
  );
};

// Skills Card with API Integration  
const SkillsCard = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const skillsData = await getInDemandSkills();
        setSkills(skillsData.slice(0, 4));
      } catch (error) {
        console.error('Error fetching skills:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, []);

  if (loading) {
    return (
      <div className="bg-[#2a2d3e] rounded-xl p-4 h-full flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading skills...</div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-[#2a2d3e] rounded-xl p-6 h-full"
    >
      <h3 className="text-white font-semibold mb-4 text-base">In-Demand Skills</h3>
      <div className="space-y-3">
        {skills.map((skill, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-gray-300 text-sm">{skill.name}</span>
              <span className="text-emerald-400 flex items-center gap-1 text-sm font-medium">
                {skill.demandScore}% <TrendingUp className="h-3 w-3 text-emerald-400" />
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// Job Market Card with API Integration
const JobMarketCard = () => {
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const trendsData = await getTrendingJobs();
        const processedTrends = trendsData.slice(0, 4).map((trend, index) => ({
          name: trend.title.length > 15 ? trend.title.substring(0, 15) + '...' : trend.title,
          value: Math.floor((trend.openings / 1000) * 0.1), // Convert to percentage
          color: ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500'][index]
        }));
        setTrends(processedTrends);
      } catch (error) {
        console.error('Error fetching trends:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrends();
  }, []);

  if (loading) {
    return (
      <div className="bg-[#2a2d3e] rounded-xl p-4 h-full flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading trends...</div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="bg-[#2a2d3e] rounded-xl p-4 h-full"
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white font-medium text-sm">Job Market Trends</h3>
        <span className="text-gray-400 text-xs">Live</span>
      </div>
      <div className="space-y-3">
        {trends.map((trend, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-300 text-xs">{trend.name}</span>
              <span className="text-gray-400 text-xs">{trend.value}%</span>
            </div>
            <div className="w-full bg-gray-600 rounded-full h-1">
              <motion.div 
                className={`${trend.color} h-1 rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${trend.value}%` }}
                transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// Leaderboard Card
const LeaderboardCard = () => {
  const students = [
    { name: "Student Name", change: "+4%", score: "92%", trend: "up" },
    { name: "Student Name", change: "+3%", score: "87%", trend: "up" },
    { name: "Student Name", change: "+2%", score: "82%", trend: "up" },
    { name: "Student Name", change: "-1%", score: "95%", trend: "down" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="bg-[#2a2d3e] rounded-xl p-4 h-full"
    >
      <h3 className="text-white font-medium mb-3 text-sm">Leaderboard</h3>
      <div className="space-y-2">
        {students.map((student, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-600 rounded-full text-xs flex items-center justify-center text-white">
                {index + 1}
              </div>
              <span className="text-white text-xs">{student.name}</span>
            </div>
            <div className="flex items-center gap-1">
            <span className={`text-xs ${student.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                {student.change}
              </span>
              <span className="text-white text-xs">{student.score}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// Career Activities Card
const CareerActivitiesCard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.4 }}
      className="bg-[#2a2d3e] rounded-xl p-4 h-full"
    >
      <h3 className="text-white font-medium mb-3 text-sm">Career Activities</h3>
      <div className="flex items-center justify-center mb-3">
        <div className="relative w-20 h-20">
          <svg className="w-20 h-20 transform -rotate-90">
            <circle cx="40" cy="40" r="32" stroke="#374151" strokeWidth="6" fill="none" />
            <motion.circle 
              cx="40" cy="40" r="32" 
              stroke="#34D399"
              strokeWidth="6" 
              fill="none"
              strokeDasharray="201.06"
              initial={{ strokeDashoffset: 201.06 }}
              animate={{ strokeDashoffset: 45 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold text-white">88%</span>
          </div>
        </div>
      </div>
      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
            <span className="text-gray-300">Skills Progress</span>
          </div>
          <span className="text-white">05</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
            <span className="text-gray-300">Completed</span>
          </div>
          <span className="text-white">12</span>
        </div>
      </div>
    </motion.div>
  );
};

// Salary Graph Card with API Integration
const SalaryGraphCard = () => {
  const [salaryData, setSalaryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSalaryData = async () => {
      try {
        const data = await getSalaryForecasts();
        setSalaryData(data.slice(0, 1)); // Take first result for display
      } catch (error) {
        console.error('Error fetching salary data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSalaryData();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.5 }}
      className="bg-[#2a2d3e] rounded-xl p-4 h-full"
    >
      <h3 className="text-white font-medium mb-3 text-sm">Salary Graph</h3>
      <div className="relative h-24">
        <svg className="w-full h-full" viewBox="0 0 200 80">
          <motion.path
            d="M 10 60 Q 40 50, 80 40 T 150 20 Q 170 15, 190 10"
            stroke="#F59E0B"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.8 }}
          />
          <motion.path
            d="M 10 60 Q 40 50, 80 40 T 150 20 Q 170 15, 190 10 L 190 80 L 10 80 Z"
            fill="url(#salaryGradient)"
            opacity="0.2"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            style={{ transformOrigin: "bottom" }}
          />
          <defs>
            <linearGradient id="salaryGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex justify-between text-xs text-gray-400 mt-2">
        <span>Q1</span>
        <span>Q2</span>
        <span>Q3</span>
        <span>Q4</span>
      </div>
      {!loading && salaryData.length > 0 && (
        <div className="text-right text-white text-xs mt-2">
          {salaryData[0].salary}
        </div>
      )}
    </motion.div>
  );
};

// Calendar Widget
const CalendarWidget = () => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  if (!mounted) {
    return (
      <div className="bg-[#2a2d3e] rounded-xl p-6 h-full flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-gray-300 border-t-[#926AE4] rounded-full animate-spin"></div>
      </div>
    );
  }
  
  // Fixed calendar data to avoid hydration issues
  const daysInMonth = 31; // May 2025
  const firstDay = 4; // May 1, 2025 is a Thursday
  
  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="w-6 h-6"></div>);
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(
      <div
        key={day}
        className={`w-6 h-6 flex items-center justify-center text-xs rounded cursor-pointer ${
          day === 17 ? 'bg-[#926AE4] text-white' : 'text-gray-300 hover:bg-gray-600'
        }`}
      >
        {day}
      </div>
    );
  }
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.6 }}
      className="bg-[#2a2d3e] rounded-xl p-4"
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white font-medium text-sm">May 2025</h3>
        <div className="flex gap-1">
          <ChevronLeft className="w-4 h-4 text-gray-400 cursor-pointer" />
          <ChevronRight className="w-4 h-4 text-gray-400 cursor-pointer" />
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
          <div key={day} className="text-xs text-gray-400 text-center">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>
    </motion.div>
  );
};

// Today's Schedule
const TodaysSchedule = () => {
  const schedule = [
    { title: "Mock Interview", time: "11:00-12:00", icon: Clock, color: "bg-red-400" },
    { title: "Resume Workshop", time: "1:00-2:00", icon: BookOpen, color: "bg-amber-400" },
    { title: "AI Tool Demo", time: "3:00-5:00", icon: Users, color: "bg-blue-400" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.7 }}
      className="bg-[#2a2d3e] rounded-xl p-4"
    >
      <h3 className="text-white font-medium mb-3 text-sm">Today's Schedule</h3>
      <div className="space-y-3">
        {schedule.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 ${item.color} rounded-full flex items-center justify-center`}>
                <item.icon className="w-3 h-3 text-white" />
              </div>
              <div>
                <div className="text-white text-xs font-medium">{item.title}</div>
                <div className="text-gray-400 text-xs">{item.time}</div>
              </div>
            </div>
            <button className="bg-[#926AE4] text-white px-2 py-1 rounded text-xs">
              Start
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};


export default function Dashboard() {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <div className="h-screen overflow-hidden bg-[#1e2139] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-300 border-t-[#926AE4] rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#1e2139] flex flex-col">
      {/* Welcome Section with Updated Gradient */}
      <motion.div 
        className="flex-shrink-0 p-4 pb-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-gradient-to-r from-[#926AE4] via-[#8B5CF6] to-[#7C3AED] rounded-2xl p-4 relative overflow-hidden">
          <div className="flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-xl font-bold mb-1">
                Welcome {user?.name || 'Saniya Khan'}!
              </h1>
              <p className="text-white/80 text-sm mb-3">
                Your career insights have been updated.
              </p>
              <button className="bg-[#141629]/40 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-[#141629]/60 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg backdrop-blur-sm">
                View Analytics
              </button>
            </div>
            <div className="relative">
              <img 
                src="/OBJECTS.png" 
                alt="Career Objects" 
                className="w-32 h-20 object-contain"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Dashboard Grid - Takes remaining space */}
      <div className="flex-1 p-4 pt-2">
        <div className="grid grid-cols-10 gap-4 h-full">
          {/* Left Column - Stats and Charts */}
          <div className="col-span-7 flex flex-col gap-4 h-full">
            {/* Top Row - Resume Score, Skills, Job Market */}
            <div className="grid grid-cols-3 gap-4 flex-1">
              <ResumeScoreCard />
              <SkillsCard />
              <JobMarketCard />
            </div>

            {/* Bottom Row - Leaderboard, Career Activities, Salary Graph */}
            <div className="grid grid-cols-3 gap-4 flex-1">
              <LeaderboardCard />
              <CareerActivitiesCard />
              <SalaryGraphCard />
            </div>
          </div>

          {/* Right Column - Calendar and Schedule */}
          <div className="col-span-3 flex flex-col gap-4 h-full">
            <div className="flex-1">
              <CalendarWidget />
            </div>
            <div className="flex-1">
              <TodaysSchedule />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
