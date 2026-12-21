import Navbar, { type NavItem } from '../components/Navbar'
import Footer from '../components/Footer'
import Background from '../components/Background'
import HeroSection from '../sections/HeroSection'
import LogoMarquee from '../components/LogoMarquee'
import AboutSection from '../sections/AboutSection'
import StatsBanner from '../components/StatsBanner'
import SkillsSection from '../sections/SkillsSection'
import ProjectsSection from '../sections/ProjectsSection'
import ExperienceSection from '../sections/ExperienceSection'
import EducationSection from '../sections/EducationSection'
import CertificationsSection from '../sections/CertificationsSection'
import ContactSection from '../sections/ContactSection'

const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Background />

      <Navbar items={navItems} />

      <main>
        <HeroSection />
        <LogoMarquee />
        <AboutSection />

        <StatsBanner />
        
        <ProjectsSection />
        
        <SkillsSection />
        
        <ExperienceSection />
        
        <EducationSection />
        
        <CertificationsSection />
        
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}


