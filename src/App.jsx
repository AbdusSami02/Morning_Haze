import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Home from "./components/home";
import Menu from "./components/menu";
import Location from "./components/location";
import Contect from "./components/contect";
import Footer from "./components/footer";
const App = () => {
  return (
<>
      <div className="relative  h-screen  bg-[#F1F0E4]">
  <div className="relative z-10">
    <Navbar />
    <Hero />
  </div>
</div>
<div>
  < Home />
  < Menu />
  < Location />
  < Contect />
</div>
<div>
  < Footer />
</div>
</>
  );
};

export default App;