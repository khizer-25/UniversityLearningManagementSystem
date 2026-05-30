import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { Trophy } from 'lucide-react'; 
import { 
  LayoutDashboard, 
  GraduationCap, 
  BookOpen,
  BarChart3,
  FileEdit,
  ClipboardList,
  Video,
  Award,
  FileText,
  LogOut,
  Sparkles
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from './ui/button';
import { Moon, Sun } from 'lucide-react';

interface SidebarProps {
  role: 'admin' | 'teacher' | 'student';
  userName: string;
  userEmail: string;
}

const adminLinks = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/teachers', icon: GraduationCap, label: 'Teachers' },
  { path: '/admin/students', icon: BookOpen, label: 'Students' },
  { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
];

const teacherLinks = [
  { path: '/teacher', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/teacher/create-exam', icon: FileEdit, label: 'Create Exam' },
  { path: '/teacher/assignments', icon: ClipboardList, label: 'Assignments' },
  { path: '/teacher/lectures', icon: Video, label: 'Lectures' },
  { path: '/teacher/results', icon: Award, label: 'Results' },
  { path: '/teacher/create-hackathon', icon: Trophy, label: 'Create Hackathon' },
];

const studentLinks = [
  { path: '/student', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/student/exams', icon: FileText, label: 'Exams' },
  { path: '/student/assignments', icon: ClipboardList, label: 'Assignments' },
  { path: '/student/lectures', icon: Video, label: 'Lectures' },
  { path: '/student/results', icon: Award, label: 'Results' },
  { path: "/student/resume-analyzer", icon: Sparkles, label: 'Resume Analyzer' },
   { path: "/student/hackathons", icon: Trophy, label: 'Hackathons' },
];

export function Sidebar({ role, userName, userEmail }: SidebarProps) {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  
  const links = role === 'admin' ? adminLinks : role === 'teacher' ? teacherLinks : studentLinks;

  return (
    <div className="fixed left-0 top-0 h-screen w-64 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-r border-white/20 dark:border-gray-700/20 p-6 flex flex-col">
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              UniLearn
            </h2>
            <p className="text-xs text-muted-foreground capitalize">{role} Portal</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = link.icon;
          
          return (
            <Link key={link.path} to={link.path}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{link.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div className="mb-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-full justify-start gap-3"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </Button>
      </div>

      {/* User Profile */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{userName}</p>
            <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
          onClick={() => window.location.href = '/login'}
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
