import { ProjectCard } from "./ProjectCard";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store with real-time inventory, secure payments via Stripe, and a comprehensive admin dashboard for order management.",
    techStack: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    imageColor: "bg-gradient-to-br from-emerald-500 to-teal-600",
    featured: true
  },
  {
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates, drag-and-drop task boards, team chat, and advanced analytics.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io", "Prisma"],
    liveUrl: "#",
    githubUrl: "#",
    imageColor: "bg-gradient-to-br from-blue-500 to-indigo-600",
    featured: true
  },
  {
    title: "Analytics Dashboard",
    description: "Data visualization platform with interactive charts, custom report generation, and automated insights for business intelligence.",
    techStack: ["React", "D3.js", "Express", "MongoDB", "Python"],
    liveUrl: "#",
    githubUrl: "#",
    imageColor: "bg-gradient-to-br from-purple-500 to-pink-600"
  },
  {
    title: "Social Media App",
    description: "Modern social platform with posts, stories, comments, real-time messaging, and content recommendation algorithms.",
    techStack: ["React Native", "Firebase", "Redux", "Expo", "Node.js"],
    liveUrl: "#",
    githubUrl: "#",
    imageColor: "bg-gradient-to-br from-orange-500 to-red-600"
  },
  {
    title: "AI Writing Assistant",
    description: "Smart writing tool powered by GPT-4, featuring grammar checking, tone adjustment, and content generation capabilities.",
    techStack: ["Next.js", "OpenAI API", "Tailwind", "Vercel", "Edge Functions"],
    liveUrl: "#",
    githubUrl: "#",
    imageColor: "bg-gradient-to-br from-cyan-500 to-blue-600"
  },
  {
    title: "Real Estate Platform",
    description: "Property listing website with virtual tours, mortgage calculators, and agent contact forms with map integration.",
    techStack: ["Vue.js", "Laravel", "MySQL", "Mapbox", "AWS S3"],
    liveUrl: "#",
    githubUrl: "#",
    imageColor: "bg-gradient-to-br from-amber-500 to-orange-600"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-900 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium mb-4 border border-indigo-200 dark:border-indigo-800">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A selection of my recent work, side projects, and contributions to open source
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}