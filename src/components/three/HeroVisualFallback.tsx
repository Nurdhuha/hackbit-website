export default function HeroVisualFallback() {
    const strands = [-0.42, -0.28, -0.14, 0, 0.14, 0.28, 0.42];

    return (
        <div className="relative w-full h-full flex items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 420 420" className="w-full h-full max-w-[360px]" fill="none">
                <defs>
                    <linearGradient id="vFilterGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a1a1aa" stopOpacity="0.15" />
                        <stop offset="42%" stopColor="#f4f4f5" stopOpacity="0.45" />
                        <stop offset="50%" stopColor="#76fd0f" stopOpacity="0.95" />
                        <stop offset="85%" stopColor="#76fd0f" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#76fd0f" stopOpacity="0.08" />
                    </linearGradient>
                </defs>

                {strands.map((n, i) => {
                    const topX = 210 + n * 280 + (i % 2 === 0 ? 32 : -28);
                    const ctrlX1 = 210 + (i % 2 === 0 ? -90 : 90);
                    const laneX = 210 + n * 108;
                    const isHero = i === 1 || i === 3 || i === 5;
                    return (
                        <path
                            key={i}
                            d={`M ${topX} 24 C ${ctrlX1} 118, ${laneX + (i % 2 === 0 ? 38 : -38)} 168, ${laneX} 214 L ${laneX} 396`}
                            stroke="url(#vFilterGrad)"
                            strokeWidth={isHero ? 1.8 : 0.9}
                            strokeLinecap="round"
                        />
                    );
                })}

                <line x1="76" y1="210" x2="344" y2="210" stroke="#76fd0f" strokeWidth="1.25" strokeOpacity="0.7" />
                <line x1="88" y1="204" x2="88" y2="216" stroke="#76fd0f" strokeWidth="1.4" strokeOpacity="0.6" />
                <line x1="332" y1="204" x2="332" y2="216" stroke="#76fd0f" strokeWidth="1.4" strokeOpacity="0.6" />
                <circle cx="210" cy="210" r="5" fill="#08090c" stroke="#76fd0f" strokeWidth="1.75" />
            </svg>
        </div>
    );
}
