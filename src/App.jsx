import Home from "./component/Home/home";
import Navbar from "./component/Navbar/Navbar";
import Cartpage from "./component/Shop/cartpage";

import { Routes, Route } from "react-router-dom";
import Hero from "./component/Hero/Hero"
import Saba from "./component/Saba/Saba";



function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart-page" element={<Cartpage />} />

        
        <Route path="hero" element={<Hero/>}/>
        <Route path="hero" element={<Saba/>}/>

      </Routes>
    </>
  );
}

export default App;