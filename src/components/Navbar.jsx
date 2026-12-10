import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

function Navbar({ user, sidebarOpen, onToggleSidebar }) {
    if (!user) {
        return null;
    }

    return (
        <header className="navbar-wrap">
            <nav className="navbar">
                <div className="navbar-left">
                    <button
                        type="button"
                        className={`burger-btn ${sidebarOpen ? "is-open" : ""}`}
                        onClick={onToggleSidebar}
                        aria-expanded={sidebarOpen}
                        aria-controls="app-sidebar"
                        aria-label="Toggle navigation sidebar"
                    >
                        <span className="burger-lines" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </span>
                    </button>

                    <Link to="/" className="brand-link">
                        <BrandLogo size={36} subtitle="Community Portal" />
                    </Link>
                </div>

                <div className="nav-actions">
                    <span className="user-badge">
                        {user.name} <span className="role-tag">{user.role}</span>
                    </span>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
