import { useParams, useNavigate } from 'react-router';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Button } from '../../components/ui/button';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { Label } from '../../components/ui/label';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { Progress } from '../../components/ui/progress';
import { toast } from 'sonner';
import { useState, useEffect } from 'react';

export function TakeExam() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeRemaining, setTimeRemaining] = useState(0); 
const [exam, setExam] = useState<any>(null);
const [loading, setLoading] = useState(true);
useEffect(() => {
  fetchExam();
}, []);
const fetchExam = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:5000/api/exam/student/exam/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    setExam(data);
    setTimeRemaining(data.duration * 60); // dynamic timer
    setLoading(false);
  } catch (err) {
    console.error(err);
  }
};
 const handleAnswerChange = (questionIndex: number, optionIndex: number) => {
  setAnswers({
    ...answers,
    [questionIndex]: optionIndex,
  });
};

  const handleNext = () => {
    if (currentQuestion < exam.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/exam/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        exam_id: id,
        answers,
      }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    toast.success(`Score: ${data.score}/${data.totalMarks}`);

    setTimeout(() => {
      navigate('/student/exams');
    }, 1500);

  } catch (err) {
    console.error(err);
    toast.error("Submission failed");
  }
};



  // Format time
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  if (loading) return <p>Loading exam...</p>;
if (!exam) return <p>Exam not found</p>;
const progress = ((currentQuestion + 1) / exam.questions.length) * 100;
const answeredCount = Object.keys(answers).length;
const currentQ = exam.questions[currentQuestion];
  return (
    <DashboardLayout
      role="student"
      userName="John Smith"
      userEmail="john.smith@student.com"
      pageTitle={exam.title}
pageSubtitle={exam.course}
    >
      <div className="max-w-5xl mx-auto">
        {/* Timer and Progress Bar */}
        <GlassCard className="p-6 mb-6" gradient>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                <span className={timeRemaining < 300 ? 'text-red-600 dark:text-red-400' : ''}>
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </span>
              </div>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-700" />
              <div className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {exam.questions.length}
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
              <span>{answeredCount} Answered</span>
              <span className="text-muted-foreground">•</span>
              <AlertCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <span>{exam.questions.length - answeredCount} Unanswered</span>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </GlassCard>

        {/* Question Card */}
        <GlassCard className="p-8 mb-6">
          <div className="mb-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                {currentQuestion + 1}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{currentQ.question}</h3>
                <p className="text-sm text-muted-foreground mt-2">Select one answer</p>
              </div>
            </div>
          </div>

          <RadioGroup
            value={answers[currentQuestion]?.toString() || ''}
onValueChange={(value) => handleAnswerChange(currentQuestion, Number(value))}
            className="space-y-4"
          >
            {currentQ.options.map((option, index) => (
              <div
                key={index}
                className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                 answers[currentQuestion] === index
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-800'
                }`}
              >
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label
                  htmlFor={`option-${index}`}
                  className="flex-1 cursor-pointer font-normal text-base"
                >
                  <span className="font-semibold mr-2">{String.fromCharCode(65 + index)}.</span>
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </GlassCard>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>

          <div className="flex gap-3">
            {currentQuestion === exam.questions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
              >
                Submit Exam
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
              >
                Next Question
              </Button>
            )}
          </div>
        </div>

        {/* Question Navigator */}
        <GlassCard className="p-6 mt-6">
          <h4 className="font-semibold mb-4">Question Navigator</h4>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {exam.questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(index)}
                className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                  currentQuestion === index
                    ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white'
                    : answers[index] !== undefined
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
