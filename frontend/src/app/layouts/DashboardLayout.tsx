import { ReactNode } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';

interface DashboardLayoutProps {
  children: ReactNode;
  role: 'admin' | 'teacher' | 'student';
  userName: string;
  userEmail: string;
  pageTitle: string;
  pageSubtitle?: string;
}

export function DashboardLayout({
  children,
  role,
  userName,
  userEmail,
  pageTitle,
  pageSubtitle,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-indigo-900/20">
      <Sidebar role={role} userName={userName} userEmail={userEmail} />
      <div className="ml-64">
        <Navbar title={pageTitle} subtitle={pageSubtitle} />
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
