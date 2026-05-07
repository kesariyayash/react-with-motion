import { motion } from "motion/react";
//import { useAnimate } from "motion/react";
const Subscribe = () => {
  //   const [scope, animate] = useAnimate();

  //   const startAnimating = () => {
  //     animate(
  //       ".subscribe-button",
  //       {
  //         rotateX: [0, 25, 0],
  //         rotateY: [0, 20, 0],
  //         boxShadow: "0px 20px 50px rgba(8,122,184,0.7)",
  //       },
  //       {
  //         ease: "easeInOut",
  //         duration: 1,
  //       },
  //     );
  //   };

  return (
    <div
      //   ref={scope}
      className="flex h-screen w-full items-center justify-center bg-neutral-900 [perspective::1000px] [transform-style:preserve-3d]"
      style={{
        backgroundImage: `radial-gradient(circle at 0.5px 0.5px, rgba(6,182,212,0.2) 1px, transparent 0)`,
        backgroundSize: "8px 8px",
        backgroundRepeat: "repeat",
      }}
    >
      <motion.button
        style={{ translateZ: 100 }}
        whileHover={{
          //   rotateX: [0, 25, 0],
          //   rotateY: [0, 20, 0],
          boxShadow: "0px 20px 50px rgba(8,122,184,0.7)",
          scale: 1.1,
        }}
        whileTap={{ scale: 0.9 }}
        transition={{
          ease: "easeInOut",
          duration: 0.4,
        }}
        // onHoverStart={startAnimating}
        className="subscribe-button group relative rounded-lg bg-black px-12 py-4 text-2xl text-neutral-500 shadow-[0px_1px_2px_0px_rgba(255,255,255,0.2)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.2)_inset]"
      >
        Subscribe
        <span className="absolute inset-x-0 bottom-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></span>
        <span className="absolute inset-x-0 bottom-px mx-auto h-[4px] w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100"></span>
      </motion.button>
    </div>
  );
};

export default Subscribe;
