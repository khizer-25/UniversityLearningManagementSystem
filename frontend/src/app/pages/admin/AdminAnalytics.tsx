import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { TrendingUp, TrendingDown, Users, BookOpen, Award, Activity } from 'lucide-react';
import { Line, LineChart, Bar, BarChart, Pie, PieChart, Cell, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const enrollmentTrend = [
  { month: 'Jan', students: 2400, teachers: 145 },
  { month: 'Feb', students: 2520, teachers: 148 },
  { month: 'Mar', students: 2680, teachers: 151 },
  { month: 'Apr', students: 2750, teachers: 153 },
  { month: 'May', students: 2820, teachers: 155 },
  { month: 'Jun', students: 2847, teachers: 156 },
];

const coursePerformance = [
  { course: 'CS 101', avgScore: 85 },
  { course: 'MATH 201', avgScore: 78 },
  { course: 'PHY 301', avgScore: 82 },
  { course: 'CHEM 102', avgScore: 75 },
  { course: 'BIO 201', avgScore: 80 },
];

const departmentDistribution = [
  { name: 'Computer Science', value: 450, color: '#667eea' },
  { name: 'Mathematics', value: 380, color: '#764ba2' },
  { name: 'Physics', value: 320, color: '#f093fb' },
  { name: 'Chemistry', value: 290, color: '#4facfe' },
  { name: 'Biology', value: 270, color: '#00f2fe' },
];

export function AdminAnalytics() {
  return (
    <DashboardLayout
      role="admin"
      userName="Admin User"
      userEmail="admin@unilearn.com"
      pageTitle="Analytics & Reports"
      pageSubtitle="Comprehensive insights and performance metrics"
    >
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">12%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Enrollment Growth</p>
          <h3 className="text-2xl font-bold">+347</h3>
        </GlassCard>

        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">8%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Course Completion</p>
          <h3 className="text-2xl font-bold">87%</h3>
        </GlassCard>

        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">5%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Average Score</p>
          <h3 className="text-2xl font-bold">82.5%</h3>
        </GlassCard>

        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
              <TrendingDown className="w-4 h-4" />
              <span className="text-sm font-medium">3%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Dropout Rate</p>
          <h3 className="text-2xl font-bold">4.2%</h3>
        </GlassCard>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Enrollment Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={enrollmentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="students" stroke="#667eea" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="teachers" stroke="#764ba2" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Course Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={coursePerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="course" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Bar dataKey="avgScore" fill="url(#performanceGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="performanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4facfe" />
                  <stop offset="100%" stopColor="#00f2fe" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="p-6 lg:col-span-1">
          <h3 className="text-lg font-semibold mb-4">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Top Performing Students</h3>
          <div className="space-y-4">
            {[
              { name: 'Emma Wilson', gpa: 3.95, department: 'Mathematics', rank: 1 },
              { name: 'John Smith', gpa: 3.89, department: 'Computer Science', rank: 2 },
              { name: 'Michael Brown', gpa: 3.87, department: 'Physics', rank: 3 },
              { name: 'Sophia Davis', gpa: 3.85, department: 'Chemistry', rank: 4 },
              { name: 'Oliver Johnson', gpa: 3.82, department: 'Biology', rank: 5 },
            ].map((student) => (
              <div key={student.rank} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                    {student.rank}
                  </div>
                  <div>
                    <p className="font-semibold">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.department}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-green-600 dark:text-green-400">{student.gpa}</p>
                  <p className="text-xs text-muted-foreground">GPA</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
