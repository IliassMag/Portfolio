import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { Button } from "../components/ui/button";

const footerLinks = {
  Company: [
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  Resources: [
    { name: "GitHub", href: "https://github.com/IliassMag" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/imaghraoui/" },
  ]
};

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com/IliassMag" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/imaghraoui/" },
  { name: "Email", icon: Mail, href: "mailto:maghraoui.iliass@gmail.com" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-white">Ilias MAGHRAOUI</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-sm">
              FullStack Developer passionate about building beautiful, functional, and user-centered digital experiences.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-slate-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-colors duration-300 group"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-indigo-400 transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm flex items-center gap-1">
            © 2026 Ilias Maghraoui.
          </p>
          <Button
            onClick={scrollToTop}
            variant="ghost"
            size="sm"
            className="text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <ArrowUp className="w-4 h-4 mr-2" />
            Back to top
          </Button>
        </div>
      </div>
    </footer>
  );
}