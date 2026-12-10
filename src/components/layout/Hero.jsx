
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import ChristmasVillage from '../../assets/images/christmas-village.png';
import Countdown from '../common/Countdown';
import './Hero.css';

function Hero() {
  return (
    <section 
    className="hero"
    style={{ backgroundImage: `url(${ChristmasVillage})`}}
    >
        <div className='hero-overlay' />

      <div className="hero-content">
        <span className="hero-label">
          <Sparkles size={16} />
          A Little Christmas Magic
        </span>

        <h1>
          Welcome to
          <span> Christmas Wonderland</span>
        </h1>

        <p>
          Step into a magical winter world filled with sparkling lights,
          snowy landscapes, festive surprises and Christmas joy.
        </p>

        <div className="hero-actions">
          <Link to="/village" className="hero-button">
            Explore the Village
            <ArrowRight size={18} />
          </Link>

          <Link to="/advent-calendar" className="hero-secondary-button">
            Open Advent Calendar
          </Link>
        </div>
      </div>

      <div className="hero-countdown">
        <span className="hero-countdown-title">
          THE MAGIC BEGINS IN
        </span>
        <Countdown />
      </div>

      <div className='hero-bottom-fade' />
    </section>
  );
}

export default Hero;
