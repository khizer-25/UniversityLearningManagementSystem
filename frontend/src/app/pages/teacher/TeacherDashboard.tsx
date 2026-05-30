import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { FileText, ClipboardList, Video, Users, BookOpen, Award, Calendar } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Link } from 'react-router';
import { Progress } from '../../components/ui/progress';

const statsData = [
  { icon: BookOpen, label: 'Active Courses', value: '5', color: 'from-blue-500 to-cyan-500' },
  { icon: Users, label: 'Total Students', value: '120', color: 'from-purple-500 to-pink-500' },
  { icon: FileText, label: 'Exams Created', value: '12', color: 'from-orange-500 to-red-500' },
  { icon: Award, label: 'Avg Score', value: '85%', color: 'from-green-500 to-emerald-500' },
];

const upcomingClasses = [
  { title: 'Computer Science 101', time: 'Today, 2:00 PM', students: 45, room: 'Lab 301' },
  { title: 'Advanced Programming', time: 'Today, 4:00 PM', students: 32, room: 'Room 205' },
  { title: 'Data Structures', time: 'Tomorrow, 10:00 AM', students: 38, room: 'Lab 302' },
];

const recentSubmissions = [
  { student: 'John Smith', assignment: 'Assignment 3', course: 'CS 101', time: '2 hours ago', status: 'pending' },
  { student: 'Emma Wilson', assignment: 'Project Report', course: 'Advanced Programming', time: '5 hours ago', status: 'pending' },
  { student: 'Michael Brown', assignment: 'Lab Exercise 5', course: 'Data Structures', time: '1 day ago', status: 'graded' },
];

const courseProgress = [
  { name: 'Computer Science 101', progress: 75, students: 45 },
  { name: 'Advanced Programming', progress: 60, students: 32 },
  { name: 'Data Structures', progress: 82, students: 38 },
];

export function TeacherDashboard() {
  return (
    <DashboardLayout
      role="teacher"
      userName="Dr. Sarah Johnson"
      userEmail="sarah.johnson@unilearn.com"
      pageTitle="Dashboard"
      pageSubtitle="Welcome back! Here's your teaching overview."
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
        {/* Upcoming Classes */}
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold">Upcoming Classes</h3>
            </div>
          </div>
          
          <div className="space-y-4">
            {upcomingClasses.map((cls, index) => (
              <div key={index} className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800/50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">{cls.title}</h4>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {cls.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {cls.students} students
                      </span>
                      <span>{cls.room}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">View</Button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard className="p-6" gradient>
          <h3 className="text-lg font-semibold mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/teacher/create-exam">
              <Button className="w-full justify-start gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white h-12">
                <FileText className="w-5 h-5" />
                Create New Exam
              </Button>
            </Link>
            
            <Link to="/teacher/assignments">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <ClipboardList className="w-5 h-5" />
                Upload Assignment
              </Button>
            </Link>
            
            <Link to="/teacher/lectures">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <Video className="w-5 h-5" />
                Upload Lecture
              </Button>
            </Link>
            
            <Button variant="outline" className="w-full justify-start gap-3 h-12">
              <Award className="w-5 h-5" />
              Grade Submissions
            </Button>
          </div>
        </GlassCard>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Progress */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-6">Course Progress</h3>
          <div className="space-y-6">
            {courseProgress.map((course, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <p className="text-sm text-muted-foreground">{course.students} students</p>
                  </div>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent Submissions */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-6">Recent Submissions</h3>
          <div className="space-y-4">
            {recentSubmissions.map((submission, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {submission.student.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{submission.student}</p>
                  <p className="text-sm text-muted-foreground">{submission.assignment} - {submission.course}</p>
                  <p className="text-xs text-muted-foreground mt-1">{submission.time}</p>
                </div>
                <Button 
                  size="sm" 
                  variant={submission.status === 'pending' ? 'default' : 'outline'}
                  className={submission.status === 'pending' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' : ''}
                >
                  {submission.status === 'pending' ? 'Grade' : 'View'}
                </Button>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
