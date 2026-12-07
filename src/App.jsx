import LanguageProvider from './i18n/LanguageProvider';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import Projects from './sections/Projects';
import About from './sections/About';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

export default function App() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Projects />
        <About />
        <Experience />
      </main>
      <Contact />
    </LanguageProvider>
  );
}
