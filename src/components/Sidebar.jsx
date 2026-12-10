import { NavLink, useNavigate } from "react-router-dom";

function NavIcon({ name }) {
    const common = {
        width: 19,
        height: 19,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true"
    };

    switch (name) {
        case "dashboard":
            return (
                <svg {...common}>
                    <rect x="3" y="3" width="7" height="9" rx="2" />
                    <rect x="14" y="3" width="7" height="5" rx="2" />
                    <rect x="14" y="12" width="7" height="9" rx="2" />
                    <rect x="3" y="16" width="7" height="5" rx="2" />
                </svg>
            );
        case "residents":
            return (
                <svg {...common}>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            );
        case "maintenance":
            return (
                <svg {...common}>
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
            );
        case "notices":
            return (
                <svg {...common}>
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
            );
        case "facilities":
            return (
                <svg {...common}>
                    <path d="M2 18c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" />
                    <path d="M2 14c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" />
                    <path d="M6 10V5a2 2 0 0 1 4 0v5" />
                    <path d="M14 10V5a2 2 0 0 1 4 0v5" />
                </svg>
            );
        case "logout":
            return (
                <svg {...common}>
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
            );
        default:
            return null;
    }
}

function Sidebar({ user, collapsed, mobileOpen, onCloseMobile, onLogout }) {
    const navigate = useNavigate();

    if (!user) {
        return null;
    }

    const navItems = [
        { to: "/", label: "Dashboard", icon: "dashboard", end: true },
        ...(user.role === "admin"
            ? [{ to: "/residents", label: "Residents", icon: "residents" }]
            : []),
        { to: "/maintenance", label: "Maintenance", icon: "maintenance" },
        { to: "/notices", label: "Notices", icon: "notices" },
        { to: "/facilities", label: "Facilities", icon: "facilities" }
    ];

    function handleLogout() {
        onCloseMobile();
        onLogout();
        navigate("/login", { replace: true });
    }

    return (
        <>
            {mobileOpen && (
                <div
                    className="sidebar-backdrop"
                    onClick={onCloseMobile}
                    aria-hidden="true"
                />
            )}

            <aside
                id="app-sidebar"
                className={`sidebar ${collapsed ? "is-collapsed" : ""} ${mobileOpen ? "is-mobile-open" : ""}`}
                aria-label="Primary navigation"
            >
                <div className="sidebar-nav">
                    {navItems.map(item => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            title={item.label}
                            onClick={onCloseMobile}
                            className={({ isActive }) =>
                                `sidebar-btn ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="sidebar-icon">
                                <NavIcon name={item.icon} />
                            </span>
                            <span className="sidebar-label">{item.label}</span>
                        </NavLink>
                    ))}
                </div>

                <div className="sidebar-footer">
                    <button
                        type="button"
                        className="sidebar-logout-btn"
                        title="Logout"
                        onClick={handleLogout}
                    >
                        <span className="sidebar-icon">
                            <NavIcon name="logout" />
                        </span>
                        <span className="sidebar-label">Logout</span>
                    </button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
