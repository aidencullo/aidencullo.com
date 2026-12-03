import React from 'react'
import './About.css'

const About: React.FC = () => {
  return (
    <div className="about-page">
      <h1>About Moi</h1>
      <p>
        Aiden — NYC-based software engineer with 4+ years across
        full-stack, cloud, ML, and real-time data. I've shipped products at
        Tradigro, JPMorgan Chase, and Tech To The Rescue, from apps serving
        10k+ users to dashboards tracking 1k+ models. Research at Caltech and
        Sapienza University of Rome.
      </p>
      <p>
        Interested in applying software and AI to reduce inequality, with a
        focus on privacy, human rights, and digital information rights.
      </p>
      <p>
        What I'm most interested in right now is appraising AI systems —
        assessing them, understanding how they work and how they
        interoperate, and trying to gauge what their intentions are.
      </p>
      <h2>Fun facts</h2>
      <ul>
        <li>Learning a little Chinese and a little Arabic</li>
        <li>Speak a good amount of French and Spanish</li>
      </ul>
    </div>
  )
}

export default About
