// import { motion, AnimatePresence } from 'framer-motion';
// import { useEffect, useState } from 'react';
// import { ArrowDown, Download } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import heroBg from '@/assets/hero-bg.jpg';
// import profileImg from '@/assets/profile.jpg';

// const techWords = ['Azure', 'Databricks', 'Snowflake', 'Python', 'Spark'];

// const Hero = () => {
//   const [currentWord, setCurrentWord] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentWord((prev) => (prev + 1) % techWords.length);
//     }, 2000);
//     return () => clearInterval(interval);
//   }, []);

//   return (

//   <section
//     id="home"
//     className="relative min-h-screen flex items-center overflow-hidden"
//     style={{ paddingTop: 'var(--header-height, 5rem)' }}
//   >


//       {/* Parallax Background */}
//       <motion.div
//         className="absolute inset-0 z-0"
//         initial={{ scale: 1.1 }}
//         animate={{ scale: 1 }}
//         transition={{ duration: 1.5 }}
//       >
//         <div
//           className="absolute inset-0 bg-cover bg-center opacity-20"
//           style={{ backgroundImage: `url(${heroBg})` }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />
//       </motion.div>

//       <div className="container mx-auto px-4 py-20 relative z-10">
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* Left: Text Content */}
//           <motion.div
//             className="space-y-6"
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <motion.h1
//               className="text-4xl md:text-6xl font-bold leading-tight"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2 }}
//             >
//               Building Scalable Cloud Data Pipelines with{' '}
//               <span className="gradient-text">
//                 <AnimatePresence mode="wait">
//                   <motion.span
//                     key={currentWord}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -20 }}
//                     transition={{ duration: 0.5 }}
//                     className="inline-block"
//                   >
//                     {techWords[currentWord]}
//                   </motion.span>
//                 </AnimatePresence>
//               </span>
//             </motion.h1>

//             <motion.p
//               className="text-lg md:text-xl text-muted-foreground max-w-xl"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.4 }}
//             >
//              Results-driven Data Engineer with 4+ years of experience specializing in scalable data platforms, ETL automation, and real-time analytics.
//             </motion.p>

//             <motion.div
//               className="flex flex-wrap gap-4"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.6 }}
//             >
//               <Button
//                 size="lg"
//                 className="bg-accent hover:bg-accent/90 text-accent-foreground glow-accent"
//                 onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
//               >
//                 View Projects
//                 <ArrowDown className="ml-2 h-4 w-4" />
//               </Button>
              
//               <Button
//                 size="lg"
//                 variant="outline"
//                 className="border-accent/50 hover:bg-accent/10"
//                 onClick={() => window.open('/assets/resume.pdf', '_blank')}
//               >
//                 <Download className="mr-2 h-4 w-4" />
//                 Download Resume
//               </Button>
//             </motion.div>
//           </motion.div>

//           {/* Right: Profile Image */}
//           <motion.div
//             className="relative"
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.3 }}
//           >
//             <div className="relative w-full max-w-md mx-auto">
//               <motion.div
//                 className="absolute inset-0 bg-gradient-to-r from-accent to-crimson-glow rounded-full blur-3xl opacity-30"
//                 animate={{
//                   scale: [1, 1.1, 1],
//                   opacity: [0.3, 0.5, 0.3],
//                 }}
//                 transition={{
//                   duration: 3,
//                   repeat: Infinity,
//                   ease: "easeInOut"
//                 }}
//               />
//               <img
//                 src={profileImg}
//                 alt="Varsha - Senior Data Engineer"
//                 className="relative rounded-2xl shadow-2xl w-full h-auto"
//               />
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <motion.div
//         className="absolute bottom-8 left-1/2 -translate-x-1/2"
//         animate={{ y: [0, 10, 0] }}
//         transition={{ duration: 1.5, repeat: Infinity }}
//       >
//         <ArrowDown className="w-6 h-6 text-accent" />
//       </motion.div>
//     </section>
//   );
// };

// export default Hero;


import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';
import profileImg from '@/assets/profile.jpg';

const techWords = ['Azure', 'Databricks', 'Snowflake', 'Python', 'Spark'];

const Hero = () => {
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % techWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: 'var(--header-height, 5rem)' }}
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />
      </motion.div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Right: Profile Image — appears first on mobile */}
          <motion.div
            className="relative order-1 md:order-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-full max-w-md mx-auto">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent to-crimson-glow rounded-full blur-3xl opacity-30"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <img
                src={profileImg}
                alt="Varsha - Senior Data Engineer"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </motion.div>

          {/* Left: Text Content — appears second on mobile */}
          <motion.div
            className="space-y-6 order-2 md:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl md:text-6xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Building Scalable Cloud Data Pipelines with{' '}
              <span className="gradient-text">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentWord}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="inline-block"
                  >
                    {techWords[currentWord]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Results-driven Data Engineer with 4+ years of experience specializing in scalable data platforms, ETL automation, and real-time analytics.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground glow-accent"
                onClick={() =>
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                View Projects
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-accent/50 hover:bg-accent/10"
                onClick={() => window.open('/assets/resume.pdf', '_blank')}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ArrowDown className="w-6 h-6 text-accent" />
      </motion.div>
    </section>
  );
};

export default Hero;

