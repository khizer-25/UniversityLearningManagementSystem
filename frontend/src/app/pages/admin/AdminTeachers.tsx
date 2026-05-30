import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Plus, Search, Edit, Trash2, Mail, BookOpen } from 'lucide-react';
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


export function AdminTeachers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [teachers, setTeachers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
const [openDialog, setOpenDialog] = useState(false);
const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: "",
  course: ""
});

useEffect(() => {
  const fetchTeachers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/admin/teachers", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setTeachers(data.teachers || data);
    } catch (err) {
      console.error(err);
    }
  };

  fetchTeachers();
}, []);

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleAddTeacher = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/admin/create-teacher", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Failed");

    toast.success("Teacher added successfully");

    setShowModal(false);

    // 🔥 refresh teachers list
    const updated = await fetch("http://localhost:5000/api/admin/teachers", {
      headers: { Authorization: `Bearer ${token}` }
    });

    const updatedData = await updated.json();
    setTeachers(updatedData.teachers || updatedData);

  } catch (err) {
    alert(err.message);
  }
};
const handleDeleteClick = (id) => {
  setDeleteId(id);
  setOpenDialog(true);
};  

const confirmDeleteTeacher = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:5000/api/admin/teacher/${deleteId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (!res.ok) throw new Error(data.error || data.message);

    toast.success("Teacher deleted successfully 🗑️");

    // update UI
    setTeachers((prev) => prev.filter((t) => t.id !== deleteId));

    setOpenDialog(false);
  } catch (err) {
    alert(err.message);
  }
};
  return (
    <DashboardLayout
      role="admin"
      userName="Admin User"
      userEmail="admin@unilearn.com"
      pageTitle="Teacher Management"
      pageSubtitle="Manage all teachers and instructors"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Teachers</p>
              <h3 className="text-3xl font-bold">{teachers.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Active Courses</p>
              <h3 className="text-3xl font-bold">
  {[...new Set(teachers.map(t => t.course))].length}
</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Avg Students/Teacher</p>
              <h3 className="text-3xl font-bold">18</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search teachers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Button
  onClick={() => setShowModal(true)}
  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
>
  <Plus className="w-4 h-4 mr-2" />
  Add Teacher
</Button>
        </div>

        {/* Teachers Table */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 dark:bg-gray-800/50">
                <TableHead>Teacher</TableHead>
                <TableHead>Courses</TableHead>
                <TableHead>Students</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teachers.length === 0 ? (
  <TableRow>
    <TableCell colSpan={4} className="text-center py-6">
      No teachers found
    </TableCell>
  </TableRow>
) : (
  teachers
    .filter((t) =>
      t.name?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .map((teacher) => (
                <TableRow key={teacher.id}>
  <TableCell>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-semibold">
        {teacher.name?.charAt(0)}
      </div>
      <div>
        <p className="font-medium">{teacher.name}</p>
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          <Mail className="w-3 h-3" />
          {teacher.email}
        </p>
      </div>
    </div>
  </TableCell>

  {/* ✅ COURSE NAME */}
  <TableCell>
    <Badge className="bg-indigo-100 text-indigo-700">
      {teacher.course}
    </Badge>
  </TableCell>

  {/* ✅ STUDENT COUNT */}
  <TableCell className="font-medium">
    {teacher.students}
  </TableCell>

  <TableCell className="text-right">
    <div className="flex items-center justify-end gap-2">
      
    <Button
  variant="ghost"
  size="sm"
  className="text-red-600"
  onClick={() => handleDeleteClick(teacher.id)}
>
  <Trash2 className="w-4 h-4" />
</Button>
    </div>
  </TableCell>
</TableRow>
              )))}
            </TableBody>
          </Table>
        </div>
      </GlassCard>
      {showModal && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-xl w-full max-w-md">
      <h2 className="text-xl font-bold mb-4">Add Teacher</h2>

      <Input
        placeholder="Name"
        name="name"
        onChange={handleChange}
        className="mb-3"
      />

      <Input
        placeholder="Email"
        name="email"
        onChange={handleChange}
        className="mb-3"
      />

      <Input
        placeholder="Password"
        name="password"
        type="password"
        onChange={handleChange}
        className="mb-3"
      />

      <Input
        placeholder="Course"
        name="course"
        onChange={handleChange}
        className="mb-4"
      />

      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={() => setShowModal(false)}>
          Cancel
        </Button>

        <Button onClick={handleAddTeacher}>
          Add
        </Button>
      </div>
    </div>
  </div>
)}<Dialog open={openDialog} onOpenChange={setOpenDialog}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete Teacher</DialogTitle>
    </DialogHeader>

    <p className="text-sm text-muted-foreground">
      Are you sure you want to delete this teacher? This action cannot be undone.
    </p>

    <DialogFooter className="mt-4">
      <Button variant="ghost" onClick={() => setOpenDialog(false)}>
        Cancel
      </Button>
      <Button
        className="bg-red-600 hover:bg-red-700 text-white"
        onClick={confirmDeleteTeacher}
      >
        Delete
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
    </DashboardLayout>
  );
}
