import React from 'react'
import './SiteFooter.css'
import FooterSection from '@footer/FooterTop/FooterSection/FooterSection'
import BlogsSection from '@footer/FooterTop/BlogsSection/BlogsSection'
import ProjectsSection from '@footer/FooterTop/ProjectsSection/ProjectsSection'

const SiteFooter: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="footer-sections">
        <FooterSection header="Blogs">
          <BlogsSection />
        </FooterSection>
        <FooterSection header="Projects">
          <ProjectsSection />
        </FooterSection>
      </div>
      <div className="footer-copy">© {new Date().getFullYear()} Aiden Cullo</div>
      <div className="footer-powered">Hosted by GitHub Pages</div>
    </footer>
  )
}

export default SiteFooter
