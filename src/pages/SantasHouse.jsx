
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, Sparkles } from 'lucide-react';
import './SantasHouse.css';
import snowGlobeImage from '../assets/images/snow-globe.png'
import snacksImage from '../assets/images/christmas-snacks.png';
import gingerbreadImage from '../assets/images/gingerbread-man.png';

const objects = [
  {
    id: 'fireplace',
    emoji: '🔥',
    title: 'The Magical Fireplace',
    description:
      'The warmth of Christmas begins here. May your home always be filled with love, warmth and happiness.',
    top: '48%',
    left: '22%',
  },
  {
    id: 'gift',
    emoji: '🎁',
    title: 'A Special Christmas Gift',
    description:
      'Your gift is a reminder that the best things in life are love, kindness and beautiful memories.',
    top: '78%',
    left: '52%',
  },
];

const treeOrnaments = [
  {
    id: 1,
    emoji: '⭐',
    title: 'The Christmas Star',
    message: 'May your dreams shine bright and guide you towards wonderful new beginnings.',
    top: '5%',
    left: '45%',
  },
  {
    id: 2,
    emoji: '🔔',
    title: 'The Golden Bell',
    message: 'Listen closely! The happiest moments are often found in the little things.',
    top: '35%',
    left: '20%',
  },
  {
    id: 3,
    emoji: '❤️',
    title: 'The Love Ornament',
    message: 'The greatest Christmas gift is having people to love and memories to treasure.',
    top: '48%',
    left: '72%',
  },
  {
    id: 4,
    emoji: '❄️',
    title: 'The Snowflake',
    message: 'Just like every snowflake, you are one of a kind. Never forget how special you are.',
    top: '68%',
    left: '28%',
  },
  {
    id: 5,
    emoji: '🎀',
    title: 'The Christmas Ribbon',
    message: 'May kindness, joy and beautiful surprises wrap around your life this Christmas.',
    top: '76%',
    left: '68%',
  },
];

const stockings = [
  {
    id: 1,
    name: 'The Snow Globe Stocking',
    image: snowGlobeImage,
    message: 'A tiny winter wonderland, filled with Christmas magic.',
  },
  {
    id: 2,
    name: 'The Christmas Treat Stocking',
    image: snacksImage,
    message: 'A delicious little collection of Christmas treats!',
  },
  {
    id: 3,
    name: 'The Gingerbread Stocking',
    image: gingerbreadImage,
    message: 'Meet your little gingerbread friend. Happy Christmas!',
  },
];

function SantasHouse() {
  const [selectedObject, setSelectedObject] = useState(null);
  const [selectedOrnament, setSelectedOrnament] = useState(null);
  const [selectedStocking, setSelectedStocking] = useState(null);
  const [giftRevealed, setGiftRevealed] = useState(false);
  const [globeDiscovery, setGlobeDiscovery] = useState(null);
    const [globeLights, setGlobeLights] = useState(false);
    const [isFireLit, setIsFireLit] = useState(false);
    


  return (
    <main className="santa-house">
      <header className="house-header">
        <Link to="/village" className="house-back">
          <ArrowLeft size={18} />
          Back to Village
        </Link>

        <div>
          <span>WELCOME TO</span>
          <h1>Santa's House</h1>
          <p>A cosy little place filled with Christmas magic.</p>
        </div>
      </header>

      <section className="house-room">
        <div className="room-ceiling">
          <span>✦</span>
          <span>❄</span>
          <span>✦</span>
          <span>❄</span>
          <span>✦</span>
        </div>

        <div className="room-wall">
          <div className="room-window">
            <span>❄</span>
            <span>❄</span>
            <span>❄</span>
            <span>✦</span>
          </div>

          <div className="room-garland">
            ✦ ✧ ✦ ✧ ✦ ✧ ✦ ✧ ✦
          </div>

          <div className="stockings-display">
                {stockings.map((stocking) => (
                    <motion.button
                    key={stocking.id}
                    className={`christmas-stocking stocking-${stocking.id}`}
                    onClick={() => setSelectedStocking(stocking)}
                    whileHover={{ y: -5, scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Open ${stocking.name}`}
                    >
                    <span className="stocking-hook" />
                    <span className="stocking-cuff" />
                    <span className="stocking-body" />
                    </motion.button>
                ))}
            </div>

          <div className={`room-fireplace ${isFireLit ? 'fire-is-lit' : ''}`}>
                <div className="fireplace-decoration">🎀</div>

                <button
                    type="button"
                    className="fireplace-fire"
                    onClick={() => setIsFireLit((current) => !current)}
                    aria-label={isFireLit ? 'Extinguish fire' : 'Light fire'}
                >
                    <div className="unlit-fire">
                    <div className="firewood firewood-one" />
                    <div className="firewood firewood-two" />
                    <div className="firewood firewood-three" />
                    </div>

                    {isFireLit && (
                    <div className="flame-container">
                        <div className="fire-glow" />

                        <div className="flame flame-back" />
                        <div className="flame flame-left" />
                        <div className="flame flame-right" />
                        <div className="flame flame-center" />

                        <div className="flame-core" />

                        <div className="fire-embers">
                        <span />
                        <span />
                        <span />
                        <span />
                        </div>
                    </div>
                    )}
                </button>

                <span className="fireplace-status">
                    {isFireLit ? 'A warm Christmas glow' : 'Click to light the fire'}
                </span>
            </div>

          <div className="room-tree">
            <span className="tree-topper">⭐</span>

            {treeOrnaments.map((ornament) => (
                <motion.button
                key={ornament.id}
                className="tree-ornament"
                style={{
                    top: ornament.top,
                    left: ornament.left,
                }}
                onClick={() => setSelectedOrnament(ornament)}
                whileHover={{ scale: 1.4, rotate: 12 }}
                whileTap={{ scale: 0.85 }}
                aria-label={`Discover ${ornament.title}`}
                >
                {ornament.emoji}
                </motion.button>
            ))}
            </div>
        </div>

        <div className="room-floor">
          <div className="room-rug" />
          <span className="room-present">🎁</span>
          <span className="room-present second">🎁</span>
        </div>

        {objects.map((object) => (
          <motion.button
            key={object.id}
            className="house-object"
            style={{ top: object.top, left: object.left }}
            onClick={() => {
                setSelectedObject(object);
                setGiftRevealed(false);
            }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Discover ${object.title}`}
          >
            <span>{object.emoji}</span>
            <Sparkles size={15} />
          </motion.button>
        ))}
      </section>

      <p className="house-instruction">
        ✨ Explore the room and click the glowing objects to discover surprises!
      </p>

      <AnimatePresence>
        {selectedObject && (
          <motion.div
            className="house-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedObject(null)}
          >
            <motion.div
              className="house-modal"
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="house-modal-close"
                onClick={() => setSelectedObject(null)}
                aria-label="Close surprise"
              >
                <X />
              </button>

              {selectedObject.id === 'gift' ? (
                <div className="gift-experience">
                    <h2>A Mystery Christmas Present</h2>

                    {!giftRevealed ? (
                    <motion.div
                        className="gift-opening-scene"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="gift-eyebrow">A PRESENT FROM SANTA</span>

                        <h2>A Little Christmas Magic</h2>

                        <p>There's something special waiting inside this present...</p>

                        <motion.button
                        className="animated-gift"
                        onClick={() => setGiftRevealed(true)}
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        aria-label="Open your Christmas present"
                        >
                        <span className="gift-box">
                            <span className="gift-box-base" />
                            <span className="gift-box-lid" />
                            <span className="gift-ribbon-vertical" />
                            <span className="gift-ribbon-horizontal" />
                            <span className="gift-bow gift-bow-left" />
                            <span className="gift-bow gift-bow-right" />
                        </span>

                        <span className="gift-open-label">
                            OPEN YOUR PRESENT
                        </span>
                        </motion.button>

                        <span className="gift-hint">
                        ✦ Click the present to discover your surprise ✦
                        </span>
                    </motion.div>
                    ) : (
                    <motion.div
                        className="gift-reveal"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 140 }}
                    >
                        <motion.div
                        className="snow-globe"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        >
                        <div className="globe-scene">
                            <span className="globe-moon">🌙</span>
                            <button
                            className="globe-house"
                            onClick={() => setGlobeDiscovery('house')}
                            aria-label="Explore the little house"
                            >
                            🏠
                            </button>

                            <button
                            className={`globe-tree ${globeLights ? 'lights-on' : ''}`}
                            onClick={() => setGlobeLights(!globeLights)}
                            aria-label="Turn Christmas tree lights on or off"
                            >
                            🎄
                            </button>
                            <span className="globe-snow">❄️</span>
                            <span className="globe-snow second">❄️</span>
                        </div>
                        <div className="globe-base">❄️ WONDERLAND ❄️</div>
                        </motion.div>
                        {globeDiscovery === 'house' && (
                        <motion.p
                            className="globe-discovery"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            🏠 A cosy little home where Christmas magic lives!
                        </motion.p>
                        )}

                        <h2>Your own little Winter Wonderland!</h2>
                        <p>A tiny magical Christmas world, just for you.</p>
                    </motion.div>
                    )}
                </div>
                ) : (
                <>
                    <div className="house-modal-icon">{selectedObject.emoji}</div>
                    <h2>{selectedObject.title}</h2>
                    <p>{selectedObject.description}</p>
                </>
                )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedOrnament && (
            <motion.div
            className="house-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOrnament(null)}
            >
            <motion.div
                className={`house-modal ${selectedObject.id === 'gift' ? 'gift-modal' : ''}`}
                initial={{ scale: 0.7, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.7, y: 30 }}
                onClick={(event) => event.stopPropagation()}
            >
                <button
                className="house-modal-close"
                onClick={() => setSelectedOrnament(null)}
                aria-label="Close surprise"
                >
                <X />
                </button>

                <div className="house-modal-icon">
                {selectedOrnament.emoji}
                </div>

                <h2>{selectedOrnament.title}</h2>
                <p>{selectedOrnament.message}</p>

                <button
                className="house-modal-button"
                onClick={() => setSelectedOrnament(null)}
                >
                Back to the tree ✨
                </button>
            </motion.div>
            </motion.div>
        )}
        </AnimatePresence>

        <AnimatePresence>
            {selectedStocking && (
                <motion.div
                className="stocking-surprise-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedStocking(null)}
                >
                <motion.div
                    className="stocking-surprise-card"
                    initial={{ y: 40, scale: 0.85 }}
                    animate={{ y: 0, scale: 1 }}
                    exit={{ y: 30, scale: 0.85 }}
                    onClick={(event) => event.stopPropagation()}
                >
                    <button
                    className="surprise-close"
                    onClick={() => setSelectedStocking(null)}
                    aria-label="Close surprise"
                    >
                    <X size={20} />
                    </button>

                    <motion.img
                    src={selectedStocking.image}
                    alt={selectedStocking.name}
                    className="stocking-surprise-image"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    />

                    <h2>{selectedStocking.name}</h2>
                    <p>{selectedStocking.message}</p>

                    <button
                    className="stocking-close-button"
                    onClick={() => setSelectedStocking(null)}
                    >
                    Back to Santa's House
                    </button>
                </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    </main>
  );
}

export default SantasHouse;