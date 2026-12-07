import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import TerminalPage from './pages/TerminalPage'
import ContactPage from './pages/ContactPage'
import CloudOpsDemoPage from './pages/CloudOpsDemoPage'
import CloudStorageDemoPage from './pages/CloudStorageDemoPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/demo/cloudops" element={<CloudOpsDemoPage />} />
        <Route path="/demo/cloud-storage" element={<CloudStorageDemoPage />} />
        <Route path="/terminal" element={<TerminalPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
