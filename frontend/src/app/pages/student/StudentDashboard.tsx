import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { FileText, ClipboardList, Video, Award, Calendar, BookOpen, Clock, TrendingUp } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Link } from 'react-router';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';

const statsData = [
  { icon: BookOpen, label: 'Enrolled Courses', value: '6', color: 'from-blue-500 to-cyan-500' },
  { icon: Award, label: 'Projects', value: '3.8', color: 'from-purple-500 to-pink-500' },
  { icon: FileText, label: 'Pending Exams', value: '3', color: 'from-orange-500 to-red-500' },
  { icon: ClipboardList, label: 'Assignments Due', value: '5', color: 'from-green-500 to-emerald-500' },
];

const upcomingExams = [
  { title: 'Computer Science Midterm', course: 'CS 101', date: '2026-04-12', time: '10:00 AM', duration: '90 mins' },
  { title: 'Advanced Programming Quiz', course: 'Advanced Programming', date: '2026-04-15', time: '2:00 PM', duration: '60 mins' },
  { title: 'Data Structures Final', course: 'Data Structures', date: '2026-04-20', time: '9:00 AM', duration: '120 mins' },
];

const pendingAssignments = [
  { title: 'Assignment 3: Algorithms', course: 'CS 101', dueDate: '2026-04-10', status: 'pending' },
  { title: 'Project Report', course: 'Advanced Programming', dueDate: '2026-04-12', status: 'pending' },
  { title: 'Lab Exercise 5', course: 'Data Structures', dueDate: '2026-04-14', status: 'in-progress' },
];

const recentLectures = [
  { title: 'Introduction to Sorting', course: 'CS 101', duration: '45 mins', instructor: 'Dr. Sarah Johnson' },
  { title: 'Object-Oriented Programming', course: 'Advanced Programming', duration: '52 mins', instructor: 'Prof. Michael Chen' },
  { title: 'Binary Trees', course: 'Data Structures', duration: '38 mins', instructor: 'Dr. Emily Davis' },
];

const courseProgress = [
  { name: 'Computer Science 101', progress: 75, grade: 'A-' },
  { name: 'Advanced Programming', progress: 68, grade: 'B+' },
  { name: 'Data Structures', progress: 82, grade: 'A' },
];

export function StudentDashboard() {
  return (
    <DashboardLayout
      role="student"
      userName="John Smith"
      userEmail="john.smith@student.com"
      pageTitle="Dashboard"
      pageSubtitle="Welcome back! Here's your learning overview."
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat, index) => (
          <GlassCard key={index} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <h3 className="text-3xl font-bold">{stat.value}</h3>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Upcoming Exams */}
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold">Upcoming Exams</h3>
            </div>
            <Link to="/student/exams">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          
          <div className="space-y-4">
            {upcomingExams.map((exam, index) => (
              <div key={index} className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800/50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">{exam.title}</h4>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        {exam.course}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {exam.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {exam.time} ({exam.duration})
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                    Upcoming
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard className="p-6" gradient>
          <h3 className="text-lg font-semibold mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/student/exams">
              <Button className="w-full justify-start gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white h-12">
                <FileText className="w-5 h-5" />
                Take Exam
              </Button>
            </Link>
            
            <Link to="/student/assignments">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <ClipboardList className="w-5 h-5" />
                Submit Assignment
              </Button>
            </Link>
            
            <Link to="/student/lectures">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <Video className="w-5 h-5" />
                Watch Lectures
              </Button>
            </Link>
            
            <Link to="/student/results">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <Award className="w-5 h-5" />
                View Results
              </Button>
            </Link>
          </div>
        </GlassCard>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Progress */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Course Progress</h3>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>On Track</span>
            </div>
          </div>
          <div className="space-y-6">
            {courseProgress.map((course, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <p className="text-sm text-muted-foreground">Current Grade: {course.grade}</p>
                  </div>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Pending Assignments & Recent Lectures */}
        <div className="space-y-6">
          {/* Pending Assignments */}
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Pending Assignments</h3>
            <div className="space-y-3">
              {pendingAssignments.slice(0, 2).map((assignment, index) => (
                <div key={index} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <p className="font-medium text-sm">{assignment.title}</p>
                  <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                    <span>{assignment.course}</span>
                    <span className="text-red-600 dark:text-red-400">Due {assignment.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/student/assignments">
              <Button variant="ghost" size="sm" className="w-full mt-4">View All Assignments</Button>
            </Link>
          </GlassCard>

          {/* Recent Lectures */}
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Lectures</h3>
            <div className="space-y-3">
              {recentLectures.slice(0, 2).map((lecture, index) => (
                <div key={index} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <p className="font-medium text-sm">{lecture.title}</p>
                  <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                    <span>{lecture.instructor}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lecture.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/student/lectures">
              <Button variant="ghost" size="sm" className="w-full mt-4">View All Lectures</Button>
            </Link>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
