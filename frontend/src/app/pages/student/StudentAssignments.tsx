import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Upload, Calendar, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import { toast } from 'sonner';


export function StudentAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
const [file, setFile] = useState(null);
  // ✅ FETCH FROM BACKEND
  const fetchAssignments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/assignment/student", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setAssignments(data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  // ✅ FILTER LOGIC (IMPORTANT)
const pendingAssignments = Array.isArray(assignments)
  ? assignments.filter(a => !a.submitted)
  : [];

const completedAssignments = Array.isArray(assignments)
  ? assignments.filter(a => a.submitted)
  : [];

  const openSubmitDialog = (assignment) => {
    setSelectedAssignment(assignment);
    setIsDialogOpen(true);
  };
const handleSubmit = async () => {
  try {
    if (!file) {
      toast.error("Please upload a file");
      return;
    }

    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("assignment_id", selectedAssignment.id);
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/api/assignment/submit", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    toast.success("Assignment submitted successfully!");

    setFile(null);
    setIsDialogOpen(false);
    fetchAssignments();

  } catch (err) {
    toast.error(err.message);
  }
};
  return (
    <DashboardLayout
      role="student"
      userName="John Smith"
      userEmail="john.smith@student.com"
      pageTitle="Assignments"
      pageSubtitle="View and submit your course assignments"
    >
      {/* Stats */}
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Pending</p>
              <h3 className="text-3xl font-bold">{pendingAssignments.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Completed</p>
              <h3 className="text-3xl font-bold">{completedAssignments.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        
      </div>

      {/* Submit Assignment Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Submit Assignment</DialogTitle>
            <DialogDescription>
              {selectedAssignment?.title} - {selectedAssignment?.course}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Submission Notes (Optional)</Label>
              <Textarea placeholder="Add any notes about your submission..." rows={3} />
            </div>
            
           <input
  type="file"
  className="hidden"
  id="submitFile"
  onChange={(e) => setFile(e.target.files[0])}
/>

<label
  htmlFor="submitFile"
  className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-indigo-500 transition"
>
  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
  <p className="text-sm text-muted-foreground">Click to upload</p>

  {file && (
    <p className="text-xs text-green-600 mt-2">
      {file.name}
    </p>
  )}
</label>
            
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSubmit} disabled={!file} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                Submit Assignment
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Pending Assignments */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Pending Assignments</h3>
        <div className="space-y-4">
  {pendingAssignments.length === 0 ? (
    <GlassCard className="p-6 text-center text-muted-foreground">
      No pending assignments
    </GlassCard>
  ) : (
    pendingAssignments.map((assignment) => (
            <GlassCard key={assignment.id} className="p-6" gradient>
             <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-2">{assignment.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{assignment.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {assignment.course}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Due: {assignment.dueDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {assignment.totalMarks} marks
                      </span>
                    </div>
                    
                    <Badge
  className={
    assignment.submitted
      ? "bg-green-100 text-green-700"
      : new Date(assignment.dueDate) < new Date()
      ? "bg-red-100 text-red-700"
      : "bg-orange-100 text-orange-700"
  }
>
  {assignment.submitted
    ? "Submitted"
    : new Date(assignment.dueDate) < new Date()
    ? "Expired"
    : "Pending"}
</Badge>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 md:flex-col lg:flex-row md:items-end">
  <a href={assignment.file} target="_blank">
    <Button variant="outline" size="sm">
      View Assignment
    </Button>
  </a>

  <Button
    disabled={assignment.submitted || new Date(assignment.dueDate) < new Date()}
    onClick={() => openSubmitDialog(assignment)}
    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white disabled:opacity-50"
  >
    <Upload className="w-4 h-4 mr-2" />
    Submit
  </Button>
</div></div>
            </GlassCard>
          )))}
        </div>
      </div>

      {/* Completed Assignments */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Completed Assignments</h3>
        <div className="space-y-4">
  {completedAssignments.length === 0 ? (
    <GlassCard className="p-6 text-center text-muted-foreground">
      No completed assignments
    </GlassCard>
  ) : (
    completedAssignments.map((assignment) => (
            <GlassCard key={assignment.id} className="p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-2">{assignment.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{assignment.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {assignment.course}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Submitted: {assignment.submittedDate}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="text-sm text-muted-foreground mb-1">Score</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {assignment.score}/{assignment.totalMarks}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {((assignment.score! / assignment.totalMarks) * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
            </GlassCard>
          )))}
        </div>
      </div>
    </DashboardLayout>
  );
}
