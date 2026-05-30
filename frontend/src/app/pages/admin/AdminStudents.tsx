import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Plus, Search, Trash2, Mail, BookOpen } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";

export function AdminStudents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState("");
 const [selectedBatch, setSelectedBatch] = useState("");
 const courses = [...new Set(students.map(s => s.course))];
const batches = [...new Set(students.map(s => s.batch))];

const filteredStudents = students.filter((s) => {
  return (
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (selectedCourse ? s.course === selectedCourse : true) &&
    (selectedBatch ? s.batch === selectedBatch : true)
  );
});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
    batch: ""
  });

  // 🔥 FETCH STUDENTS
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/admin/students", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();
      setStudents(data.students || data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 HANDLE INPUT
  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 ADD STUDENT
  const handleAddStudent = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/admin/create-student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success("Student added successfully");

      setShowModal(false);
      fetchStudents();

    } catch (err: any) {
      toast.error(err.message);
    }
  };

  // 🔥 DELETE FLOW
  const handleDeleteClick = (id: any) => {
    setDeleteId(id);
    setOpenDialog(true);
  };

  const confirmDeleteStudent = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:5000/api/admin/student/${deleteId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success("Student deleted successfully");

      setStudents(prev => prev.filter(s => s.id !== deleteId));
      setOpenDialog(false);

    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardLayout
      role="admin"
      userName="Admin User"
      userEmail="admin@unilearn.com"
      pageTitle="Student Management"
      pageSubtitle="Manage all students and enrollments"
    >
      {/* 🔥 STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <p className="text-sm text-muted-foreground mb-1">Total Students</p>
          <h3 className="text-3xl font-bold">{students.length}</h3>
        </GlassCard>

        <GlassCard className="p-6" gradient>
          <p className="text-sm text-muted-foreground mb-1">Active Courses</p>
          <h3 className="text-3xl font-bold">
            {[...new Set(students.map(s => s.course))].length}
          </h3>
        </GlassCard>

        <GlassCard className="p-6" gradient>
          <p className="text-sm text-muted-foreground mb-1">Batches</p>
          <h3 className="text-3xl font-bold">
            {[...new Set(students.map(s => s.batch))].length}
          </h3>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        {/* 🔥 HEADER */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">

  {/* 🔍 SEARCH */}
  <div className="flex-1 relative">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
    <Input
      placeholder="Search students..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="pl-10"
    />
  </div>

  {/* 🎓 COURSE FILTER */}
  <select
    value={selectedCourse}
    onChange={(e) => setSelectedCourse(e.target.value)}
    className="border px-3 py-2 rounded-md"
  >
    <option value="">All Courses</option>
    {courses.map((c, i) => (
      <option key={i} value={c}>{c}</option>
    ))}
  </select>

  {/* 📦 BATCH FILTER */}
  <select
    value={selectedBatch}
    onChange={(e) => setSelectedBatch(e.target.value)}
    className="border px-3 py-2 rounded-md"
  >
    <option value="">All Batches</option>
    {batches.map((b, i) => (
      <option key={i} value={b}>{b}</option>
    ))}
  </select>

  {/* ➕ ADD BUTTON */}
  <Button onClick={() => setShowModal(true)}>
    <Plus className="w-4 h-4 mr-2" />
    Add Student
  </Button>
</div>

        {/* 🔥 TABLE */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Batch</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
  {filteredStudents.length === 0 ? (
    <TableRow>
      <TableCell colSpan={4} className="text-center py-6">
        No students found
      </TableCell>
    </TableRow>
  ) : (
    filteredStudents.map((student) => (
      <TableRow key={student.id}>
        <TableCell>
          <div className="flex gap-3">
            <div className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full">
              {student.name?.charAt(0)}
            </div>
            <div>
              <p>{student.name}</p>
              <p className="text-sm text-muted-foreground flex gap-1">
                <Mail className="w-3 h-3" />
                {student.email}
              </p>
            </div>
          </div>
        </TableCell>

        <TableCell>
          <Badge>{student.course}</Badge>
        </TableCell>

        <TableCell>{student.batch}</TableCell>

        <TableCell className="text-right">
          <Button
            variant="ghost"
            className="text-red-600"
            onClick={() => handleDeleteClick(student.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </TableCell>
      </TableRow>
    ))
  )}
</TableBody>
        </Table>
      </GlassCard>

      {/* 🔥 ADD MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-xl mb-4">Add Student</h2>

            <Input name="name" placeholder="Name" onChange={handleChange} className="mb-2"/>
            <Input name="email" placeholder="Email" onChange={handleChange} className="mb-2"/>
            <Input name="password" placeholder="Password" type="password" onChange={handleChange} className="mb-2"/>
            <Input name="course" placeholder="Course" onChange={handleChange} className="mb-2"/>
            <Input name="batch" placeholder="Batch" onChange={handleChange} className="mb-3"/>

            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={handleAddStudent}>Add</Button>
            </div>
          </div>
        </div>
      )}

      {/* 🔥 DELETE DIALOG */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Student</DialogTitle>
          </DialogHeader>

          <p>Are you sure you want to delete this student?</p>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpenDialog(false)}>
              Cancel
            </Button>
            <Button className="bg-red-600 text-white" onClick={confirmDeleteStudent}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}