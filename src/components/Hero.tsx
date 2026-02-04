import { useTypingText } from "../hooks/useTypingText";

export function Hero() {
  const tagline = useTypingText([
    "Building scalable web apps with Angular & Springboot",
    "Creating elegant solutions for complex problems",
    "Turning ideas into reality with code"
  ]);

  {/* const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };*/}
  

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/50 to-purple-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 px-4 pt-16 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 dark:bg-purple-900/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-300 dark:bg-indigo-900/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 dark:bg-pink-900/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-1 shadow-2xl shadow-indigo-500/20 dark:shadow-indigo-500/40">
              <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center border-4 border-white dark:border-slate-800">
                <span className="text-5xl font-bold bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  IM
                </span>
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full border-4 border-white dark:border-slate-950 flex items-center justify-center shadow-lg">
              <div className="w-3 h-3 bg-white rounded-full animate-ping" />
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
          Hi, I'm <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Ilias MAGHRAOUI</span>
        </h1>
        <p className="text-xl md:text-2xl text-indigo-600 dark:text-indigo-400 font-semibold mb-6">
          FullStack Developer
        </p>

        <div className="h-8 mb-10">
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-mono">
            <span className="text-indigo-500 dark:text-indigo-400">&gt;</span> {tagline}
            <span className="animate-pulse text-indigo-500 dark:text-indigo-400">|</span>
          </p>
        </div>

        {/*
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            onClick={() => scrollToSection("projects")}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300 border-0"
          >
            View My Work
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            onClick={() => scrollToSection("contact")}
            variant="outline"
            className="border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-900 px-8 py-6 text-lg rounded-full hover:scale-105 transition-all duration-300"
          >
            Get in Touch
          </Button>
        </div>
        */}
        <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="dark:text-slate-300">Java/Springboot Developer</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
            <span className="dark:text-slate-300">Angular Developer</span>
          </div>
        </div>
      </div>
    </section>
  );
}