import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Posts from "./components/posts/Posts";
import Portfolio from "./components/portfolio/Portfolio";
import Footer from "./components/footer/Footer";
import { heroData } from "./data/heroData";
import { navLinks } from "./data/navbarData";
import { siteData } from "./data/siteData";
import { postsData } from "./data/postsData";
import { portfolioData } from "./data/projectData";

function App() {
  return (
    <>
      <Navbar logoText={siteData.logoText} links={navLinks} />
      <Hero {...heroData} />
      <Posts {...postsData} />
      <Portfolio {...portfolioData} />
      <Footer />
    </>
  );
}

export default App;
