export default function Footer() {
    return (
        <div className="mt-20 bg-gradient-to-b from-purple-50 to-white dark:from-gray-800 dark:to-gray-900 pt-10">
            <div className="text-center">
                <a href="/">
  <div className="flex items-center justify-center gap-3 mb-5">  {/* gap ටිකක් වැඩි කළා */}
    <div className="relative w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shadow-lg shadow-purple-500/30 ring-2 ring-purple-400/40 dark:ring-purple-600/50">
      <img
        src="/assets/user-image.jpeg"          // ← මෙතන ඔයාගේ photo path එක දාන්න (public folder එකේ තියෙන)
        alt="Kavishka Malshaka"
        className="w-full h-full object-cover"
      />
      {/* Optional: hover කරද්දි subtle overlay එකක් */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-500/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    
    <span className="text-2xl md:text-3xl font-Ovo font-bold text-gray-800 dark:text-gray-100">
      Kavishka Malshaka
    </span>
  </div>
</a>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-8">
                    <div className="flex items-center gap-2">
                        <img src="/assets/mail_icon.png" alt="" className="w-5 dark:hidden" />
                        <img src="/assets/mail_icon_dark.png" alt="" className="w-5 hidden dark:block" />
                        <a href="mailto:kavishka.blog@gmail.com" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                            kavishka.blog@gmail.com
                        </a>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <img src="/assets/9776798.png" alt="" className="w-5 dark:hidden" />
                        <img src="/assets/9776798.png" alt="" className="w-5 hidden dark:block" />
                        <span>Gampaha/Asgiriya, Sri Lanka</span>
                    </div>
                </div>
            </div>
            
            <div className="text-center sm:flex items-center justify-between border-t border-gray-300 mx-[10%] mt-12 py-6">
                <p className="text-gray-600 dark:text-white/70">
                    © {new Date().getFullYear()} D.D. Kavishka Malshaka Gimhan • SE Undergraduate & RPA Developer • All rights reserved.
                </p>
                <ul className="flex items-center gap-6 justify-center mt-4 sm:mt-0">
                    <li>
                        <a target='_blank' rel="noopener noreferrer" href="https://github.com/Kavishka18" 
                           className="text-gray-600 dark:text-white/70 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                            GitHub
                        </a>
                    </li>
                    <li>
                        <a target='_blank' rel="noopener noreferrer" href="https://linkedin.com/in/kavishkamalshaka" 
                           className="text-gray-600 dark:text-white/70 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                            LinkedIn
                        </a>
                    </li>
                    <li>
                        <a target='_blank' rel="noopener noreferrer" href="https://twitter.com/kavishkamalshaka" 
                           className="text-gray-600 dark:text-white/70 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                            Twitter
                        </a>
                    </li>
                </ul>
            </div>
            
            <div className="text-center mt-8 pb-6">
                <p className="text-gray-500 dark:text-white/50 text-sm">
                    Built with Next.js & Tailwind CSS • Modern & Responsive Design • Optimized for Performance
                </p>
            </div>
        </div>
    )
}