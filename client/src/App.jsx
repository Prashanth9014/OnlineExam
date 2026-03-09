import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/admin/AdminDashboard'
import CreateExam from './pages/admin/CreateExam'
import ViewExams from './pages/admin/ViewExams'
import ViewSubmissions from './pages/admin/ViewSubmissions'
import CodingReview from './pages/admin/CodingReview'
import CandidateDashboard from './pages/candidate/CandidateDashboard'
import ExamList from './pages/candidate/ExamList'
import ExamAttempt from './pages/candidate/ExamAttempt'
import MySubmissions from './pages/candidate/MySubmissions'
import ResultPage from './pages/candidate/ResultPage'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <PrivateRoute role="admin">
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/create-exam"
            element={
              <PrivateRoute role="admin">
                <CreateExam />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/exams"
            element={
              <PrivateRoute role="admin">
                <ViewExams />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/submissions"
            element={
              <PrivateRoute role="admin">
                <ViewSubmissions />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/submissions/:submissionId/coding"
            element={
              <PrivateRoute role="admin">
                <CodingReview />
              </PrivateRoute>
            }
          />
          
          {/* Candidate Routes */}
          <Route
            path="/candidate"
            element={
              <PrivateRoute role="candidate">
                <CandidateDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/candidate/exams"
            element={
              <PrivateRoute role="candidate">
                <ExamList />
              </PrivateRoute>
            }
          />
          <Route
            path="/candidate/exam/:examId"
            element={
              <PrivateRoute role="candidate">
                <ExamAttempt />
              </PrivateRoute>
            }
          />
          <Route
            path="/candidate/submissions"
            element={
              <PrivateRoute role="candidate">
                <MySubmissions />
              </PrivateRoute>
            }
          />
          <Route
            path="/candidate/result/:submissionId"
            element={
              <PrivateRoute role="candidate">
                <ResultPage />
              </PrivateRoute>
            }
          />
          
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
