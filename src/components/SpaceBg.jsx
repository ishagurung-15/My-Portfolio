const scatteredValue = (seed) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

function generateStars(count, seedBase, palette = ["#ffffff", "#ffffff", "#fffaf0", "#ffe9a3", "#f6d76a"]) {
  return Array.from({ length: count }).map((_, index) => {
    const colorIndex = Math.floor(scatteredValue(seedBase + index * 3) * palette.length);
    const color = palette[colorIndex];

    return {
      left: `${scatteredValue(seedBase + index * 4 + 1) * 100}%`,
      top: `${scatteredValue(seedBase + index * 4 + 2) * 100}%`,
      delay: `${scatteredValue(seedBase + index * 4 + 3) * 6}s`,
      duration: `${2 + scatteredValue(seedBase + index * 4 + 4) * 4}s`,
      color,
      glow: color === "#ffffff" || color === "#fffaf0" ? "rgba(255, 255, 255, 0.95)" : "rgba(246, 215, 106, 0.8)",
    };
  });
}

// Three depth layers - far stars are small/dim/slow, near stars are
// bigger/brighter/faster, giving the field a sense of depth.
const farStars = generateStars(300, 1000);
const midStars = generateStars(180, 6000);
const nearStars = generateStars(70, 11000);

// Occasional streaking meteors, confined to the upper portion of the sky.
const shootingStars = Array.from({ length: 6 }).map((_, index) => ({
  top: `${scatteredValue(20000 + index * 7) * 35}%`,
  left: `${scatteredValue(20000 + index * 11) * 70}%`,
  delay: `${index * 3.2 + scatteredValue(20000 + index * 13) * 3}s`,
}));

// Faint, blurred distant galaxies for extra depth in the far background.
const galaxies = [
  { top: "12%", left: "78%", size: 150, color: "rgba(150, 120, 220, 0.3)" },
  { top: "68%", left: "8%", size: 120, color: "rgba(100, 140, 230, 0.26)" },
  { top: "40%", left: "90%", size: 90, color: "rgba(220, 130, 175, 0.22)" },
  { top: "82%", left: "60%", size: 100, color: "rgba(130, 200, 210, 0.2)" },
];

function SpaceBg() {
  return (
    <div className="space-background">
      {/* Distant Milky Way band */}
      <div className="milky-way"></div>

      {/* Purple nebula */}
      <div className="nebula nebula-one"></div>
      <div className="nebula nebula-two"></div>
      <div className="nebula nebula-three"></div>

      {/* Distant smudges of light from other galaxies */}
      {galaxies.map((g, index) => (
        <div
          key={`galaxy-${index}`}
          className="galaxy"
          style={{
            top: g.top,
            left: g.left,
            width: `${g.size}px`,
            height: `${g.size}px`,
            background: `radial-gradient(circle, ${g.color}, transparent 70%)`,
          }}
        />
      ))}

      {/* Stars, layered by depth */}
      <div className="stars">
        {farStars.map((s, index) => (
          <span
            key={`far-${index}`}
            className="star star-far"
            style={{
              left: s.left,
              top: s.top,
              animationDelay: s.delay,
              animationDuration: s.duration,
              background: s.color,
              boxShadow: `0 0 3px ${s.glow}`,
            }}
          />
        ))}
        {midStars.map((s, index) => (
          <span
            key={`mid-${index}`}
            className="star star-mid"
            style={{
              left: s.left,
              top: s.top,
              animationDelay: s.delay,
              animationDuration: s.duration,
              background: s.color,
              boxShadow: `0 0 6px ${s.glow}`,
            }}
          />
        ))}
        {nearStars.map((s, index) => (
          <span
            key={`near-${index}`}
            className="star star-near"
            style={{
              left: s.left,
              top: s.top,
              animationDelay: s.delay,
              animationDuration: s.duration,
              background: s.color,
              boxShadow: `0 0 10px ${s.glow}`,
            }}
          />
        ))}
      </div>

      {/* Occasional shooting stars */}
      <div className="shooting-stars">
        {shootingStars.map((s, index) => (
          <span
            key={`shoot-${index}`}
            className="shooting-star"
            style={{
              top: s.top,
              left: s.left,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      {/* Vignette to keep focus toward the center of the frame */}
      <div className="vignette"></div>
    </div>
  );
}

export default SpaceBg;