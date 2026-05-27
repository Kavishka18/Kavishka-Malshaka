'use client'
import { useEffect, useState } from 'react'

export default function Contact() {
    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        const hCaptcha = event.target.querySelector('textarea[name=h-captcha-response]').value;
        if (!hCaptcha) {
            event.preventDefault();
            setResult("Please complete the captcha verification");
            return
        }
        setResult("Sending your message...");
        const formData = new FormData(event.target);
        formData.append("access_key", "fdf74da1-b7a0-4bb0-a7d9-a722bea52325");
       
        const subject = event.target.querySelector('[name="custom_subject"]').value;
        formData.append("subject", `Portfolio Contact: ${subject}`);
        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            }).then((res) => res.json());
            if (res.success) {
                setResult("✅ Message sent successfully! I'll get back to you soon.");
                event.target.reset();
            } else {
                setResult("❌ Error sending message. Please try again or email me directly.");
            }
        } catch (error) {
            console.log("Error", error);
            setResult("❌ Network error. Please check your connection.");
        }
    };

    function CaptchaLoader() {
        const captchadiv = document.querySelectorAll('[data-captcha="true"]');
        if (captchadiv.length) {
            let lang = null;
            let onload = null;
            let render = null;
            captchadiv.forEach(function (item) {
                const sitekey = item.dataset.sitekey;
                lang = item.dataset.lang;
                onload = item.dataset.onload;
                render = item.dataset.render;
                if (!sitekey) {
                    item.dataset.sitekey = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
                }
            });
            let scriptSrc = "https://js.hcaptcha.com/1/api.js?recaptchacompat=off";
            if (lang) scriptSrc += `&hl=${lang}`;
            if (onload) scriptSrc += `&onload=${onload}`;
            if (render) scriptSrc += `&render=${render}`;
            var script = document.createElement("script");
            script.type = "text/javascript";
            script.async = true;
            script.defer = true;
            script.src = scriptSrc;
            document.body.appendChild(script);
        }
    }

    useEffect(() => {
        CaptchaLoader();
    }, []);

    return (
        <div id="contact" className="w-full px-5 sm:px-[8%] lg:px-[12%] py-16 md:py-20 scroll-mt-20 
            bg-gradient-to-b from-white via-purple-50/40 to-white 
            dark:from-gray-950 dark:via-gray-900/80 dark:to-gray-950
            transition-colors duration-500">

            <div className="text-center mb-10 md:mb-14">
                <h4 className="text-lg md:text-xl font-medium tracking-wide text-purple-600/90 dark:text-purple-400/90">
                    Connect with me
                </h4>
                <h2 className="mt-2 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Get In Touch
                </h2>
                <p className="mt-5 text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
                    Interested in collaborating or have questions about my work? Feel free to reach out! 
                    I'm always open to discussing new projects, opportunities, or just having a chat about technology.
                </p>
            </div>

            <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
                <input type="hidden" name="subject" value="Kavishka Malshaka - Portfolio Inquiry" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                        <input
                            type="text"
                            placeholder="Your Full Name"
                            className="w-full px-5 py-4 rounded-xl border border-gray-300/70 dark:border-gray-600/50 
                                bg-white/70 dark:bg-gray-800/40 backdrop-blur-sm 
                                focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 
                                outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                            required
                            name="name"
                        />
                    </div>
                    <div>
                        <input
                            type="email"
                            placeholder="Your Email Address"
                            className="w-full px-5 py-4 rounded-xl border border-gray-300/70 dark:border-gray-600/50 
                                bg-white/70 dark:bg-gray-800/40 backdrop-blur-sm 
                                focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 
                                outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                            required
                            name="email"
                        />
                    </div>
                </div>

                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Subject"
                        className="w-full px-5 py-4 rounded-xl border border-gray-300/70 dark:border-gray-600/50 
                            bg-white/70 dark:bg-gray-800/40 backdrop-blur-sm 
                            focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 
                            outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                        required
                        name="custom_subject"
                    />
                </div>

                <div className="mb-7">
                    <textarea
                        rows={7}
                        placeholder="Your Message..."
                        className="w-full px-5 py-4 rounded-xl border border-gray-300/70 dark:border-gray-600/50 
                            bg-white/70 dark:bg-gray-800/40 backdrop-blur-sm 
                            focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 
                            outline-none transition-all duration-300 shadow-sm hover:shadow-md resize-y min-h-[140px]"
                        required
                        name="message"
                    />
                </div>

                <div className="h-captcha mb-8 flex justify-center" data-captcha="true" />

                <button
                    type="submit"
                    className="group relative py-3.5 px-10 w-full sm:w-auto mx-auto 
                        bg-gradient-to-r from-purple-600 to-pink-500 
                        hover:from-purple-700 hover:to-pink-600 
                        dark:from-purple-700 dark:to-pink-600 dark:hover:from-purple-800 dark:hover:to-pink-700
                        text-white font-medium text-lg rounded-full 
                        shadow-lg shadow-purple-500/25 hover:shadow-purple-600/40 
                        transition-all duration-400 transform hover:-translate-y-0.5 active:scale-95
                        flex items-center justify-center gap-3"
                >
                    Send Message
                    <img 
                        src="/assets/right-arrow-white.png" 
                        alt="" 
                        className="w-5 opacity-90 group-hover:translate-x-1 transition-transform"
                    />
                </button>

                <p className={`mt-6 text-center font-medium text-base tracking-wide
                    ${result.includes('✅') ? 'text-green-600 dark:text-green-400' : 
                      result.includes('❌') ? 'text-red-600 dark:text-red-400' : 
                      'text-purple-700 dark:text-purple-300'}`}>
                    {result || " "}
                </p>
            </form>

            <div className="max-w-2xl mx-auto mt-16 pt-10 border-t border-gray-200/70 dark:border-gray-700/50">
                <h3 className="text-center text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-8">
                    Other Ways to Connect
                </h3>
                <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                    <a href="mailto:kavishka.blog@gmail.com" 
                       className="group flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                        <div className="p-2.5 rounded-full bg-gray-100/80 dark:bg-gray-800/50 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30 transition-colors">
                            <img src="/assets/mail_icon.png" alt="" className="w-6 dark:hidden" />
                            <img src="/assets/mail_icon_dark.png" alt="" className="w-6 hidden dark:block" />
                        </div>
                        kavishka.blog@gmail.com
                    </a>

                    <a href="https://github.com/Kavishka18" target="_blank" rel="noopener noreferrer"
                       className="group flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                        <div className="p-2.5 rounded-full bg-gray-100/80 dark:bg-gray-800/50 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30 transition-colors">
                            <img src="/assets/github.svg" alt="GitHub" className="w-6" />
                        </div>
                        GitHub
                    </a>

                    <a href="https://linkedin.com/in/kavishkamalshaka" target="_blank" rel="noopener noreferrer"
                       className="group flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                        <div className="p-2.5 rounded-full bg-gray-100/80 dark:bg-gray-800/50 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30 transition-colors">
                            <img src="/assets/link.png" alt="LinkedIn" className="w-6" />
                        </div>
                        LinkedIn
                    </a>
                </div>
            </div>
        </div>
    )
}