import { ContentProvider } from './contexts/ContentContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Publications from './components/Publications/Publications';
import Projects from './components/Projects/Projects';
import Blog from './components/Blog/Blog';
import Teaching from './components/Teaching/Teaching';
import Footer from './components/Footer/Footer';
import './App.css';

export default function App() {
  return (
    <ContentProvider>
      <Navbar />
      <main className="wrap">
        <Hero />
        <Publications />
        <Projects />
        <Blog />
        <Teaching />
      </main>
      <Footer />
    </ContentProvider>
  );
}
