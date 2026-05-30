import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Award, TrendingUp, Users } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from '../../components/ui/badge';

const examResults = [
  { exam: 'Midterm 1', avgScore: 85, highest: 98, lowest: 62, students: 45 },
  { exam: 'Quiz 3', avgScore: 78, highest: 95, lowest: 55, students: 45 },
  { exam: 'Final Project', avgScore: 88, highest: 100, lowest: 70, students: 42 },
];

const scoreDistribution = [
  { range: '90-100', count: 15 },
  { range: '80-89', count: 18 },
  { range: '70-79', count: 10 },
  { range: '60-69', count: 5 },
  { range: '0-59', count: 2 },
];

const topStudents = [
  { name: 'Emma Wilson', avgScore: 95.5, exams: 8, rank: 1 },
  { name: 'John Smith', avgScore: 92.3, exams: 8, rank: 2 },
  { name: 'Michael Brown', avgScore: 90.8, exams: 7, rank: 3 },
  { name: 'Sophia Davis', avgScore: 89.2, exams: 8, rank: 4 },
  { name: 'Oliver Johnson', avgScore: 87.5, exams: 8, rank: 5 },
];

export function TeacherResults() {
  return (
    <DashboardLayout
      role="teacher"
      userName="Dr. Sarah Johnson"
      userEmail="sarah.johnson@unilearn.com"
      pageTitle="Results & Analytics"
      pageSubtitle="View student performance and exam results"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Class Average</p>
              <h3 className="text-3xl font-bold">84.5%</h3>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +5% from last exam
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Pass Rate</p>
              <h3 className="text-3xl font-bold">96%</h3>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1">43 out of 45 students</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Highest Score</p>
              <h3 className="text-3xl font-bold">100%</h3>
              <p className="text-sm text-muted-foreground mt-1">Emma Wilson</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Score Distribution */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Score Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scoreDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="range" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Bar dataKey="count" fill="url(#distributionGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="distributionGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#667eea" />
                  <stop offset="100%" stopColor="#764ba2" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Top Performers */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Top Performing Students</h3>
          <div className="space-y-3">
            {topStudents.map((student) => (
              <div key={student.rank} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                    {student.rank}
                  </div>
                  <div>
                    <p className="font-semibold">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.exams} exams taken</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-green-600 dark:text-green-400">{student.avgScore}%</p>
                  <p className="text-xs text-muted-foreground">Average</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Exam Results Table */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Exam Results</h3>
        <div className="space-y-4">
          {examResults.map((exam, index) => (
            <div key={index} className="p-5 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-lg">{exam.exam}</h4>
                  <p className="text-sm text-muted-foreground">{exam.students} students participated</p>
                </div>
                <Badge className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
                  Graded
                </Badge>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
                  <p className="text-sm text-muted-foreground mb-1">Average</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">{exam.avgScore}%</p>
                </div>
                
                <div className="text-center p-3 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20">
                  <p className="text-sm text-muted-foreground mb-1">Highest</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{exam.highest}%</p>
                </div>
                
                <div className="text-center p-3 rounded-lg bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
                  <p className="text-sm text-muted-foreground mb-1">Lowest</p>
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{exam.lowest}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
