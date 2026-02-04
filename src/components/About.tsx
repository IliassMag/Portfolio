import { Code, Zap, Users} from "lucide-react";

const stats = [
  { icon: Code, label: "Years Experience", value: "5+" },
  { icon: Zap, label: "Projects Completed", value: "10+" },
  { icon: Users, label: "Happy Clients", value: "8+" }
];

export function About() {
  return (
     <section id="about" className="py-24 bg-white dark:bg-slate-900 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium mb-4 border border-indigo-200 dark:border-indigo-800">
              About Me
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              Information Technology <span className="text-indigo-600 dark:text-indigo-400">Engineer</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              I am an Information Technology Engineer with over 5 years of experience, specialized in backend development and the design of robust, high-performance applications. My expertise is built around the Java ecosystem, particularly Spring, combined with Angular for building scalable and maintainable full-stack solutions.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Through an international professional background, I have developed a strong ability to adapt technical solutions to complex and demanding environments, while respecting performance, security, and scalability constraints. I value clean architecture, best practices, and continuous improvement in every project I work on.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Known for being rigorous, collaborative, and results-driven, I thrive in cross-functional teams and contribute effectively to efficient project delivery, from design to production. This portfolio showcases selected projects, technical skills, and real-world solutions that reflect my commitment to quality and engineering excellence.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <span className="font-medium">Available for freelance</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                <span className="font-medium">Open to full-time</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 dark:border-slate-700 group"
              >
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}