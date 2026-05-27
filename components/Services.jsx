export default function Services() {
  const services = [
    {
      name: 'Full-Stack Web Development',
      icon: '/assets/web-icon.png',
      description: 'Building responsive, modern web applications using ASP.NET Core MVC, React.js, Next.js, and PHP with MySQL/SQL Server databases.',
    },
    {
      name: 'RPA Automation Solutions',
      icon: '/assets/rpa 2.png',
      description: 'Developing robotic process automation solutions using UiPath and Automation Anywhere to streamline business processes and improve efficiency.',
    },
    {
      name: 'Database Design & Management',
      icon: '/assets/db.png',
      description: 'Designing and implementing robust database systems with SQL Server, MySQL, and PhpMyAdmin for optimal data management.',
    },
    {
      name: 'Desktop Application Development',
      icon: '/assets/cc.png',
      description: 'Creating Windows desktop applications using C# .NET Framework with features like user management, reporting, and system configuration.',
    },
    {
      name: 'API Integration',
      icon: '/assets/api.png',
      description: 'Integrating third-party APIs like Stripe Payment Gateway, QR code generation, and other web services into applications.',
    },
    {
      name: 'AI & Chatbot Development',
      icon: '/assets/cb.jpg',
      description: 'Building intelligent chatbots using Python, NLP, and machine learning to provide automated customer support and information services.',
    },
  ];

  return (
    <section id="services" className="w-full px-6 sm:px-10 lg:px-[12%] py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900/70 scroll-mt-20">
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
        <span className="inline-block px-5 py-2 bg-gradient-to-r from-[#6C63FF]/15 to-[#FF6584]/15 text-[#6C63FF] rounded-full text-sm font-semibold tracking-wider uppercase mb-4">
          My Expertise
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white tracking-tight">
          Services I Provide
        </h2>
        <p className="mt-5 text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
          As a Software Engineering Undergraduate and RPA Developer, I create innovative digital solutions that blend modern web technologies, automation, and intelligent systems to solve real-world challenges efficiently.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-9">
        {services.map((service) => (
          <div
            key={service.name}
            className="group relative bg-white dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200/60 dark:border-gray-700/50 rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
          >
            {/* Subtle gradient border on hover */}
            <div className="absolute inset-0 border-2 border-transparent rounded-2xl bg-gradient-to-r from-[#6C63FF]/30 to-[#FF6584]/30 opacity-0 group-hover:opacity-100 -z-10 transition-opacity duration-500 scale-[1.02]"></div>

            {/* Icon */}
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#6C63FF]/10 to-[#FF6584]/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-md">
              <img
                src={service.icon}
                alt={service.name}
                className="w-9 h-9 object-contain"
              />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-[#6C63FF] dark:group-hover:text-[#A78BFA] transition-colors">
              {service.name}
            </h3>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 min-h-[90px]">
              {service.description}
            </p>

            {/* Learn more link (you can uncomment and add real anchors if needed) */}
            {/* <a
              href="#"
              className="inline-flex items-center gap-2 text-[#6C63FF] dark:text-[#A78BFA] font-medium hover:gap-3 transition-all duration-300"
            >
              Learn more
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a> */}
          </div>
        ))}
      </div>

      {/* Why Choose Me Section */}
      <div className="mt-20 md:mt-24 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-[#6C63FF]/5 to-[#FF6584]/5 dark:from-[#6C63FF]/10 dark:to-[#FF6584]/10 border border-[#6C63FF]/20 dark:border-[#6C63FF]/15 shadow-xl">
        <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Why Choose My Services?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {[
            { value: "10+", label: "Technologies Mastered", desc: "Deep expertise across modern stacks & tools" },
            { value: "15+", label: "Projects Completed", desc: "Production-ready solutions with real impact" },
            { value: "8+", label: "Certifications", desc: "Validated skills & continuous learning" },
          ].map((item, i) => (
            <div
              key={i}
              className="text-center group"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#FF6584] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                <span className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-md">
                  {item.value}
                </span>
              </div>
              <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
                {item.label}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}