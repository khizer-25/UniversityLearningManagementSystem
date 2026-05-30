import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { LoginPage } from "./pages/auth/LoginPage";
import { RegisterPage } from "./pages/auth/RegisterPage";
import { NotFoundPage } from "./pages/NotFoundPage";

// Admin Pages
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminTeachers } from "./pages/admin/AdminTeachers";
import { AdminStudents } from "./pages/admin/AdminStudents";
import { AdminAnalytics } from "./pages/admin/AdminAnalytics";


// Teacher Pages
import { TeacherDashboard } from "./pages/teacher/TeacherDashboard";
import { CreateExam } from "./pages/teacher/CreateExam";
import { TeacherAssignments } from "./pages/teacher/TeacherAssignments";
import { TeacherLectures } from "./pages/teacher/TeacherLectures";
import { TeacherResults } from "./pages/teacher/TeacherResults";
import { CreateHackathon } from "./pages/teacher/CreateHackathon";

// Student Pages
import { StudentDashboard } from "./pages/student/StudentDashboard";
import { StudentExams } from "./pages/student/StudentExams";
import { TakeExam } from "./pages/student/TakeExam";
import { StudentAssignments } from "./pages/student/StudentAssignments";
import { StudentLectures } from "./pages/student/StudentLectures";
import { StudentResults } from "./pages/student/StudentResults";
import ResumeAnalyzer from "./pages/student/ResumeAnalyzer";
import { Hackathons } from "./pages/student/Hackathons";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: LoginPage },
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegisterPage },
      
      // Admin Routes
      { path: "admin", Component: AdminDashboard },
      { path: "admin/teachers", Component: AdminTeachers },
      { path: "admin/students", Component: AdminStudents },
      { path: "admin/analytics", Component: AdminAnalytics },
      
      // Teacher Routes
      { path: "teacher", Component: TeacherDashboard },
      { path: "teacher/create-exam", Component: CreateExam },
      { path: "teacher/assignments", Component: TeacherAssignments },
      { path: "teacher/lectures", Component: TeacherLectures },
      { path: "teacher/results", Component: TeacherResults },
      { path: "teacher/create-hackathon", Component: CreateHackathon },
      
      // Student Routes
      { path: "student", Component: StudentDashboard },
      { path: "student/exams", Component: StudentExams },
      { path: "student/exams/:id", Component: TakeExam },
      { path: "student/assignments", Component: StudentAssignments },
      { path: "student/lectures", Component: StudentLectures },
      { path: "student/results", Component: StudentResults },
      { path: "student/resume-analyzer", Component: ResumeAnalyzer },
      { path: "student/hackathons", Component: Hackathons },
      // 404 Page
      { path: "*", Component: NotFoundPage },
    ],
  },
]);