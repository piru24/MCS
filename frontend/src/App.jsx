// App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Courses from './components/Courses'; // Assuming you have a Courses component
import AdminCourse from './components/AdminCourse';
import AdminCourseForm from './components/CoursesUserPage';
import About from './components/About'; // Assuming you have an About component
import CoursesUserPage from './components/CoursesUserPage';
import Login from './components/Login'; // Assuming you have a Login component
import Register from './components/Register'; // Assuming you have a Register component   
import ForgotPassword from './components/ForgotPassword'; // Assuming you have a ForgotPassword component
import ResetPassword from './components/ResetPassword'; // Assuming you have a ResetPassword component
import  VerifyOTP from './components/VerifyOTP'; // Assuming you have a VerifyOTP component
import ProtectedRoute from './components/ProtectedRoute'; // Assuming you have a ProtectedRoute component
import AdminCourseList from './components/AdminCourseList';
import AdminDashboard from './components/AdminDashboard';
import CourseDetailPage from './components/CourseDetailPage';
import AdminContact from './components/Admincontact';
import Contact from './components/Contact';
import ForgotPasswordForm from './components/ForgotPasswordForm';




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about" element={<About/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/user/courses" element={<CoursesUserPage/>} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/forgotpassword" element={<ForgotPasswordForm />} />
      
        <Route path="/admin/course" element={
  <ProtectedRoute allowedRoles={['admin']}>
    <AdminCourseList/>

  </ProtectedRoute>
} />
        <Route path="/adminfrom" element={
  <ProtectedRoute allowedRoles={['admin']}>
    <AdminCourse/>
  
  </ProtectedRoute>
} />

 <Route path="/admin" element={
  <ProtectedRoute allowedRoles={['admin']}>
    <AdminDashboard/>
  
  </ProtectedRoute>
} />

     <Route path="/admincontact" element={
  <ProtectedRoute allowedRoles={['admin']}>
    <AdminContact/>

  </ProtectedRoute>
} />
        
      </Routes>
    </Router>
  );
}

export default App;
