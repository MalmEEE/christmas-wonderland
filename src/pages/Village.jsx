
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import './Village.css';

const locations = [
  {
    id: 'santas-house',
    title: "Santa's House",
    description: 'Visit Santa in his cosy winter home and discover a little Christmas magic.',
    slug: 'santas-house',
    top: '55%',
    left: '23%',
    icon: '🏠',
  },
  {
    id: 'christmas-market',
    title: 'Christmas Market',
    description: 'Explore the festive market filled with gifts, decorations and Christmas treats.',
    slug: 'christmas-market',
    top: '62%',
    left: '76%',
    icon: '🎁',
  },
  {
    id: 'santas-workshop',
    title: "Santa's Workshop",
    description: 'Discover where Santa and his helpers prepare Christmas presents.',
    slug: 'santas-workshop',
    top: '43%',
    left: '43%',
    icon: '🧸',
  },
  {
    id: 'snowy-forest',
    title: 'Snowy Forest',
    description: 'Wander through the magical forest and uncover hidden surprises.',
    slug: 'snowy-forest',
    top: '27%',
    left: '10%',
    icon: '🌲',
  },
];

function Village() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [treeMessage, setTreeMessage] = useState(false);

  return (
    <main className="village-world">
      <img
        src="/src/assets/images/christmas-village.png"
        alt="A magical snowy Christmas village at night"
        className="village-background"
      />

      <div className="village-overlay" />

      <header className="village-title">
        <span>✦ YOUR MAGICAL DESTINATION ✦</span>
        <h1>Explore Christmas Village</h1>
        <p>Every corner holds a little Christmas magic.</p>
      </header>

      {locations.map((location) => (
        <motion.button
          key={location.id}
          className="village-hotspot"
          style={{
            top: location.top,
            left: location.left,
          }}
          onClick={() => {
            setSelectedLocation(location);
            setTreeMessage(false);
          }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="hotspot-icon">{location.icon}</span>
          <span className="hotspot-label">{location.title}</span>
        </motion.button>
      ))}

      <motion.button
        className="tree-hotspot"
        onClick={() => {
          setSelectedLocation(null);
          setTreeMessage(true);
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Discover the Christmas tree"
      >
        <Sparkles size={22} />
        <span>Christmas Tree</span>
      </motion.button>

      <AnimatePresence>
        {(selectedLocation || treeMessage) && (
          <motion.div
            className="village-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSelectedLocation(null);
              setTreeMessage(false);
            }}
          >
            <motion.div
              className="village-modal"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="village-modal-close"
                onClick={() => {
                  setSelectedLocation(null);
                  setTreeMessage(false);
                }}
                aria-label="Close"
              >
                <X />
              </button>

              {selectedLocation ? (
                <>
                  <div className="modal-icon">
                    {selectedLocation.icon}
                  </div>
                  <h2>{selectedLocation.title}</h2>
                  <p>{selectedLocation.description}</p>
                  <Link
                    to={`/village/${selectedLocation.slug}`}
                    className="modal-explore-button"
                  >
                    Explore Location <ArrowRight size={18} />
                  </Link>
                </>
              ) : (
                <>
                  <div className="modal-icon">🎄</div>
                  <h2>The Magical Christmas Tree</h2>
                  <p>
                    May your Christmas be filled with warmth,
                    kindness and wonderful memories.
                  </p>
                  <button
                    className="modal-explore-button"
                    onClick={() => setTreeMessage(false)}
                  >
                    Make a Christmas Wish ✨
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default Village;
