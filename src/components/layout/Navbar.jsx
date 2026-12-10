
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TreePine, Music2, VolumeX, Sun, Moon } from 'lucide-react';
import musicFile from '../../assets/audio/Welcome-to-Christmas.mp3';
import './Navbar.css';
import { useTheme } from '../../context/ThemeContext';

function Navbar() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const toggleMusic = async () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(musicFile);
      audioRef.current.loop = true;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Unable to play music:', error);
      }
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <TreePine size={28} />
        <span>Christmas Wonderland</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/village">Christmas Village</Link>
        <Link to="/advent-calendar">Advent Calendar</Link>
      </div>

      <button
        className="theme-button"
        onClick={toggleTheme}
        aria-label="Switch colour theme"
        title={theme === 'midnight' ? 'Switch to Snowy Christmas' : 'Switch to Midnight Wonderland'}
        >
        {theme === 'midnight' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

      <button
        className={`music-button ${isPlaying ? 'music-playing' : ''}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Turn music off' : 'Turn music on'}
        title={isPlaying ? 'Turn music off' : 'Turn music on'}
      >
        {isPlaying ? <Music2 size={20} /> : <VolumeX size={20} />}
      </button>
    </nav>
  );
}

export default Navbar;
