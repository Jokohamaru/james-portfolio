import { AboutSection } from '@/components/about-section'
import { ContactFooter } from '@/components/contact-footer'
import { HeroSection } from '@/components/hero-section'
import { ProjectsSection } from '@/components/projects-section'
import { SiteNav } from '@/components/site-nav'
import { TechStackSection } from '@/components/tech-stack-section'

export default function Page() {
  return (
    <div className="min-h-svh scroll-smooth bg-background">
      <SiteNav />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <TechStackSection />
      </main>
      <ContactFooter />
    </div>
  )
}
