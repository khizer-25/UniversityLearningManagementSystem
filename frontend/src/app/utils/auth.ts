// Mock user data for demonstration
export const mockUsers = {
  admin: {
    name: 'Admin User',
    email: 'admin@unilearn.com',
    role: 'admin' as const,
  },
  teacher: {
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@unilearn.com',
    role: 'teacher' as const,
  },
  student: {
    name: 'John Smith',
    email: 'john.smith@student.com',
    role: 'student' as const,
  },
};

// Helper function to get current user from localStorage (mock)
export function getCurrentUser() {
  const storedRole = localStorage.getItem('userRole');
  if (storedRole === 'admin') return mockUsers.admin;
  if (storedRole === 'teacher') return mockUsers.teacher;
  return mockUsers.student;
}

// Helper function to set current user (mock)
export function setCurrentUser(role: 'admin' | 'teacher' | 'student') {
  localStorage.setItem('userRole', role);
}

// Helper function to logout (mock)
export function logout() {
  localStorage.removeItem('userRole');
}
