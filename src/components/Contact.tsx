import { Mail, User, Star } from "lucide-react";
import { Button } from "../components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-900 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <span className="inline-block px-4 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium mb-4 border border-indigo-200 dark:border-indigo-800">
          Get in Touch
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          Let's Work Together
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-12">
          Open to freelance and full-time opportunities. Feel free to reach out!
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 rounded-full shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300"
          >
            <a href="mailto:maghraoui.iliass@gmail.com" className="flex items-center gap-3">
              <Mail className="w-6 h-6" />
              <span className="text-lg">maghraoui.iliass@gmail.com</span>
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-800 px-6 py-6 rounded-full hover:scale-105 transition-all duration-300"
          >
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
              <User className="w-6 h-6" />
              <span className="text-lg">LinkedIn</span>
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-800 px-6 py-6 rounded-full hover:scale-105 transition-all duration-300"
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
              <Star className="w-6 h-6" />
              <span className="text-lg">GitHub</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}