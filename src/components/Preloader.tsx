import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [count, setCount] = useState(0);
  const letters = ['L', 'O', 'A', 'D', 'I', 'N', 'G'];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (count < 100) {
        setCount(count + 2);
      } else {
        setTimeout(onComplete, 500);
      }
    }, 30);

    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex gap-2 mb-8">
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            className="text-4xl md:text-6xl font-bold text-silver"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: index * 0.1,
              duration: 0.5,
              ease: "easeOut"
            }}
          >
            {letter}
          </motion.span>
        ))}
      </div>
      
      <motion.div
        className="w-64 h-1 bg-muted rounded-full overflow-hidden"
        initial={{ width: 0 }}
        animate={{ width: 256 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-crimson to-crimson-glow"
          style={{ width: `${count}%` }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
      
      <motion.p
        className="mt-4 text-silver text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        {count}%
      </motion.p>
    </motion.div>
  );
};

export default Preloader;
