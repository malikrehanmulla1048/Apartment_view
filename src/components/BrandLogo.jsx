function BrandLogo({ size = 38, showText = true, subtitle = "" }) {
    return (
        <div className="brand-logo">
            <svg
                width={size}
                height={size}
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="brand-mark"
            >
                <defs>
                    <linearGradient id="ahBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#234ca1" />
                        <stop offset="100%" stopColor="#0f2350" />
                    </linearGradient>
                    <linearGradient id="ahGold" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ffd77a" />
                        <stop offset="100%" stopColor="#f5b82e" />
                    </linearGradient>
                </defs>
                <rect width="64" height="64" rx="16" fill="url(#ahBg)" />
                <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#f5b82e" strokeOpacity="0.4" strokeWidth="1.5" />
                <path d="M14 50V26L25 21V50H14Z" fill="#ffffff" fillOpacity="0.92" />
                <path d="M25 50V15L41 11V50H25Z" fill="url(#ahGold)" />
                <path d="M41 50V24L50 27V50H41Z" fill="#ffffff" fillOpacity="0.85" />
                <rect x="29" y="19" width="3.5" height="4" rx="0.8" fill="#173675" />
                <rect x="34.5" y="18" width="3.5" height="4" rx="0.8" fill="#173675" />
                <rect x="29" y="26.5" width="3.5" height="4" rx="0.8" fill="#173675" />
                <rect x="34.5" y="26" width="3.5" height="4" rx="0.8" fill="#173675" />
                <rect x="29" y="34" width="3.5" height="4" rx="0.8" fill="#173675" />
                <rect x="34.5" y="34" width="3.5" height="4" rx="0.8" fill="#173675" />
                <rect x="17.5" y="29" width="3.5" height="3.5" rx="0.7" fill="#173675" fillOpacity="0.75" />
                <rect x="17.5" y="36" width="3.5" height="3.5" rx="0.7" fill="#173675" fillOpacity="0.75" />
                <rect x="44" y="31" width="3" height="3.5" rx="0.7" fill="#173675" fillOpacity="0.75" />
                <rect x="44" y="38" width="3" height="3.5" rx="0.7" fill="#173675" fillOpacity="0.75" />
                <rect x="30.5" y="42.5" width="5" height="7.5" rx="1.5" fill="#173675" />
                <rect x="11" y="49.5" width="42" height="2.5" rx="1.25" fill="#f5b82e" />
            </svg>

            {showText && (
                <div className="brand-text">
                    <span className="brand-title">ApartmentHub</span>
                    {subtitle && <span className="brand-subtitle">{subtitle}</span>}
                </div>
            )}
        </div>
    );
}

export default BrandLogo;
