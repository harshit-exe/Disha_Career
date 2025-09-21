"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Award,
  Target,
  BookOpen,
  Clock,
  Star,
  ArrowUpRight,
  Calendar,
  Briefcase,
  BarChart3,
  Activity,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { getSalaryForecasts, getInDemandSkills, getTrendingJobs } from "@/lib/jobAnalysisService";

// Resume Score Card Component
const ResumeScoreCard = () => {
  const [resumeData, setResumeData] = useState({
    score: 78,
    projects: 4,
    keywords: 15
  });
  const [animatedValues, setAnimatedValues] = useState({
    score: 0,
    projects: 0,
    keywords: 0
  });

  useEffect(() => {
    setIsVisible(true);
    
    // Animate numbers
    const animateNumber = (start, end, setter, duration = 1000) => {
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // Ease out cubic
        setter(Math.floor(start + (end - start) * eased));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    };

    setTimeout(() => {
      animateNumber(0, 78, setAnimatedScore, 1500);
      animateNumber(0, 4, setAnimatedProjects, 800);
      animateNumber(0, 15, setAnimatedKeywords, 1200);
    }, 300);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      whileHover={{ 
        scale: 1.02, 
        boxShadow: "0 20px 40px rgba(146, 106, 228, 0.15)",
        borderColor: "rgba(146, 106, 228, 0.3)"
      }}
      className="bg-[#2a2d3e] rounded-xl p-6 border border-transparent transition-all duration-300 hover:border-[#926AE4]/30 cursor-pointer group"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-medium group-hover:text-[#926AE4] transition-colors">Resume Score</h3>
        <motion.span 
          className="text-gray-400 text-sm"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          today
        </motion.span>
      </div>
      <div className="flex items-end gap-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          <motion.div 
            className="text-4xl font-bold text-white mb-1"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            {String(animatedProjects).padStart(2, '0')}
          </motion.div>
          <div className="text-sm text-gray-400">Projects</div>
        </motion.div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        >
          <motion.div 
            className="text-4xl font-bold text-[#ff6b35] mb-1"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
          >
            {animatedKeywords}
          </motion.div>
          <div className="text-sm text-gray-400">Keywords</div>
        </motion.div>
      </div>
      <div className="mt-6">
        <motion.div 
          className="text-right text-sm text-gray-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {animatedScore} / 100
        </motion.div>
        <div className="w-full bg-gray-600 rounded-full h-2 overflow-hidden">
          <motion.div 
            className="bg-gradient-to-r from-[#926AE4] to-[#a855f7] h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: isVisible ? '78%' : 0 }}
            transition={{ duration: 1.5, delay: 0.7, ease: "easeOut" }}
          >
            <motion.div
              className="h-full w-full bg-gradient-to-r from-transparent to-white/20"
              animate={{ x: [-100, 200] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// In-Demand Skills Card
const SkillsCard = () => {
  const [animatedValues, setAnimatedValues] = useState({
    react: 0,
    next: 0,
    devops: 0,
    php: 0
  });

  const skills = [
    { name: "React.js", value: 92, color: "text-emerald-500", key: "react" },
    { name: "Next.js", value: 87, color: "text-emerald-500", key: "next" },
    { name: "DevOps", value: 79, color: "text-emerald-500", key: "devops" },
    { name: "PHP", value: 45, color: "text-red-500", key: "php" }
  ];

  useEffect(() => {
    const animateSkills = () => {
      skills.forEach((skill, index) => {
        setTimeout(() => {
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / 1000, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setAnimatedValues(prev => ({
              ...prev,
              [skill.key]: Math.floor(skill.value * eased)
            }));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }, index * 200);
      });
    };

    setTimeout(animateSkills, 500);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(16, 185, 129, 0.15)"
      }}
      className="bg-[#2a2d3e] rounded-xl p-6 border border-transparent hover:border-emerald-500/30 transition-all duration-300 cursor-pointer group"
    >
      <motion.h3 
        className="text-white font-medium mb-4 group-hover:text-emerald-500 transition-colors"
        initial={{ x: -20 }}
        animate={{ x: 0 }}
        transition={{ delay: 0.3 }}
      >
        In-Demand Skills
      </motion.h3>
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <motion.div 
            key={skill.name}
            className="flex justify-between items-center group/item"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            whileHover={{ x: 5, scale: 1.02 }}
          >
            <motion.span 
              className="text-gray-300 group-hover/item:text-white transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              {skill.name}
            </motion.span>
            <motion.span 
              className={`${skill.color} flex items-center gap-1 font-medium`}
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: skill.name === "PHP" ? [0, -5, 5, 0] : [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: index * 0.3 + 2
              }}
            >
              <motion.span
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
              >
                {animatedValues[skill.key]}%
              </motion.span>
              <motion.div
                animate={{ 
                  rotate: skill.name === "PHP" ? 180 : 0,
                  y: [0, -2, 0]
                }}
                transition={{ 
                  rotate: { duration: 0.3 },
                  y: { duration: 1, repeat: Infinity, delay: index * 0.2 + 1 }
                }}
              >
                <TrendingUp className="h-3 w-3" />
              </motion.div>
            </motion.span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Job Market Trends Card
const JobMarketCard = () => {
  const [animatedPercentages, setAnimatedPercentages] = useState({
    web: 0,
    data: 0,
    app: 0,
    cyber: 0
  });

  const trends = [
    { name: "Web Development", value: 15, color: "bg-red-500", key: "web", textColor: "text-red-400" },
    { name: "Data Science", value: 9, color: "bg-blue-500", key: "data", textColor: "text-blue-400" },
    { name: "App Development", value: 7, color: "bg-green-500", key: "app", textColor: "text-green-400" },
    { name: "Cybersecurity", value: 23, color: "bg-purple-500", key: "cyber", textColor: "text-purple-400" }
  ];

  useEffect(() => {
    trends.forEach((trend, index) => {
      setTimeout(() => {
        const startTime = Date.now();
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / 1200, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setAnimatedPercentages(prev => ({
            ...prev,
            [trend.key]: Math.floor(trend.value * eased)
          }));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }, index * 300 + 800);
    });
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(168, 85, 247, 0.15)"
      }}
      className="bg-[#2a2d3e] rounded-xl p-6 border border-transparent hover:border-purple-500/30 transition-all duration-300 cursor-pointer group"
    >
      <div className="flex justify-between items-center mb-4">
        <motion.h3 
          className="text-white font-medium group-hover:text-purple-400 transition-colors"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
        >
          Job Market Trends
        </motion.h3>
        <motion.span 
          className="text-gray-400 text-sm"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Last 30 Days
        </motion.span>
      </div>
      <div className="space-y-3">
        {trends.map((trend, index) => (
          <motion.div 
            key={trend.name}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="group/trend"
            whileHover={{ x: 10, scale: 1.02 }}
          >
            <div className="flex justify-between items-center mb-1">
              <motion.span 
                className="text-gray-300 text-sm group-hover/trend:text-white transition-colors"
                whileHover={{ scale: 1.05, x: 5 }}
              >
                {trend.name}
              </motion.span>
              <motion.span 
                className={`text-sm font-medium ${trend.textColor}`}
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: index * 0.4 + 2 
                }}
              >
                {animatedPercentages[trend.key]}%
              </motion.span>
            </div>
            <div className="w-full bg-gray-600 rounded-full h-2 overflow-hidden">
              <motion.div 
                className={`${trend.color} h-2 rounded-full relative`}
                initial={{ width: 0 }}
                animate={{ width: `${trend.value}%` }}
                transition={{ 
                  duration: 1.2, 
                  delay: index * 0.3 + 0.8,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  boxShadow: `0 0 20px ${trend.color.includes('red') ? '#ef4444' : trend.color.includes('blue') ? '#3b82f6' : trend.color.includes('green') ? '#10b981' : '#a855f7'}`,
                  scale: 1.05
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: [-100, 100] }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "linear",
                    delay: index * 0.5 + 3
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Leaderboard Component
const LeaderboardCard = () => (
  <div className="bg-[#2a2d3e] rounded-xl p-6">
    <h3 className="text-white font-medium mb-6">Leaderboard</h3>
    <div className="space-y-4">
      {[
        { name: "Student Name", change: "+4%", score: "92%", trend: "up" },
        { name: "Student Name", change: "+3%", score: "87%", trend: "up" },
        { name: "Student Name", change: "+2%", score: "82%", trend: "up" },
        { name: "Student Name", change: "-1%", score: "95%", trend: "down" },
        { name: "Student Name", change: "-2%", score: "92%", trend: "down" },
        { name: "Student Name", change: "+4%", score: "84%", trend: "up" },
      ].map((student, index) => (
        <div key={index} className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
            <span className="text-white text-sm">{student.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs ${
              student.trend === 'up' ? 'text-emerald-500' : 'text-red-500'
            }`}>
              {student.change}
            </span>
            <span className="text-white text-sm">{student.score}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="text-center mt-4">
      <button className="text-[#926AE4] text-sm hover:underline">View All Students</button>
    </div>
  </div>
);

// Career Activities Chart
const CareerActivitiesCard = () => {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const [animatedCounts, setAnimatedCounts] = useState({
    skillsProgress: 0,
    skillsCompleted: 0,
    certifications: 0
  });

  const activities = [
    { name: "Skills in Progress", count: 5, color: "bg-emerald-500", key: "skillsProgress" },
    { name: "Skills Completed", count: 12, color: "bg-blue-500", key: "skillsCompleted" },
    { name: "Certifications Ongoing", count: 2, color: "bg-yellow-500", key: "certifications" }
  ];

  useEffect(() => {
    // Animate percentage
    setTimeout(() => {
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / 2000, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setAnimatedPercentage(Math.floor(88 * eased));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, 800);

    // Animate counts
    activities.forEach((activity, index) => {
      setTimeout(() => {
        const startTime = Date.now();
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / 1000, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setAnimatedCounts(prev => ({
            ...prev,
            [activity.key]: Math.floor(activity.count * eased)
          }));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }, index * 300 + 1200);
    });
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 25px 50px rgba(59, 130, 246, 0.15)",
        rotateY: 5
      }}
      className="bg-[#2a2d3e] rounded-xl p-6 border border-transparent hover:border-blue-500/30 transition-all duration-500 cursor-pointer group perspective-1000"
      style={{ transformStyle: "preserve-3d" }}
    >
      <motion.h3 
        className="text-white font-medium mb-4 group-hover:text-blue-400 transition-colors"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Career Activities
      </motion.h3>
      <div className="flex items-center justify-center mb-4">
        <motion.div 
          className="relative w-32 h-32"
          whileHover={{ scale: 1.1, rotateZ: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <svg className="w-32 h-32 transform -rotate-90">
            {/* Background circles */}
            <circle cx="64" cy="64" r="56" stroke="#374151" strokeWidth="8" fill="none" />
            <circle cx="64" cy="64" r="48" stroke="#374151" strokeWidth="8" fill="none" />
            <circle cx="64" cy="64" r="40" stroke="#374151" strokeWidth="8" fill="none" />
            
            {/* Animated progress circles */}
            <motion.circle 
              cx="64" cy="64" r="56" 
              stroke="#10b981" 
              strokeWidth="8" 
              fill="none" 
              strokeLinecap="round"
              strokeDasharray="351.86"
              initial={{ strokeDashoffset: 351.86 }}
              animate={{ strokeDashoffset: 87.97 }}
              transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
            />
            <motion.circle 
              cx="64" cy="64" r="48" 
              stroke="#3b82f6" 
              strokeWidth="8" 
              fill="none" 
              strokeLinecap="round"
              strokeDasharray="301.59"
              initial={{ strokeDashoffset: 301.59 }}
              animate={{ strokeDashoffset: 90.48 }}
              transition={{ duration: 2, delay: 1.2, ease: "easeOut" }}
            />
            <motion.circle 
              cx="64" cy="64" r="40" 
              stroke="#f59e0b" 
              strokeWidth="8" 
              fill="none" 
              strokeLinecap="round"
              strokeDasharray="251.33"
              initial={{ strokeDashoffset: 251.33 }}
              animate={{ strokeDashoffset: 75.40 }}
              transition={{ duration: 2, delay: 1.6, ease: "easeOut" }}
            />
          </svg>
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1, type: "spring", stiffness: 200 }}
          >
            <motion.span 
              className="text-2xl font-bold text-white"
              animate={{ 
                scale: [1, 1.1, 1],
                color: ["#ffffff", "#3b82f6", "#ffffff"]
              }}
              transition={{ duration: 3, repeat: Infinity, delay: 3 }}
            >
              {animatedPercentage}%
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
      <div className="space-y-2 text-sm">
        {activities.map((activity, index) => (
          <motion.div 
            key={activity.name}
            className="flex items-center justify-between group/activity"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.2 }}
            whileHover={{ x: 10, scale: 1.05 }}
          >
            <div className="flex items-center gap-2">
              <motion.div 
                className={`w-3 h-3 ${activity.color} rounded-full`}
                animate={{ 
                  scale: [1, 1.3, 1],
                  boxShadow: [
                    "0 0 0 rgba(0,0,0,0)",
                    `0 0 15px ${activity.color.includes('emerald') ? '#10b981' : activity.color.includes('blue') ? '#3b82f6' : '#f59e0b'}`,
                    "0 0 0 rgba(0,0,0,0)"
                  ]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: index * 0.5 + 2 
                }}
              />
              <motion.span 
                className="text-gray-300 group-hover/activity:text-white transition-colors"
                whileHover={{ x: 5 }}
              >
                {activity.name}
              </motion.span>
            </div>
            <motion.span 
              className="text-white font-medium"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: index * 0.3 + 2.5 
              }}
            >
              {String(animatedCounts[activity.key]).padStart(2, '0')}
            </motion.span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Salary Graph Component
const SalaryGraphCard = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: "0 25px 50px rgba(255, 107, 53, 0.2)",
        rotateX: 5
      }}
      className="bg-[#2a2d3e] rounded-xl p-6 border border-transparent hover:border-orange-500/30 transition-all duration-500 cursor-pointer group"
      style={{ transformStyle: "preserve-3d" }}
    >
      <motion.h3 
        className="text-white font-medium mb-4 group-hover:text-orange-400 transition-colors"
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Salary Graph
      </motion.h3>
      <motion.div 
        className="relative h-40"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <svg className="w-full h-full" viewBox="0 0 300 160">
          <defs>
            <linearGradient id="salaryGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ff6b35" stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/> 
              </feMerge>
            </filter>
          </defs>
          
          {/* Animated area fill */}
          <motion.path
            d="M 20 140 Q 60 120, 100 100 T 180 80 Q 220 70, 260 60 Q 280 55, 300 50 L 300 160 L 20 160 Z"
            fill="url(#salaryGradient)"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: isVisible ? 0.4 : 0, scaleY: 1 }}
            transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
            style={{ transformOrigin: "bottom" }}
          />
          
          {/* Animated line path */}
          <motion.path
            d="M 20 140 Q 60 120, 100 100 T 180 80 Q 220 70, 260 60 Q 280 55, 300 50"
            stroke="#ff6b35"
            strokeWidth="3"
            fill="none"
            filter="url(#glow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isVisible ? 1 : 0 }}
            transition={{ duration: 3, delay: 0.8, ease: "easeInOut" }}
            style={{ 
              strokeDasharray: 1000,
              strokeDashoffset: 1000
            }}
          />
          
          {/* Animated data points */}
          {[
            { x: 60, y: 120 },
            { x: 100, y: 100 },
            { x: 180, y: 80 },
            { x: 220, y: 70 },
            { x: 260, y: 60 }
          ].map((point, index) => (
            <motion.g key={index}>
              <motion.circle 
                cx={point.x} 
                cy={point.y} 
                r="4" 
                fill="#ff6b35"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1 + index * 0.3, type: "spring", stiffness: 500 }}
                whileHover={{ scale: 1.5, r: 6 }}
              />
              <motion.circle 
                cx={point.x} 
                cy={point.y} 
                r="8" 
                fill="#ff6b35"
                opacity="0.3"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.5, 0] }}
                transition={{ 
                  delay: 1.5 + index * 0.3,
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              />
            </motion.g>
          ))}
          
          {/* Animated salary text */}
          <motion.text 
            x="270" y="55" 
            fill="#ff6b35" 
            fontSize="12"
            fontWeight="bold"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5 }}
          >
            $2.5M $196k
          </motion.text>
        </svg>
      </motion.div>
      <motion.div 
        className="flex justify-between text-xs text-gray-400 mt-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, staggerChildren: 0.1 }}
      >
        {['Jan', 'Apr', 'Jul', 'Oct'].map((month, index) => (
          <motion.span 
            key={month}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + index * 0.1 }}
            whileHover={{ scale: 1.2, color: "#ff6b35" }}
          >
            {month}
          </motion.span>
        ))}
      </motion.div>
      <motion.div 
        className="text-right text-white font-medium mt-2 group-hover:text-orange-400 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        Salary
      </motion.div>
    </motion.div>
  );
};

// Calendar Component
const CalendarWidget = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  const days = [];
  
  // Empty cells for days before month starts
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="w-8 h-8"></div>);
  }
  
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = day === 17; // Example: 17th is selected
    days.push(
      <div
        key={day}
        className={`w-8 h-8 flex items-center justify-center text-sm rounded-full cursor-pointer ${
          isToday ? 'bg-[#926AE4] text-white' : 'text-gray-300 hover:bg-gray-600'
        }`}
      >
        {day}
      </div>
    );
  }
  
  return (
    <div className="bg-[#2a2d3e] rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-medium">May 2025</h3>
        <div className="flex gap-2">
          <button className="p-1 hover:bg-gray-600 rounded">
            <ChevronLeft className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-1 hover:bg-gray-600 rounded">
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <div key={day} className="text-xs text-gray-400 text-center p-1">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>
    </div>
  );
};

// Today's Career Schedule
const TodaysSchedule = () => (
  <div className="bg-[#2a2d3e] rounded-xl p-6">
    <h3 className="text-white font-medium mb-4">Today's Career Schedule</h3>
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white text-sm font-medium">Mock Interview</div>
            <div className="text-gray-400 text-xs">11:00 - 12:00</div>
          </div>
        </div>
        <button className="bg-[#926AE4] text-white px-4 py-1 rounded-full text-sm">Start</button>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white text-sm font-medium">Resume Workshop</div>
            <div className="text-gray-400 text-xs">1:00 - 2:00</div>
          </div>
        </div>
        <button className="bg-[#926AE4] text-white px-4 py-1 rounded-full text-sm">Start</button>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white text-sm font-medium">AI Tool Demo</div>
            <div className="text-gray-400 text-xs">3:00 - 5:00</div>
          </div>
        </div>
        <button className="bg-[#926AE4] text-white px-4 py-1 rounded-full text-sm">Start</button>
      </div>
    </div>
  </div>
);

// Activity Feed
const ActivityFeed = () => (
  <div className="bg-[#2a2d3e] rounded-xl p-6">
    <h3 className="text-white font-medium mb-4">Activity Feed</h3>
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#926AE4] rounded-full flex items-center justify-center">
          <span className="text-white text-sm">VR</span>
        </div>
        <div className="flex-1">
          <div className="text-white text-sm">VR Classroom</div>
          <div className="text-gray-400 text-xs">Start in • 04 Days 13h 34m</div>
        </div>
        <button className="bg-[#926AE4] text-white px-3 py-1 rounded text-sm">Start</button>
      </div>
      <div className="text-gray-400 text-xs ml-13">
        + Learn skills in a 3D immersive classroom
      </div>
      <div className="text-gray-400 text-xs ml-13">
        + Practice coding, design & AI in virtual labs
      </div>
      <div className="text-gray-400 text-xs ml-13">
        + Interact with mentors & peers in real-time
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);


  return (
    <motion.div 
      className="min-h-screen bg-[#1e2139] p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Welcome Section with OBJECTS.png */}
      <motion.div 
        className="mb-6"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.div 
          className="bg-gradient-to-r from-[#926AE4] to-[#a855f7] rounded-2xl p-6 relative overflow-hidden"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 25px 50px rgba(146, 106, 228, 0.3)"
          }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {/* Animated background particles */}
          <motion.div
            className="absolute inset-0 opacity-20"
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "30px 30px"
            }}
          />
          
          <div className="flex justify-between items-center relative z-10">
            <motion.div 
              className="text-white"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <motion.h1 
                className="text-2xl font-bold mb-1"
                animate={{ 
                  scale: [1, 1.02, 1],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                Welcome {user?.name || 'Saniya Khan'}!
              </motion.h1>
              <motion.p 
                className="text-white/80 text-sm mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Welcome back, Saniya Khan! Your career insights have been updated.
              </motion.p>
              <motion.button 
                className="bg-black/20 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-black/30 transition-all duration-300"
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "rgba(0,0,0,0.4)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                View Analytics
              </motion.button>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ x: 50, opacity: 0, rotate: -10 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
              whileHover={{ 
                scale: 1.1, 
                rotate: 5,
                transition: { type: "spring", stiffness: 400 }
              }}
            >
              <motion.img 
                src="/OBJECTS.png" 
                alt="Career Objects" 
                className="w-48 h-32 object-contain"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              />
              {/* Floating elements */}
              <motion.div
                className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full opacity-70"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.5
                }}
              />
              <motion.div
                className="absolute -bottom-1 -left-3 w-3 h-3 bg-blue-400 rounded-full opacity-60"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: 1
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Dashboard Grid */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        {/* Left Column - Stats and Charts */}
        <motion.div 
          className="lg:col-span-3 space-y-6"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {/* Top Row - Resume Score, Skills, Job Market */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                  delayChildren: 0.3
                }
              }
            }}
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}>
              <ResumeScoreCard />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}>
              <SkillsCard />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}>
              <JobMarketCard />
            </motion.div>
          </motion.div>

          {/* Bottom Row - Leaderboard, Career Activities, Salary Graph */}
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                  delayChildren: 0.8
                }
              }
            }}
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}>
              <LeaderboardCard />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}>
              <CareerActivitiesCard />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}>
              <SalaryGraphCard />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Column - Calendar and Schedule */}
        <motion.div 
          className="space-y-6"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, type: "spring", stiffness: 200 }}
          >
            <CalendarWidget />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, type: "spring", stiffness: 200 }}
          >
            <TodaysSchedule />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, type: "spring", stiffness: 200 }}
          >
            <ActivityFeed />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
