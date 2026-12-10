
import { useEffect, useState } from 'react';
import './Countdown.css';

function Countdown() {
  const calculateTimeLeft = () => {
    const now = new Date();
    let christmas = new Date(now.getFullYear(), 11, 25);

    // If Christmas has passed, count down to next year.
    if (now > christmas) {
      christmas = new Date(now.getFullYear() + 1, 11, 25);
    }

    const difference = christmas - now;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section className="countdown-section">
      <p className="countdown-subtitle">The most magical day of the year</p>
      <h2>Countdown to Christmas</h2>

      <div className="countdown-container">
        {timeUnits.map((unit) => (
          <div className="countdown-card" key={unit.label}>
            <span className="countdown-value">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="countdown-label">{unit.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Countdown;
