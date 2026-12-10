import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

function Footer({ user }) {
    return (
        <footer className="app-footer">
            <div className="footer-inner">
                <div className="footer-brand">
                    <BrandLogo size={28} subtitle="Smart Living" />
                </div>

                {user && (
                    <nav className="footer-links" aria-label="Footer navigation">
                        <Link to="/">Dashboard</Link>
                        {user.role === "admin" && <Link to="/residents">Residents</Link>}
                        <Link to="/maintenance">Maintenance</Link>
                        <Link to="/notices">Notices</Link>
                        <Link to="/facilities">Facilities</Link>
                    </nav>
                )}

                <div className="footer-meta">
                    <span>Sunset Vista Residences</span>
                    <span className="footer-dot" aria-hidden="true">•</span>
                    <span>© 2026 ApartmentHub</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
