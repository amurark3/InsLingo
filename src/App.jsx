import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/individual/Dashboard';
import Courses from './pages/individual/Courses';
import Lesson from './pages/individual/Lesson';
import WealthFarm from './pages/games/WealthFarm';
import WordleGame from './pages/games/WordleGame';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import StudentDashboard from './pages/student/StudentDashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Landing />} />
        
        {/* We will add ProtectedRoute wrappers later */}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="courses" element={<Courses />} />
        <Route path="teacher" element={<TeacherDashboard />} />
        <Route path="student" element={<StudentDashboard />} />
        
        {/* Games inside standard layout */}
        <Route path="games/wealthfarm" element={<WealthFarm />} />
        <Route path="games/wordle" element={<WordleGame />} />
      </Route>
      
      {/* Distraction-free full-screen views */}
      <Route path="/lesson" element={<Lesson />} />
    </Routes>
  );
}

export default App;
