
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import './VillageCard.css';

function VillageCard({ title, description, icon, color, slug }) {
  return (
    <motion.div
      className="village-card"
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div
        className="village-card-icon"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <Link to={`/village/${slug}`} className="village-card-button">
        Explore
        <ArrowUpRight size={18} />
      </Link>
    </motion.div>
  );
}

export default VillageCard;
