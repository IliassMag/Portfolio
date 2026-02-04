import { ExternalLink, Github, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageColor: string;
  featured?: boolean;
}

export function ProjectCard({ title, description, techStack, liveUrl, githubUrl, imageColor, featured }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 group">
      {/* Thumbnail */}
      <div className={`h-52 ${imageColor} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <span className="text-4xl font-bold text-white/90">{title[0]}</span>
          </div>
        </div>
        {featured && (
          <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 shadow-lg border border-indigo-100 dark:border-indigo-800">
            <Star className="w-3 h-3 fill-current" />
            Featured
          </div>
        )}
      </div>

      <CardHeader className="pb-4">
        <CardTitle className="text-2xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {title}
        </CardTitle>
        <CardDescription className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-4">
        <div className="flex flex-wrap gap-2">
          {techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors border border-transparent dark:border-slate-600"
            >
              {tech}
            </span>
          ))}
          {techStack.length > 4 && (
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-500 rounded-full text-xs font-medium">
              +{techStack.length - 4}
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter className="gap-3 pt-0">
        {liveUrl && (
          <Button asChild className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20">
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </Button>
        )}
        {githubUrl && (
          <Button asChild variant="outline" className="flex-1 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-700">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              Code
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}