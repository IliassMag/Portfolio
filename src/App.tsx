import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { NavDots } from "./components/NavDots";
import { ThemeProvider, useTheme } from "./utils/theme"; // Import works for .tsx

function AppContent() {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen bg-background text-foreground transition-colors duration-300 ${theme === 'dark' ? 'dark' : ''}`}>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        {/* <Projects /> */}
        <Contact />
      </main>
      <Footer />
      <NavDots />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
      <AppContent />
    </ThemeProvider>
  );
}

export default App;