import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import questions from "../data/questions";
import QuestionCard from "../components/QuestionCard";
import "../styles/quiz.css";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (selected) => {
    if (selected === questions[index].correct) setScore(score + 1);
    if (index + 1 < questions.length) setIndex(index + 1);
    else setFinished(true);
  };

  const restartQuiz = () => {
    setIndex(0);
    setScore(0);
    setFinished(false);
  };

  const progressPercent = ((index + (finished ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="progress-bar">
        <motion.div
          className="progress"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <AnimatePresence mode="wait">
        {!finished ? (
          <QuestionCard
            key={index}
            question={questions[index].question}
            options={questions[index].options}
            onSelect={handleAnswer}
          />
        ) : (
          <motion.div
            className="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h2>🎉 Quiz Completed!</h2>
            <motion.p
              className="score"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              Your Score: {score} / {questions.length}
            </motion.p>
            <motion.button
              onClick={restartQuiz}
              className="restart-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Restart Quiz
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
