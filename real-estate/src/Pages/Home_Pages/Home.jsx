import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import Hero from "./Hero";
import Stats from "./Stats";
import Featured from "./Featured";
import Services from "./Services";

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