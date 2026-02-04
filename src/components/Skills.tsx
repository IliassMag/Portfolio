import { Zap, Layers, Terminal } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Layers,
    color: "from-blue-500 to-cyan-500",
    skills: ["Angular", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "Backend",
    icon: Terminal,
    color: "from-green-500 to-emerald-500",
    skills: ["Java", "Springboot", "PostgreSQL", "MySql", "MongoDB", "REST APIs"]
  },
  {
    title: "DevOps & Tools",
    icon: Zap,
    color: "from-orange-500 to-amber-500",
    skills: ["Git", "Docker", "CI/CD"]
  }
];

export function Skills() {
  return (
     <section id="skills" className="py-24 bg-white dark:bg-slate-900 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium mb-4 border border-indigo-200 dark:border-indigo-800">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building robust, scalable enterprise applications.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-6">
                <category.icon className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}