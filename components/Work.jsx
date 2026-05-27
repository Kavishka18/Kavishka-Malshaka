export default function Work() {
  const work = [
    {
      name: 'Online Event Ticketing System',
      image: '/assets/1.png',
      description: 'Full-stack ASP.NET Core MVC application with SQL Server backend and Stripe payment integration.',
      link: 'https://github.com/Kavishka18/OET-Check',
      github: 'https://github.com/Kavishka18/OET-Check',
      tags: ['ASP.NET', 'SQL Server', 'Stripe API', 'JavaScript', 'MVC'],
      role: 'Full-Stack Developer',
      year: '2025'
    },
    {
      name: 'AI Tourism ChatBot',
      image: '/assets/aichatbot.png',           // ← change filename if different
      description: 'Intelligent chatbot using Python and NLP to provide travel information about Sri Lanka.',
      link: 'https://github.com/Kavishka18/sri-lanka-tourism-chatbot',
      github: 'https://github.com/Kavishka18/sri-lanka-tourism-chatbot',
      tags: ['Python', 'NLP', 'Machine Learning', 'Chatbot', 'AI'],
      role: 'AI Developer',
      year: '2025'
    },
    {
      name: 'Grifindo Toys Management',
      image: '/assets/grifindo.png',
      description: 'C# Windows Forms application for managing operations at a toy manufacturing company.',
      link: 'https://github.com/Kavishka18/GrifindoToysManagementSystem',
      github: 'https://github.com/Kavishka18/GrifindoToysManagementSystem',
      tags: ['C#', 'Windows Forms', '.NET', 'Desktop App', 'SQL'],
      role: 'Desktop App Developer',
      year: '2023'
    },
  ];

  return (
    <div id="work" className="w-full px-6 sm:px-[8%] lg:px-[12%] py-16 md:py-20 scroll-mt-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <h4 className="text-center mb-3 text-lg md:text-xl font-medium text-gray-600 dark:text-gray-400 tracking-wide">
        Featured Projects
      </h4>
      <h2 className="text-center text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
        My Latest Work
      </h2>
      <p className="text-center max-w-2xl lg:max-w-3xl mx-auto mb-12 md:mb-16 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
        A showcase of my recent projects demonstrating expertise in full-stack development,
        AI-powered solutions, and innovative digital tools.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-9 my-10">
        {work.map((project, index) => (
          <div key={index} className="group relative">
            {/* Image Container */}
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 relative">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay + Content on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl md:text-2xl font-bold mb-2 drop-shadow-md">
                  {project.name}
                </h3>
                <p className="text-sm md:text-base opacity-90 mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-white/25 backdrop-blur-sm rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* GitHub Icon (top-right on image) */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 right-4 w-10 h-10 bg-black/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/90"
                title="View on GitHub"
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.8 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>

            {/* Card Below Image */}
            <div className="mt-4 bg-white dark:bg-gray-800/90 rounded-xl px-6 py-5 border border-gray-200 dark:border-gray-700 group-hover:border-[#6C63FF]/40 transition-colors duration-300 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-[#6C63FF] dark:group-hover:text-[#6C63FF] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {project.role} • {project.year}
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700/70 text-gray-700 dark:text-gray-200 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#6C63FF] dark:text-[#A78BFA] font-medium hover:gap-3 transition-all duration-300 text-sm"
              >
                View Project Details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="mt-16 md:mt-20 p-8 md:p-10 rounded-3xl bg-gradient-to-r from-[#6C63FF]/5 via-purple-50/5 to-[#FF6584]/5 dark:from-[#6C63FF]/10 dark:via-gray-900/30 dark:to-[#FF6584]/10 border border-gray-200/60 dark:border-gray-700/40">
        <h3 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-800 dark:text-white">
          Project Highlights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="text-center p-6 bg-white/80 dark:bg-gray-800/60 rounded-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
            <div className="text-5xl font-bold text-[#6C63FF] mb-3">3+</div>
            <p className="text-gray-700 dark:text-gray-300 font-medium">Featured Projects</p>
          </div>
          <div className="text-center p-6 bg-white/80 dark:bg-gray-800/60 rounded-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
            <div className="text-5xl font-bold text-[#FF6584] mb-3">15+</div>
            <p className="text-gray-700 dark:text-gray-300 font-medium">Technologies Used</p>
          </div>
          <div className="text-center p-6 bg-white/80 dark:bg-gray-800/60 rounded-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm">
            <div className="text-5xl font-bold text-[#00D4AA] mb-3">100%</div>
            <p className="text-gray-700 dark:text-gray-300 font-medium">Real-World Solutions</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-16 md:mt-20">
        <a
          href="https://github.com/Kavishka18"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 md:px-10 py-4 bg-gradient-to-r from-[#6C63FF] to-[#FF6584] hover:from-[#5248DB] hover:to-[#FF3D71] text-white font-semibold rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 group text-lg"
        >
          View All Projects on GitHub
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  );
}