import { useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';

import { Plus, Trash2, Save } from 'lucide-react';
import { toast } from 'sonner';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export function CreateExam() {
  const [examTitle, setExamTitle] = useState('');
  const [examDescription, setExamDescription] = useState('');
  const [duration, setDuration] = useState('60');
  
  const [questions, setQuestions] = useState<Question[]>([
    { id: 1, question: '', options: ['', '', '', ''], correctAnswer: 0 }
  ]);

  const addQuestion = () => {
    const newQuestion: Question = {
      id: questions.length + 1,
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
    };
    setQuestions([...questions, newQuestion]);
  };

  const removeQuestion = (id: number) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const updateQuestion = (id: number, field: string, value: any) => {
    setQuestions(questions.map(q => 
      q.id === id ? { ...q, [field]: value } : q
    ));
  };

  const updateOption = (questionId: number, optionIndex: number, value: string) => {
    setQuestions(questions.map(q => {
      if (q.id === questionId) {
        const newOptions = [...q.options];
        newOptions[optionIndex] = value;
        return { ...q, options: newOptions };
      }
      return q;
    }));
  };

  const handleSave = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/exam/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: examTitle,
        description: examDescription,
        duration,
        questions,
      }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    toast.success("Exam created successfully ✅");

    // 🔥 RESET FORM HERE
    resetForm();

  } catch (err: any) {
    toast.error(err.message);
  }
};
 
 const resetForm = () => {
  setExamTitle('');
  setExamDescription('');
  setDuration('60');
  window.scrollTo({ top: 0, behavior: "smooth" });
  setQuestions([
    { id: 1, question: '', options: ['', '', '', ''], correctAnswer: 0 }
  ]);
};
  return (
    <DashboardLayout
      role="teacher"
      userName="Dr. Sarah Johnson"
      userEmail="sarah.johnson@unilearn.com"
      pageTitle="Create Exam"
      pageSubtitle="Design a new exam with custom questions"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Exam Details */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-6">Exam Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Exam Title</Label>
              <Input
                placeholder="e.g., Midterm Examination"
                value={examTitle}
                onChange={(e) => setExamTitle(e.target.value)}
              />
            </div>

            

            <div className="space-y-2 md:col-span-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Enter exam description and instructions..."
                value={examDescription}
                onChange={(e) => setExamDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Duration (minutes)</Label>
              <Input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Total Marks</Label>
              <Input type="number" placeholder="100" />
            </div>
          </div>
        </GlassCard>

        {/* Questions */}
        {questions.map((question, qIndex) => (
          <GlassCard key={question.id} className="p-6" gradient>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Question {qIndex + 1}</h3>
              {questions.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeQuestion(question.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </Button>
              )}
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Question Text</Label>
                <Textarea
                  placeholder="Enter your question here..."
                  value={question.question}
                  onChange={(e) => updateQuestion(question.id, 'question', e.target.value)}
                  rows={2}
                />
              </div>

              <div className="space-y-3">
                <Label>Answer Options</Label>
                {question.options.map((option, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={`correct-${question.id}`}
                        checked={question.correctAnswer === optIndex}
                        onChange={() => updateQuestion(question.id, 'correctAnswer', optIndex)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm font-medium">Option {String.fromCharCode(65 + optIndex)}</span>
                    </div>
                    <Input
                      placeholder={`Enter option ${String.fromCharCode(65 + optIndex)}`}
                      value={option}
                      onChange={(e) => updateOption(question.id, optIndex, e.target.value)}
                      className="flex-1"
                    />
                  </div>
                ))}
                <p className="text-xs text-muted-foreground">Select the radio button to mark the correct answer</p>
              </div>
            </div>
          </GlassCard>
        ))}

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={addQuestion}
            className="gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Question
          </Button>

          <div className="flex gap-3">
            <Button
  variant="outline"
  onClick={resetForm}
>
  Cancel
</Button>
            <Button
              onClick={handleSave}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white gap-2"
            >
              <Save className="w-4 h-4" />
              Save Exam
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
