import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import BlogListPage from './pages/BlogListPage'
import BlogPostPage from './pages/BlogPostPage'
import CreatePostPage from './pages/CreatePostPage'
import AdminDashboard from './pages/AdminDashboard'
import AdminLoginPage from './pages/AdminLoginPage'
import NotFoundPage from './pages/NotFoundPage'
import { ToastProvider } from './components/ui/Toast'

function App() {
  return (
    <ToastProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<BlogListPage />} />
            <Route path="/post/:id" element={<BlogPostPage />} />
            <Route path="/create" element={<CreatePostPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/login" element={<AdminLoginPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </Router>
    </ToastProvider>
  )
}

export default App
