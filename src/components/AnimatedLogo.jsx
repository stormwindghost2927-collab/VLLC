import { useEffect, useState } from "react";

export function AnimatedLogo({ size = 48 }) {
  const [visible, setVisible] = useState([]);

  useEffect(() => {
    setVisible([]);
    const timers = [];
    for (let i = 0; i < 9; i++) {
      timers.push(
        setTimeout(() => setVisible((p) => [...p, i]), 80 + i * 130)
      );
    }
    return () => timers.forEach(clearTimeout);
  }, []);

  const show = (id) => visible.includes(id);

  const partStyle = (id) => ({
    opacity: show(id) ? 1 : 0,
    transform: show(id) ? "scale(1) rotate(0deg)" : "scale(0.5) rotate(-15deg)",
    transition: "opacity 0.5s cubic-bezier(0.16,1,0.3,1), transform 0.55s cubic-bezier(0.16,1,0.3,1)",
    transformOrigin: "50px 50px",
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Virtuosos Logo"
      style={{ filter: "drop-shadow(1px 2px 6px hsl(174 60% 30% / 0.3))" }}
    >
      <defs>
        <clipPath id="vHex">
          <polygon points="50,2 95,27 95,73 50,98 5,73 5,27" />
        </clipPath>
      </defs>

      <g clipPath="url(#vHex)">
        <polygon points="2,0 10,0 36,100 28,100" fill="hsl(174 25% 82%)" style={partStyle(7)} />
        <polygon points="13,0 21,0 47,100 39,100" fill="hsl(174 32% 74%)" style={partStyle(8)} />
        <polygon points="24,0 32,0 58,100 50,100" fill="hsl(174 42% 62%)" style={partStyle(0)} />
        <polygon points="35,0 43,0 69,100 61,100" fill="hsl(174 55% 50%)" style={partStyle(1)} />
        <polygon points="22,73 50,98 78,73 50,73" fill="hsl(170 22% 86%)" style={partStyle(5)} />
        <polygon points="65,0 73,0 47,100 39,100" fill="hsl(174 72% 40%)" style={partStyle(2)} />
        <polygon points="76,0 84,0 58,100 50,100" fill="hsl(174 88% 35%)" style={partStyle(3)} />
        <polygon points="87,0 95,0 69,100 61,100" fill="hsl(174 95% 32%)" style={partStyle(4)} />
        <polygon points="98,0 106,0 80,100 72,100" fill="hsl(174 100% 29%)" style={partStyle(6)} />
      </g>
    </svg>
  );
}
