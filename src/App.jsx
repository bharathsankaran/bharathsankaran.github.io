import { useRef } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Delivered from './components/Delivered.jsx'
import PayrollJob from './components/PayrollJob.jsx'
import Projects from './components/Projects.jsx'
import { Experience, Skills } from './components/Background.jsx'
import Contact from './components/Contact.jsx'
import ResumeWindow from './components/ResumeWindow.jsx'

export default function App() {
  const resume = useRef(null)
  const openResume = () => {
    resume.current.showModal()
    resume.current.scrollTop = 0
  }
  return (
    <>
      <Header openResume={openResume} />
      <main id="top">
        <Hero />
        <Delivered />
        <PayrollJob />
        <Projects />
        <Skills />
        <Experience />
      </main>
      <Contact openResume={openResume} />
      <ResumeWindow ref={resume} />
    </>
  )
}
