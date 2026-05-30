import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Users, GraduationCap, FileText, TrendingUp, BookOpen, Award } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const statsData = [
  { icon: Users, label: 'Total Students', value: '2,847', change: '+12%', color: 'from-blue-500 to-cyan-500' },
  { icon: GraduationCap, label: 'Total Teachers', value: '156', change: '+5%', color: 'from-purple-500 to-pink-500' },
  { icon: FileText, label: 'Exams Created', value: '342', change: '+18%', color: 'from-orange-500 to-red-500' },
  { icon: TrendingUp, label: 'Active Courses', value: '89', change: '+8%', color: 'from-green-500 to-emerald-500' },
];

const enrollmentData = [
  { month: 'Jan', students: 400 },
  { month: 'Feb', students: 520 },
  { month: 'Mar', students: 680 },
  { month: 'Apr', students: 890 },
  { month: 'May', students: 1200 },
  { month: 'Jun', students: 1450 },
];

const courseData = [
  { name: 'Computer Science', students: 450 },
  { name: 'Mathematics', students: 380 },
  { name: 'Physics', students: 320 },
  { name: 'Chemistry', students: 290 },
  { name: 'Biology', students: 270 },
];

const recentActivities = [
  { user: 'John Smith', action: 'created new exam', course: 'Computer Science 101', time: '2 hours ago' },
  { user: 'Sarah Johnson', action: 'submitted assignment', course: 'Mathematics 201', time: '4 hours ago' },
  { user: 'Mike Davis', action: 'uploaded lecture', course: 'Physics 301', time: '6 hours ago' },
  { user: 'Emily Brown', action: 'graded submissions', course: 'Chemistry 102', time: '8 hours ago' },
];

export function AdminDashboard() {
  return (
    <DashboardLayout
      role="admin"
      userName="Admin User"
      userEmail="admin@unilearn.com"
      pageTitle="Dashboard"
      pageSubtitle="Welcome back! Here's what's happening today."
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat, index) => (
          <GlassCard key={index} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                <p className="text-sm text-green-600 dark:text-green-400 font-medium">{stat.change} from last month</p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Enrollment Growth */}
        <GlassCard className="p-6" gradient>
          <h3 className="text-lg font-semibold mb-4">Student Enrollment Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={enrollmentData}>
              <defs>
                <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Area type="monotone" dataKey="students" stroke="#667eea" fillOpacity={1} fill="url(#colorStudents)" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Course Distribution */}
        <GlassCard className="p-6" gradient>
          <h3 className="text-lg font-semibold mb-4">Students by Course</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={courseData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="name" stroke="#888" angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#888" />
              <Tooltip />
              <Bar dataKey="students" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#764ba2" />
                  <stop offset="100%" stopColor="#667eea" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Recent Activity & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {activity.user.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium">
                    <span className="text-foreground">{activity.user}</span>{' '}
                    <span className="text-muted-foreground">{activity.action}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">{activity.course}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Quick Stats */}
        <GlassCard className="p-6" gradient>
          <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/50 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Active Assignments</p>
                  <p className="font-bold text-xl">124</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/50 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pending Reviews</p>
                  <p className="font-bold text-xl">47</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/50 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg Completion</p>
                  <p className="font-bold text-xl">87%</p>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
