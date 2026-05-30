import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Award, TrendingUp, TrendingDown, FileText } from 'lucide-react';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';

const overallStats = {
  gpa: 3.8,
  totalExams: 8,
  avgScore: 85.5,
  rank: 12,
  totalStudents: 120,
};

const examResults = [
  { exam: 'Midterm 1', course: 'CS 101', date: '2026-03-15', score: 88, totalMarks: 100, percentage: 88 },
  { exam: 'Quiz 3', course: 'Advanced Programming', date: '2026-03-18', score: 42, totalMarks: 50, percentage: 84 },
  { exam: 'Final Project', course: 'Data Structures', date: '2026-03-22', score: 95, totalMarks: 100, percentage: 95 },
  { exam: 'Quiz 2', course: 'CS 101', date: '2026-03-10', score: 45, totalMarks: 50, percentage: 90 },
  { exam: 'Lab Test', course: 'Advanced Programming', date: '2026-03-05', score: 28, totalMarks: 30, percentage: 93 },
];

const performanceTrend = [
  { month: 'Jan', score: 75 },
  { month: 'Feb', score: 82 },
  { month: 'Mar', score: 88 },
  { month: 'Apr', score: 85 },
];

const coursePerformance = [
  { course: 'Computer Science 101', score: 88, grade: 'A-', progress: 75 },
  { course: 'Advanced Programming', score: 84, grade: 'B+', progress: 68 },
  { course: 'Data Structures', score: 91, grade: 'A', progress: 82 },
];

export function StudentResults() {
  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    if (grade.startsWith('B')) return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
    return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
  };

  return (
    <DashboardLayout
      role="student"
      userName="John Smith"
      userEmail="john.smith@student.com"
      pageTitle="Results & Performance"
      pageSubtitle="View your academic performance and grades"
    >
      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+0.2</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">GPA</p>
          <h3 className="text-3xl font-bold">{overallStats.gpa}</h3>
        </GlassCard>

        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Exams Taken</p>
          <h3 className="text-3xl font-bold">{overallStats.totalExams}</h3>
        </GlassCard>

        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">+3%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Avg Score</p>
          <h3 className="text-3xl font-bold">{overallStats.avgScore}%</h3>
        </GlassCard>

        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Class Rank</p>
          <h3 className="text-3xl font-bold">#{overallStats.rank}</h3>
          <p className="text-xs text-muted-foreground mt-1">out of {overallStats.totalStudents}</p>
        </GlassCard>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Performance Trend */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Performance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#667eea" strokeWidth={3} dot={{ r: 6, fill: '#667eea' }} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Course Performance */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Course Performance</h3>
          <div className="space-y-6">
            {coursePerformance.map((course, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <p className="font-medium">{course.course}</p>
                    <p className="text-sm text-muted-foreground">Progress: {course.progress}%</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-bold text-lg">{course.score}%</p>
                    </div>
                    <Badge className={getGradeColor(course.grade)}>
                      {course.grade}
                    </Badge>
                  </div>
                </div>
                <Progress value={course.progress} className="h-2" />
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
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h4 className="font-semibold text-lg">{exam.exam}</h4>
                    <Badge variant="outline">{exam.course}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{exam.date}</p>
                </div>
                
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">Score</p>
                    <p className="text-2xl font-bold">
                      {exam.score}/{exam.totalMarks}
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">Percentage</p>
                    <div className="flex items-center gap-2">
                      <p className={`text-2xl font-bold ${
                        exam.percentage >= 90 ? 'text-green-600 dark:text-green-400' :
                        exam.percentage >= 80 ? 'text-blue-600 dark:text-blue-400' :
                        'text-orange-600 dark:text-orange-400'
                      }`}>
                        {exam.percentage}%
                      </p>
                      {exam.percentage >= 85 ? (
                        <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </DashboardLayout>
  );
}
