

import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import Skills from "./Skills";
import ProjectSection from "./ProjectSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";


function Home() {
  return (
    <div className="bg-[hsl(var(--color-background))] text-[hsl(var(--color-foreground))] min-h-screen transition-colors duration-500">

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main>
        <HeroSection />
        <AboutSection />
        <Skills />
        <ProjectSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;









// import Theme from "./Theme";
// import ToggleTheme from "./ToggleTheme";


{/* Theme toggle button */}

      {/* <div className="p-4 flex justify-end">
        <Theme />
      </div> */}

      {/* <div className="p-4 flex justify-end">
        <ToggleTheme />
      </div> */}