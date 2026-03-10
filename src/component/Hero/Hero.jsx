
import img1 from "./motorcycle1-removebg-preview.png"
import img2 from "./hoverim.png"
import img3 from "./motorcycle1-removebg-preview.png"
import img4 from "./hoverimage4-removebg-preview.png"
import img5 from "./hoverimage4-removebg-preview.png"
import img6 from "./motorcycle2-removebg-preview.png"

import "./style.css";

function Hero() {
  return (
<>


    <div className="hero">
      

      <div className="hero-content">
        <h1>Ride into Adventure: Your Perfect Bike Awaits!</h1>
        <p>Find Your Ride, Feel the Thrill!</p>
        <button className="k1">Explore Bikes</button>
      </div>
    </div>


<div className="k2">
  <h1>Latest Items</h1>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique illum odio obcaecati</p>
</div>



<div className="card">
    <div className="one1">
  <div className="img-box">
    <img src={img1} className="img front" />
    <img src={img2} className="img back" />
  </div>
  <h3>Titan1</h3>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique illum odio obcaecati</p>
<h4>Price <span>$2000</span></h4>
  <div className="one">
<button>By NOw</button>
<button>Add Cart</button>
  </div>
  </div>



   <div className="one2">
  <div className="img-box2">
    <img src={img3} className="img front2" />
    <img src={img4} className="img back2" />
  </div>
  <h3>Titan2</h3>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique illum odio obcaecati</p>
<h4>Price <span>$5000</span></h4>
  <div className="one">
<button>By NOw</button>
<button>Add Cart</button>
  </div>
  </div>



   <div className="one3">
  <div className="img-box3">
    <img src={img5} className="img front3" />
    <img src={img6} className="img back3" />
  </div>
  <h3>Titan3</h3>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique illum odio obcaecati</p>
   <h4>Price <span>$1000</span></h4>
  <div className="one">
<button>By NOw</button>
<button>Add Cart</button>
  </div>
  </div>




</div>







</>





  );
}

export default Hero;
