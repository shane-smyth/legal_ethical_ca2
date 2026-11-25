import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Nav } from "./components/Nav"
import { HomePage } from "./components/HomePage"
import { EthicalIssuesPage } from "./components/EthicalIssuesPage"
import { LegalIssuesPage } from "./components/LegalIssuesPage"
import { CaseStudyPage } from "./components/CaseStudyPage"
import { ConclusionPage } from "./components/ConclusionPage"
import { References } from "./components/References"

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ethical-issues" element={<EthicalIssuesPage />} />
        <Route path="/legal-issues" element={<LegalIssuesPage />} />
        <Route path="/case-study" element={<CaseStudyPage />} />
        <Route path="/conclusion" element={<ConclusionPage />} />
        <Route path="/references" element={<References />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
