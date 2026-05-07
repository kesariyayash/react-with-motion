import { BrowserRouter, Routes, Route } from "react-router-dom";
import Simpleanimations from "./components/simpleanimations";
import Scrollinganimations from "./components/scrollinganimation";
import Variantsandstagger from "./components/variantsandstagger";
import Cards from "./components/layout-cards";
import Animatedtext from "./components/animatedtext";
import Animationsequences from "./components/animationsequences";
import Landingpage from "./components/landingpage";
import Subscribe from "./components/subscribe";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/simple" element={<Simpleanimations />} />
        <Route path="/scrolling" element={<Scrollinganimations />} />
        <Route path="/variants" element={<Variantsandstagger />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/animatedtext" element={<Animatedtext />} />
        <Route path="/sequences" element={<Animationsequences />} />
        <Route path="/subscribe" element={<Subscribe />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
