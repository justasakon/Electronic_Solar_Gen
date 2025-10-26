import Navbar from "./Components/Navbar";
import ErrorBoundary from "./ErrorBoundary";
import Header from "./Components/Header";
import Achievement from "./Components/Achievement";
import About from "./Components/About";
import Services from "./Components/Services";
import Teams from "./Components/Teams";
import Project from "./Components/Project";
import ProjectNavigation from "./Components/Project/ProjectNavigation";
import Testimonials from "./Components/Testimonials";
import Faq from "./Components/Faq";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Product from "./Components/product";
import FileUploadComponents from "./Components/FileUplaodComponents/FileUplaodComponents.jsx"

function App() {
  return (
    <>
      <ErrorBoundary>
        <Navbar />
        <Header />
        <Achievement />
        <About />
        <Services />
        <Teams />
        <Project />
        <ProjectNavigation />
        <Testimonials />
        <Faq />
        <Product />
        <Contact />
        <Footer />
        <FileUploadComponents/>

        <div id="about"></div>
        <div id="services"></div>
        <div id="team"></div>
        <div id="project"></div>
        <div id="testimonial"></div>
        <div id="faq"></div>
        <div id="product"></div>
        <div id="contact"></div>
        <div id="FileUploadComponents"></div>
      </ErrorBoundary>
    </>
  );
}

export default App;