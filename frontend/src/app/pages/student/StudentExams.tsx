import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Button } from '../../components/ui/button';
import { FileText, Clock, Calendar, Play, CheckCircle2 } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Link } from 'react-router';
import { useEffect, useState } from 'react';


export function StudentExams() {
  const [exams, setExams] = useState([]);

useEffect(() => {
  fetchExams();
}, []);

const fetchExams = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/exam/student/exams", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    setExams(data);
  } catch (err) {
    console.error(err);
  }
};

const pendingExams = exams.filter(e => e.score === null);
const completedExams = exams.filter(e => e.score !== null);

  return (
    <DashboardLayout
      role="student"
      userName="John Smith"
      userEmail="john.smith@student.com"
      pageTitle="Exams"
      pageSubtitle="View and take your scheduled exams"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Pending Exams</p>
<h3 className="text-3xl font-bold">{pendingExams.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Completed Exams</p>
              <h3 className="text-3xl font-bold">{completedExams.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Average Score</p>
              <h3 className="text-3xl font-bold">85%</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Pending Exams */}
<div className="mb-8">
  <h3 className="text-lg font-semibold mb-4">Pending Exams</h3>
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {pendingExams.map((exam) => (
      <GlassCard key={exam.id} className="p-6" gradient>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-1">{exam.title}</h4>
              <p className="text-sm text-muted-foreground">{exam.course}</p>
              <p className="text-xs text-muted-foreground mt-1">Instructor: {exam.instructor}</p>
            </div>
          </div>
          <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
            Pending
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 p-4 rounded-xl bg-white/50 dark:bg-gray-800/50">
          <div className="text-sm">
            <p className="text-xs text-muted-foreground">Duration</p>
            <p className="font-medium">{exam.duration}</p>
          </div>
          <div className="text-sm">
            <p className="text-xs text-muted-foreground">Questions</p>
            <p className="font-medium">{exam.total_questions}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p className="text-sm text-muted-foreground">Total Marks</p>
            <p className="font-bold text-lg">{exam.totalMarks || exam.total_questions}</p>
          </div>
          <Link to={`/student/exams/${exam.id}`}>
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
              <Play className="w-4 h-4 mr-2" />
              Start Exam
            </Button>
          </Link>
        </div>
      </GlassCard>
    ))}
  </div>
</div>



      {/* Completed Exams */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Completed Exams</h3>
        <div className="space-y-4">
          {completedExams.map((exam) => (
            <GlassCard key={exam.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{exam.title}</h4>
                    <p className="text-sm text-muted-foreground">{exam.course} • {exam.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Your Score</p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {exam.score}/{exam.totalMarks}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {((exam.score / exam.totalMarks) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <Button variant="outline">View Details</Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
