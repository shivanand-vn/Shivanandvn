import { motion } from 'framer-motion'
import { FiArrowDown, FiMail } from 'react-icons/fi'
import { portfolio } from '../data/portfolio'
import { scrollToId } from '../lib/scroll'
import Button from '../components/Button'
import SocialLinks from '../components/SocialLinks'

export default function HeroSection() {
  return (
    <section id="top" className="relative section-shell pt-24 sm:pt-32 pb-4 sm:pb-6 flex min-h-[92vh] flex-col justify-center">
      <div className="container-shell relative z-10">
        
        {/* Water-Drop Glassmorphism Container Card */}
        <div className="water-drop-glass relative overflow-hidden rounded-[2.5rem] p-6 sm:p-10 lg:p-16 shadow-2xl">
          {/* Inside card glows */}
          <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-emerald-500/5 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-40 w-40 rounded-full bg-purple-500/5 blur-3xl" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12">
            
            {/* Left Text & Stats Column */}
            <div className="order-2 flex flex-col items-start lg:col-span-7 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-start"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-600">
                  ✨ MCA Scholar & Software Developer
                </div>
                
                <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl leading-[1.1]">
                  Hi, I am{' '}
                  <span className="text-gradient-emerald">
                    Shivanand
                  </span>
                  .
                  <br />
                  Turning Problems Into{' '}
                  <span className="text-gradient-purple">
                    Products
                  </span>{' '}
                </h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg"
                >
                  I specialize in full-stack engineering and desktop automation, converting manual real-world operations into fast, clean, user-friendly digital systems.
                </motion.p>

                {/* Horizontal primary stack tags */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    Primary Stack:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Python', 'React', 'Node.js', 'Express', 'MySQL', 'MongoDB'].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/70 border border-zinc-200/50 px-3 py-1 text-xs font-semibold text-zinc-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Buttons & Social Hub */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-8 flex flex-col gap-4 w-full sm:w-auto sm:flex-row sm:items-center"
              >
                <Button
                  onClick={() => scrollToId('contact')}
                  className="w-full sm:w-auto shadow-lg shadow-emerald-500/15"
                  ariaLabel="Scroll to contact"
                >
                  <FiMail className="text-base" />
                  Let's Connect
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => scrollToId('projects')}
                  className="w-full sm:w-auto"
                  ariaLabel="Scroll to projects"
                >
                  <FiArrowDown className="text-base animate-bounce" />
                  Explore Projects
                </Button>

                <div className="flex justify-center sm:ml-4">
                  <SocialLinks
                    github={portfolio.links.github}
                    linkedin={portfolio.links.linkedin}
                    email={portfolio.email}
                    phone={portfolio.phone}
                  />
                </div>
              </motion.div>
            </div>

            {/* Right Column: Large Premium Profile Photo */}
            <div className="order-1 flex justify-center lg:col-span-5 lg:order-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="relative flex items-center justify-center h-72 w-72 sm:h-96 sm:w-96 select-none"
              >
                {/* Outer pulsing glow ring */}
                <div className="absolute inset-[-20px] rounded-full bg-gradient-to-tr from-purple-500/10 via-sky-500/10 to-transparent blur-2xl animate-pulse-slow" />
                
                {/* Solid outer ring */}
                <div className="absolute inset-[-16px] rounded-full border-2 border-white/60 shadow-[0_0_20px_rgba(255,255,255,0.15)]" />

                {/* Main Circular Portrait Container */}
                <div className="relative h-full w-full overflow-hidden rounded-full border-[6px] border-white bg-white/20 backdrop-blur-md shadow-[inset_0_2px_4px_rgba(255,255,255,0.45),0_15px_30px_rgba(0,0,0,0.1)]">
                  <img
                    src="/profile-shivanand.webp"
                    alt={portfolio.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-103"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

