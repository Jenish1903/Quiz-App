import { motion } from "framer-motion";

export default function QuestionCard({ question, options, onSelect }) {
  return (
    <motion.div
      className="question-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="question-text">{question}</h2>

      <div className="options">
        {options.map((opt, index) => (
          <motion.button
            key={index}
            className="option-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(opt)}
          >
            {opt}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
