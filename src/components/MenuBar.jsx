import menuImg from "../assets/menu.png";

export default function MenuBar() {
    return (
        <div className="menu-bar">
            <h2>MenuBar</h2>
            <img src={menuImg} alt="menu" style={{ height: 80 }} />
        </div>
    );
}
