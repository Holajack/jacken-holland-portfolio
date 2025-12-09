import type { Metadata } from 'next';
import { SKILLS } from '../lib/constants';
import FadeIn from '../components/animations/FadeIn';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Jacken Holland - full-stack developer specializing in modern web technologies.',
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <FadeIn>
          <h1 className="section-title">
            <span className="text-terminal-green">&gt;</span> About Me
          </h1>
        </FadeIn>

        {/* Terminal-styled Bio */}
        <FadeIn delay={200}>
          <div className="card mb-12">
            <div className="terminal-prompt mb-3">jacken@portfolio:~$ cat about.txt</div>
            <div className="text-text-primary leading-relaxed space-y-4">
              <p>
                Hi, I'm Jacken Holland, a full-stack developer passionate about building exceptional web experiences.
                I specialize in modern JavaScript frameworks and have a keen eye for clean, maintainable code.
              </p>
              <p>
                With expertise in React, Next.js, and TypeScript, I create performant, accessible, and user-friendly
                applications. I'm constantly learning new technologies and best practices to stay at the forefront
                of web development.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
                and sharing knowledge with the developer community.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Skills Grid */}
        <FadeIn delay={400}>
          <h2 className="text-2xl font-bold text-terminal-green mb-6">
            <span className="text-terminal-green">&gt;</span> Skills & Expertise
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Frontend */}
          <FadeIn delay={500}>
            <div className="card">
              <h3 className="text-terminal-green font-bold text-lg mb-4">Frontend Development</h3>
              <ul className="space-y-2">
                {SKILLS.frontend.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-text-secondary">
                    <svg className="w-4 h-4 text-terminal-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Backend */}
          <FadeIn delay={600}>
            <div className="card">
              <h3 className="text-terminal-green font-bold text-lg mb-4">Backend Development</h3>
              <ul className="space-y-2">
                {SKILLS.backend.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-text-secondary">
                    <svg className="w-4 h-4 text-terminal-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* DevOps */}
          <FadeIn delay={700}>
            <div className="card">
              <h3 className="text-terminal-green font-bold text-lg mb-4">DevOps & Tools</h3>
              <ul className="space-y-2">
                {SKILLS.devops.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-text-secondary">
                    <svg className="w-4 h-4 text-terminal-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Other */}
          <FadeIn delay={800}>
            <div className="card">
              <h3 className="text-terminal-green font-bold text-lg mb-4">Other Skills</h3>
              <ul className="space-y-2">
                {SKILLS.other.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-text-secondary">
                    <svg className="w-4 h-4 text-terminal-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
