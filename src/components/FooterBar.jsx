import footerImg from "../assets/footer.png";

export default function FooterBar() {
    return (
        <div className="footer-bar">
            <h2>FooterBar</h2>
            <img src={footerImg} alt="footer background" style={{ height: 80 }} />
        </div>
    );
}
