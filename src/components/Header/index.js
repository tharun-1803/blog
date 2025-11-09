import {Link} from "react-router-dom"
import "./index.css"

const Header=()=>(
    <nav className="nav-container">
        <div className="logo-container">
            <img src="https://assets.ccbp.in/frontend/react-js/wave-logo-img.png" alt="wave" className="logo-image"/>
            <h1 className="heading">Wave</h1>
        </div>
        <ul className="header-list-container">
            <li>
                <Link to="/" className="items-heading">Home</Link>
            </li>
            <li>
                <Link to="/about" className="items-heading">About</Link>
            </li>
            <li>
                <Link to="/contact" className="items-heading">Contact</Link>
            </li> 
        </ul>
    </nav>
)

export default Header