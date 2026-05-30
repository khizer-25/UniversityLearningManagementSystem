import { useState, useEffect } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Upload, Calendar, FileText, Eye, Trash2 } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import { toast } from 'sonner';


export function TeacherAssignments() {
  const [formData, setFormData] = useState({
  title: "",
  description: "",
  dueDate: "",
  totalMarks: ""
});

const [file, setFile] = useState(null);
const [assignments, setAssignments] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};
  const handleUpload = async () => {
  if (!file) {
    toast.error("Please upload a file");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    const form = new FormData();
    form.append("title", formData.title);
    form.append("description", formData.description);
    form.append("dueDate", formData.dueDate);
    form.append("totalMarks", formData.totalMarks);
    form.append("file", file);

    const res = await fetch("http://localhost:5000/api/assignment/create", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: form
    });

    let data;
    try {
      data = await res.json();
    } catch {
      throw new Error("Server error");
    }

    if (!res.ok) throw new Error(data.message);

    toast.success("Assignment uploaded!");

    
    setFormData({
      title: "",
      description: "",
      dueDate: "",
      totalMarks: ""
    });
    setFile(null);

    setIsDialogOpen(false);
    fetchAssignments();

  } catch (err) {
    toast.error(err.message);
  }
};
const fetchAssignments = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/assignment/teacher", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    let data;
try {
  data = await res.json();
} catch {
  throw new Error("Server error");
}
    setAssignments(data);

  } catch (err) {
    console.error(err);
  }
};
useEffect(() => {
  fetchAssignments();
}, []);
  return (
    <DashboardLayout
      role="teacher"
      userName="Dr. Sarah Johnson"
      userEmail="sarah.johnson@unilearn.com"
      pageTitle="Assignments"
      pageSubtitle="Manage course assignments and submissions"
    >
      
      {/* Create Assignment Dialog */}
      <div className="mb-6">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
              <Upload className="w-4 h-4 mr-2" />
              Upload New Assignment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload New Assignment</DialogTitle>
              <DialogDescription>Create a new assignment for your students</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Assignment Title</Label>
               <Input name="title" onChange={handleChange} placeholder='for example Assignment 1 ' />
              </div>
              
              
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea name="description" onChange={handleChange} />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Input type="date" name="dueDate" onChange={handleChange} />
                </div>
                
                <div className="space-y-2">
                  <Label>Total Marks</Label>
                  <Input type="number" name="totalMarks" onChange={handleChange} placeholder='100' />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Attachment</Label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors cursor-pointer">
                  <input
  type="file"
  className="hidden"
  id="fileUpload"
  onChange={(e) => setFile(e.target.files[0])}
/>

<label htmlFor="fileUpload" className="cursor-pointer">
  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
  <p className="text-sm text-muted-foreground">Click to upload</p>

  {file && (
    <p className="text-xs text-green-600 mt-2">
      Selected: {file.name}
    </p>
  )}
</label>
                </div>
              </div>
              
              
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleUpload} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                  Upload Assignment
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {assignments.map((assignment) => (
          <GlassCard key={assignment.id} className="p-6">
           <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold break-words">
  {assignment.title}
</h3>

<p className="text-sm text-muted-foreground mb-3 line-clamp-2">
  {assignment.description}
</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        {assignment.course}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Due: {assignment.dueDate}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <div>
                        <p className="text-sm text-muted-foreground">Submissions</p>
                       <p className="font-semibold">--</p>
                      </div>
                      <div className="h-8 w-px bg-gray-400 dark:bg-gray-700" />
                      <Badge
  className={
    new Date(assignment.dueDate) > new Date()
      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
      : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
  }
>
  {new Date(assignment.dueDate) > new Date() ? "Active" : "Expired"}
</Badge>
                    </div>
                  </div>
                </div>
              </div>
             <div className="flex flex-wrap gap-2 md:flex-col lg:flex-row md:items-end w-full md:w-auto">
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  View Submissions
                </Button>
                <a
  href={assignment.file}
  target="_blank"
  rel="noopener noreferrer"
>
  <Button variant="outline" size="sm">
    View File
  </Button>
</a>
                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950">
                  <Trash2 className="w-4 h-4" />
                </Button>
                
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardLayout>
  );
}
