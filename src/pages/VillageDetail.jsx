
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import './VillageDetail.css';

const villageLocations = [
  {
    slug: 'santas-workshop',
    title: "Santa's Workshop",
    icon: '🎁',
    description: 'Discover where Christmas magic begins.',
    details:
      'Meet the magical elves, explore the gift-making workshop and discover how Christmas presents are prepared.',
  },
  {
    slug: 'christmas-market',
    title: 'Christmas Market',
    icon: '🎄',
    description: 'A festive market full of Christmas surprises.',
    details:
      'Discover beautiful Christmas decorations, festive treats and magical holiday stalls.',
  },
  {
    slug: 'snowy-forest',
    title: 'Snowy Forest',
    icon: '🌲',
    description: 'A peaceful winter wonderland.',
    details:
      'Take a peaceful walk through a snowy forest filled with glowing lights and winter magic.',
  },
  {
    slug: 'santas-house',
    title: "Santa's House",
    icon: '🏠',
    description: "Welcome to Santa's cozy home.",
    details:
      'Explore Santa’s cozy home, discover his Christmas traditions and enjoy the festive atmosphere.',
  },
];

function VillageDetail() {
  const { slug } = useParams();

  const location = villageLocations.find(
    (item) => item.slug === slug
  );

  if (!location) {
    return (
      <div className="village-detail">
        <h1>Location not found!</h1>
        <Link to="/village">Back to Village</Link>
      </div>
    );
  }

  return (
    <motion.main
      className="village-detail"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Link to="/village" className="back-link">
        <ArrowLeft size={18} />
        Back to Village
      </Link>

      <div className="detail-content">
        <div className="detail-icon">{location.icon}</div>

        <span className="detail-label">
          <Sparkles size={15} />
          EXPLORE CHRISTMAS MAGIC
        </span>

        <h1>{location.title}</h1>

        <h2>{location.description}</h2>

        <p>{location.details}</p>
      </div>
    </motion.main>
  );
}

export default VillageDetail;
