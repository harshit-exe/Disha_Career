"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  Menu,
  Search,
  ChevronDown,
  Settings,
  HelpCircle,
  LogOut,
  User,
  Home,
  BookOpen,
  Briefcase,
  BarChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnhancedSidebar } from "@/components/CustomSidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import "./style.css";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import GlobalLoader from "@/components/GlobalLoader";

export default function DashboardLayout({ children }) {
  const { user, logout, isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const sidebarRef = useRef(null); // Ref to store child function reference
  const searchInputRef = useRef(null);

  // Function to call toggleSidebar in child
  const handleToggleSidebar = () => {
    if (sidebarRef.current) {
      sidebarRef.current(); // Calls toggleSidebar from the child
    }
  };

  const fetchNotifications = useCallback(async () => {
    // Simulating API call
    setNotifications([
      {
        id: 1,
        message: "New course available: Advanced React",
        time: "2 hours ago",
        read: false,
      },
      {
        id: 2,
        message: "Your mock interview is scheduled for tomorrow",
        time: "5 hours ago",
        read: false,
      },
      {
        id: 3,
        message: "Congratulations! You've earned a new badge",
        time: "1 day ago",
        read: true,
      },
    ]);
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    // Implement search functionality here
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = async () => {
    const response = await logout();
    if (response?.success) {
      toast.success("Logout successful!");
      router.push("/login");
    } else {
      toast.error(response?.message || "Logout failed");
    }
  };

  return (
    <>
      <GlobalLoader />
      <div className="flex min-h-screen bg-[#1e2139] text-white">
        <EnhancedSidebar
          user={user}
          onExpandChange={setIsSidebarExpanded}
          setToggleFunction={(fn) => (sidebarRef.current = fn)}
        />
      <motion.div
        className="flex-1 flex flex-col"
        initial={false}
        animate={{
          marginLeft: isSidebarExpanded ? "256px" : "64px",
          width: isSidebarExpanded ? "calc(100% - 256px)" : "calc(100% - 64px)",
        }}
        transition={{ duration: 0.2 }}
      >
        <header className="sticky top-0 z-10 flex justify-between items-center px-6 py-4 bg-gradient-to-r from-[#141629] to-[#0f1419] border-b border-[#B482FF]/20">
          {/* Header glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#B482FF]/5 to-transparent opacity-50 pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            {/* Project Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img 
                  src="/Vector.png" 
                  alt="DishaCareer Logo" 
                  className="w-8 h-8 object-contain"
                />
              </div>
              <Link href="/dashboard">
                <motion.h1
                  className="logo cursor-pointer text-2xl font-bold"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-[#926AE4]">Disha</span>Career
                </motion.h1>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 relative z-10">
            <DropdownMenu>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="relative rounded-full hover:bg-[#1a1a1a]"
                      >
                        <Bell className="h-5 w-5 text-[#9ca3af]" />
                        {unreadCount > 0 && (
                          <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-[#ff4e4e] flex items-center justify-center p-0 text-xs">
                            {unreadCount}
                          </Badge>
                        )}
                      </Button>
                    </DropdownMenuTrigger>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>Notifications</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <DropdownMenuContent className="w-80 bg-[#1a1a1a] border border-[#3c3c3c] text-white">
                <DropdownMenuLabel className="flex items-center justify-between">
                  <span>Notifications</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 text-xs hover:bg-[#2a2a2a]"
                    onClick={markAllAsRead}
                  >
                    Mark all as read
                  </Button>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-[#3c3c3c]" />
                {notifications.length === 0 ? (
                  <div className="py-4 text-center text-sm text-[#9ca3af]">
                    No notifications
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <DropdownMenuItem
                      key={notification.id}
                      className="flex flex-col items-start py-3 hover:bg-[#2a2a2a] cursor-pointer"
                    >
                      <div className="flex items-start gap-2 w-full">
                        {!notification.read && (
                          <div className="h-2 w-2 mt-1.5 rounded-full bg-[#6366F1] flex-shrink-0" />
                        )}
                        {notification.read && (
                          <div className="h-2 w-2 mt-1.5 flex-shrink-0" />
                        )}
                        <div className="flex-1">
                          <p className="text-sm">{notification.message}</p>
                          <p className="text-xs text-[#9ca3af] mt-1">
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  ))
                )}
                <DropdownMenuSeparator className="bg-[#3c3c3c]" />
                <DropdownMenuItem className="justify-center hover:bg-[#2a2a2a]">
                  <Link
                    href="/dashboard/notifications"
                    className="text-sm text-[#6366F1]"
                  >
                    View all notifications
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 overflow-hidden bg-[#1e2139]">
          <AnimatePresence mode="wait">
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </motion.div>
    </div>
    </>
  );
}
