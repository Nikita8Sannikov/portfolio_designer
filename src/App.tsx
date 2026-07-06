import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { AboutPage } from './pages/AboutPage'
import { FintrackPage } from './pages/FintrackPage'
import { TBankPage } from './pages/TBankPage'
import { ORedesignPage } from './pages/ORedesignPage'
import { FreshmartPage } from './pages/FreshmartPage'
import { NotFoundPage } from './pages/NotFoundPage'

function routerBasename(): string | undefined {
  const base = import.meta.env.BASE_URL
  return base === '/' ? undefined : base.replace(/\/$/, '')
}

function App() {
  return (
    <BrowserRouter basename={routerBasename()}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="fintrack" element={<FintrackPage />} />
          <Route path="t-bank-call-center-operator-interface" element={<TBankPage />} />
          <Route path="o-redesign" element={<ORedesignPage />} />
          <Route path="freshmart" element={<FreshmartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
