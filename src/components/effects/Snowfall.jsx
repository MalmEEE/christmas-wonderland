
import './Snowfall.css';

const snowflakes = Array.from({ length: 60 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  animationDuration: `${5 + Math.random() * 10}s`,
  animationDelay: `${Math.random() * 10}s`,
  size: `${3 + Math.random() * 5}px`,
  opacity: 0.3 + Math.random() * 0.7,
}));

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
        />
      ))}
    </div>
  );
}

export default Snowfall;
