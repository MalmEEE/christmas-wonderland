
import { useState, useEffect } from 'react';
import { Gift, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import './AdventCalendar.css';

const surprises = [
  '🎄 Decorate your Christmas tree!',
  '🎁 Give someone a little gift.',
  '☕ Enjoy a warm cup of hot chocolate.',
  '🎵 Listen to your favourite Christmas song.',
  '❄️ Make a beautiful snowflake decoration.',
  '🍪 Bake some Christmas cookies.',
  '❤️ Share kindness with someone today.',
  '🎬 Watch a Christmas movie.',
  '✨ Add some sparkling lights to your room.',
  '📸 Capture a beautiful Christmas memory.',
  '🎅 Write a letter to Santa!',
  '🍬 Enjoy a sweet Christmas treat.',
  '🎀 Wrap a special present.',
  '🌟 Make a Christmas wish.',
  '🎶 Sing a Christmas carol.',
  '🧸 Donate something to someone in need.',
  '🏠 Decorate your home.',
  '📖 Read a Christmas story.',
  '🕯️ Enjoy a peaceful evening.',
  '🎨 Create a Christmas craft.',
  '💌 Send someone a Christmas greeting.',
  '🍰 Share a festive dessert.',
  '🎉 Plan a Christmas celebration.',
  '❤️ Merry Christmas! Spread love and happiness.',
];

function AdventCalendar() {
  const [openedDoors, setOpenedDoors] = useState(() => {
    const savedDoors = localStorage.getItem('openedChristmasDoors');

    return savedDoors ? JSON.parse(savedDoors) : [];
    });
  const [selectedDay, setSelectedDay] = useState(null);

  const openDoor = (day) => {
    if (!openedDoors.includes(day)) {
      setOpenedDoors((previous) => [...previous, day]);
    }

    setSelectedDay(day);
  };

  useEffect(() => {
    localStorage.setItem(
        'openedChristmasDoors',
        JSON.stringify(openedDoors)
    );
    }, [openedDoors]);

  return (
    <main className="advent-page">
      <header className="advent-header">
        <span>✨ A LITTLE MAGIC EVERY DAY ✨</span>
        <h1>Christmas Advent Calendar</h1>
        <p>Open a door and discover a little Christmas surprise!</p>
      </header>

      <div className="advent-progress">
        {openedDoors.length} of 24 surprises discovered
      </div>

      <section className="advent-grid">
        {surprises.map((surprise, index) => {
          const day = index + 1;
          const isOpened = openedDoors.includes(day);

          return (
            <motion.button
              key={day}
              className={`advent-door ${isOpened ? 'opened' : ''}`}
              onClick={() => openDoor(day)}
              whileHover={{ scale: 1.06, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              {isOpened ? (
                <Gift size={28} />
              ) : (
                <span>{day}</span>
              )}

              <small>{isOpened ? 'Discovered' : 'December'}</small>
            </motion.button>
          );
        })}
      </section>

      <AnimatePresence>
        {selectedDay && (
          <motion.div
            className="surprise-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="surprise-modal"
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, y: 30 }}
            >
              <button
                className="close-surprise"
                onClick={() => setSelectedDay(null)}
                aria-label="Close surprise"
              >
                <X size={22} />
              </button>

              <Gift size={45} className="surprise-gift" />

              <span>DECEMBER {selectedDay}</span>

              <h2>Your Christmas Surprise!</h2>

              <p>{surprises[selectedDay - 1]}</p>

              <button
                className="surprise-button"
                onClick={() => setSelectedDay(null)}
              >
                Wonderful!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default AdventCalendar;
