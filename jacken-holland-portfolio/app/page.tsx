import Link from 'next/link';
import { getPinnedRepos } from './lib/github';
import { SKILLS, SOCIAL_LINKS } from './lib/constants';
import ProjectCard from './components/ProjectCard';
import TerminalText from './components/animations/TerminalText';
import FadeIn from './components/animations/FadeIn';
import JsonLd from './components/JsonLd';

export default async function HomePage() {
  const featuredRepos = await getPinnedRepos();

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Jacken Holland',
    url: 'https://jackenholland.dev',
    image: 'https://github.com/holajack.png',
    jobTitle: 'Full-Stack Developer',
    worksFor: {
      '@type': 'Organization',
      name: 'Independent'
    },
    sameAs: [
      'https://github.com/holajack',
      'https://linkedin.com/in/jackenholland'
    ],
    knowsAbout: [
      'React', 'Next.js', 'TypeScript', 'JavaScript',
      'Node.js', 'Web Development', 'Frontend Development',
      'Full-Stack Development', 'AI Integration'
    ]
  };

  return (
    <>
      <JsonLd data={personSchema} />
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeIn delay={0}>
            <p className="terminal-prompt text-lg mb-4">jacken@portfolio:~$</p>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-text-primary mb-6">
              <TerminalText
                text="Hello, I'm Jacken Holland"
                delay={400}
                speed={50}
              />
            </h1>
          </FadeIn>

          <FadeIn delay={3000}>
            <p className="text-xl sm:text-2xl text-text-secondary mb-8 max-w-2xl mx-auto">
              Full-stack developer crafting exceptional web experiences with{' '}
              <span className="text-terminal-green font-semibold">React</span>,{' '}
              <span className="text-terminal-green font-semibold">Next.js</span>, and{' '}
              <span className="text-terminal-green font-semibold">TypeScript</span>.
            </p>
          </FadeIn>

          <FadeIn delay={3400}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="#projects" className="btn-primary btn-large">
                View Projects
              </Link>
              <Link href="/contact" className="btn-secondary btn-large">
                Get In Touch
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={3600}>
            <div className="flex items-center justify-center gap-6">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-terminal-green transition-colors duration-200"
                aria-label="GitHub"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-terminal-green transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="text-text-muted hover:text-terminal-green transition-colors duration-200"
                aria-label="Email"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-terminal-black-lighter">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <h2 className="section-title">
              <span className="text-terminal-green">&gt;</span> Featured Projects
            </h2>
          </FadeIn>

          {featuredRepos.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {featuredRepos.map((repo, index) => (
                  <FadeIn key={repo.id} delay={index * 100}>
                    <ProjectCard repo={repo} />
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={600}>
                <div className="text-center">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    View All on GitHub
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </FadeIn>
            </>
          ) : (
            <FadeIn>
              <div className="text-center py-12">
                <p className="text-text-secondary mb-4">
                  Loading projects from GitHub...
                </p>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  View on GitHub
                </a>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <h2 className="section-title">
              <span className="text-terminal-green">&gt;</span> Tech Stack
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Frontend */}
            <FadeIn delay={100}>
              <div>
                <h3 className="text-terminal-green font-bold text-lg mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.frontend.map((skill) => (
                    <span key={skill} className="badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Backend */}
            <FadeIn delay={200}>
              <div>
                <h3 className="text-terminal-green font-bold text-lg mb-4">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.backend.map((skill) => (
                    <span key={skill} className="badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* DevOps */}
            <FadeIn delay={300}>
              <div>
                <h3 className="text-terminal-green font-bold text-lg mb-4">DevOps</h3>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.devops.map((skill) => (
                    <span key={skill} className="badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Other */}
            <FadeIn delay={400}>
              <div>
                <h3 className="text-terminal-green font-bold text-lg mb-4">Other</h3>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.other.map((skill) => (
                    <span key={skill} className="badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-terminal-black-lighter">
        <div className="container mx-auto max-w-4xl text-center">
          <FadeIn>
            <h2 className="text-4xl sm:text-5xl font-black text-text-primary mb-6">
              Let's Build Something Together
            </h2>
          </FadeIn>

          <FadeIn delay={200}>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
              I'm always interested in new opportunities and collaborations. Get in touch and let's create something amazing.
            </p>
          </FadeIn>

          <FadeIn delay={400}>
            <Link href="/contact" className="btn-primary btn-large">
              Get In Touch
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
