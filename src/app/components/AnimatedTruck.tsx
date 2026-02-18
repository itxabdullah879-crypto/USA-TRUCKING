export function AnimatedTruck() {
    return (
        <div
            className="fixed bottom-4 left-0 pointer-events-none z-50 w-full overflow-hidden h-16"
        >
            <div className="animate-truck inline-block">
                <svg
                    viewBox="0 0 100 40"
                    className="h-12 w-auto fill-current text-[#1E40AF]"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Semi-Trailer */}
                    <rect x="5" y="10" width="60" height="20" rx="1" />
                    {/* Cab (Tractor) */}
                    <path d="M65 15 L80 15 L85 20 L85 30 L65 30 Z" />
                    {/* Interior detail */}
                    <rect x="70" y="18" width="8" height="6" fill="white" opacity="0.4" />
                    {/* Wheels */}
                    <circle cx="15" cy="32" r="3" fill="#0F172A" />
                    <circle cx="22" cy="32" r="3" fill="#0F172A" />
                    <circle cx="55" cy="32" r="3" fill="#0F172A" />
                    <circle cx="70" cy="32" r="3" fill="#0F172A" />
                    <circle cx="78" cy="32" r="3" fill="#0F172A" />
                </svg>
            </div>
        </div>
    );
}
