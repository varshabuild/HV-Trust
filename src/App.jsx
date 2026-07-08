import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Home from "./pages/Home.jsx"
import About from "./pages/AboutPage.jsx"
import Support from "./pages/SupportPage.jsx"
import Training from "./pages/TrainingPage.jsx"
import Contact from "./pages/ContactPage.jsx"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  // Home has a transparent-over-hero header; inner pages use a solid header.
  const transparentHeader = pathname === "/"

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header transparentOnTop={transparentHeader} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/support" element={<Support />} />
          <Route path="/training" element={<Training />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
