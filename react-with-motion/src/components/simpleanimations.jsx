import { motion } from "framer-motion";

const Simpleanimations = () => {
  return (
    <div style={{ backgroundColor: "beige" }}>
      <motion.h1
        initial={{ x: 600 }}
        animate={{ x: 1000 }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "mirror",
        }}
        style={{ color: "black" }}
        className="text-3xl font-black"
      >
        Yash Kesariya's Playground
      </motion.h1>

      <motion.div
        className="circle"
        initial={{ y: 100 }}
        animate={{ x: 800, scale: 2 }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      ></motion.div>

      <motion.div
        className="box"
        initial={{ scale: 1 }}
        animate={{
          x: [150, 500, 500, 150, 150],
          y: [150, 150, 500, 500, 150],
          rotate: [0, 360, 0, 360, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "loop",
        }}
      ></motion.div>

      <motion.div
        className="rectangle"
        initial={{ x: 1000, y: 100 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Tap Me!
      </motion.div>

      <motion.div
        className="rectangle2"
        initial={{ x: 1000, y: 100 }}
        drag
        whileDrag={{ scale: 0.8 }}
        dragConstraints={{ left: 100, right: 1200, top: 0, bottom: 500 }}
        // dragDirectionLock="true" // does not allow free dragging in both x and y directions
      >
        Drag Me!
      </motion.div>
    </div>
  );
};

export default Simpleanimations;
