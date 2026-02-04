import { useState, useEffect } from "react";

const sections = ["hero", "about", "skills", "contact"];

export function NavDots() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col gap-4 z-40">
      {sections.map((section) => (
        <button
          key={section}
          onClick={() => scrollTo(section)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            activeSection === section
              ? "bg-indigo-600 scale-125 shadow-[0_0_10px_rgba(79,70,229,0.5)]"
              : "bg-slate-300 dark:bg-slate-600 hover:bg-indigo-400"
          }`}
          aria-label={`Scroll to ${section}`}
        />
      ))}
    </nav>
  );
}