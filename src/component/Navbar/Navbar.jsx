

import "./style.css";
import { Link } from "react-router-dom";

export default function Navbar(){
return(
<>

<div className="main">
<div className="navbar">

<div className="logo">
    <h2>Logo</h2>
</div>

<div className="nav">
    <ul className="navlist">
<li className="navlink">
    <Link to="/">
    Home
    </Link>

    </li>
<li className="navlink">
  <Link to="/cart-page">
    Cart
    </Link>

</li>


    </ul>
</div>

</div>

</div>





</> 
)
}
