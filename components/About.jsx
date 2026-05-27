export default function About() {
  const highlights = [
    {
      name: 'Programming Languages',
      icon: '/assets/code-icon.png',
      description: 'Python, PHP, JavaScript, C#, Java, HTML/CSS',
    },
    {
      name: 'Education',
      icon: '/assets/edu-icon.png',
      description: 'BEng (Hons) Software Engineering\nLondon Metropolitan University',
    },
    {
      name: 'Experience',
      icon: '/assets/project-icon.png',
      description: 'Intern Junior RPA Developer\nInnobot Health',
    },
  ];

  const tools = [
    { name: 'VS Code', color: 'blue', label: 'VS Code' },
    { name: 'GitHub', color: 'gray', label: 'GitHub' },
    { name: 'UiPath', color: 'purple', label: 'UiPath' },
    { name: 'MSSQL', color: 'blue', label: 'MSSQL' },
    { name: 'Git', color: 'orange', label: 'Git' },
    { name: 'ASP.NET', color: 'purple', label: 'ASP.NET' },
    { name: 'Azure', color: 'blue', label: 'Azure' },
    { name: 'Python', color: 'green', label: 'Python' },
    { name: 'C#', color: 'blue', label: 'C#' },
    { name: 'PHP', color: 'purple', label: 'PHP' },
  ];

  return (
    <section
      id="about"
      className="w-full px-6 sm:px-10 lg:px-[12%] py-16 md:py-24 scroll-mt-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900/70"
    >
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
        <span className="inline-block px-5 py-2 bg-gradient-to-r from-[#6C63FF]/15 to-[#FF6584]/15 text-[#6C63FF] rounded-full text-sm font-semibold tracking-wider uppercase mb-4">
          Introduction
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-tight">
          About Me
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
        {/* Left – Photo (moved upwards) */}
        <div className="relative mx-auto lg:mx-0 max-w-sm group lg:mt-[-3rem] xl:mt-[-12rem]">
          {/* Main container with fixed size */}
          <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 mx-auto">
            {/* Main image */}
            <div className="absolute inset-0 z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white/80 dark:border-gray-800/80 transform group-hover:scale-[1.03] transition-all duration-700">
              <img
                src="/assets/user-image.jpeg"
                alt="Kavishka Malshaka"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-3 -left-3 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#FF6584] flex items-center justify-center text-white text-sm font-bold shadow-lg rotate-6 group-hover:rotate-0 transition-transform duration-700 z-20">
              PHP
            </div>
            <div className="absolute -bottom-3 -right-3 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00D4AA] to-[#00B894] flex items-center justify-center text-white text-sm font-bold shadow-lg -rotate-6 group-hover:rotate-0 transition-transform duration-700 delay-150 z-20">
              RPA
            </div>
            <div className="absolute top-1/2 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6584] to-[#FF3D71] flex items-center justify-center text-white text-xs font-bold shadow-lg rotate-12 group-hover:rotate-0 transition-transform duration-700 delay-300 z-20">
              .NET
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF]/25 to-[#FF6584]/25 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 -z-10 transition-opacity duration-700 translate-x-2 translate-y-2"></div>
          </div>

          {/* Stats below image */}
          <div className="flex justify-center gap-6 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#6C63FF]">15+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#FF6584]">8+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Certs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#00D4AA]">10+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Tech</div>
            </div>
          </div>
        </div>

        {/* Right – Content */}
        <div className="space-y-10">
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              I'm a passionate Software Engineering undergraduate at <strong>London Metropolitan University</strong> with a strong focus on modern full-stack development and Robotic Process Automation (RPA).
            </p>
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              As a former Intern Junior RPA Developer at <strong>Innobot Health</strong>, I worked on real-world healthcare automation challenges. My academic and personal projects have deepened my expertise in building efficient, scalable, and user-centric applications.
            </p>
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              I love turning complex problems into clean, maintainable solutions — whether it's elegant web experiences or intelligent automation workflows.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {highlights.map((item) => (
              <div
                key={item.name}
                className="group bg-white dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:border-[#6C63FF]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={item.icon}
                  alt=""
                  className="w-8 h-8 mb-4 opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-[#6C63FF] transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Tools */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
              Tools & Technologies I Work With
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {tools.map((tool, i) => (
                <div
                  key={tool.name}
                  className={`group relative px-4 py-2 rounded-full border border-transparent overflow-hidden hover:scale-105 transition-all duration-300 bg-gradient-to-r ${
                    tool.color === 'blue'
                      ? 'from-blue-50 to-blue-100 dark:from-blue-950/40 dark:to-blue-900/40'
                      : tool.color === 'purple'
                      ? 'from-purple-50 to-purple-100 dark:from-purple-950/40 dark:to-purple-900/40'
                      : tool.color === 'green'
                      ? 'from-green-50 to-green-100 dark:from-green-950/40 dark:to-green-900/40'
                      : 'from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF]/10 to-[#FF6584]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <span className="relative z-10 text-sm font-medium text-gray-800 dark:text-gray-200">
                    {tool.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}