import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import Hero from "../components/Home_Pages/Hero";
import Stats from "../components/Home_Pages/Stats";
import Featured from "../components/Home_Pages/Featured";
import Services from "../components/Home_Pages/Services";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Featured />
      <Services />
      <Footer />
    </>
  );
};

export default Home;