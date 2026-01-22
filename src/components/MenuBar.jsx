import { NavLink } from "react-router-dom";
import menuImg from "../assets/menu.png";

export default function MenuBar() {
    return (
        <div className="menu-bar">
            <img src={menuImg} alt="menu" style={{ height: 80 }} />
            <nav>
                <NavLink to="/articles" style={{ margin: 10 }}>Articles</NavLink>
                <NavLink to="/categories" style={{ margin: 10 }}>Categories</NavLink>
                <NavLink to="/about" style={{ margin: 10 }}>About</NavLink>
            </nav>
        </div>
    );
}
