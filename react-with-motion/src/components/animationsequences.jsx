import { motion, useAnimate } from "motion/react";
const Animationsequences = () => {
  const [scope, animate] = useAnimate();

  const sequence = [
    [".loader", { opacity: [0, 1], width: "2rem" }, { duration: 0.1 }],
    [".loader", { rotate: 360 * 4 }, { duration: 2 }],
    [".text", { display: "none" }, { duration: 0.1 }],
    ["button", { width: "5rem", borderRadius: "50%" }, { duration: 0.3 }],
    [
      "button",
      {
        backgroundImage: "linear-gradient(to right, #00ff99, #1ef153)",
        opacity: 1,
        scale: [1, 1.2, 0.8, 1],
      },
      { duration: 0.3 },
    ],
    [".check-icon", { opacity: [0, 1] }, { duration: 0.1 }],
    [".check-icon path", { pathLength: 1 }, { duration: 0.3 }],
  ];
  const startAnimating = async () => {
    animate(sequence);
  };

  return (
    <div
      ref={scope}
      className="relative flex min-h-screen w-full items-center justify-center"
    >
      <motion.button
        style={{ width: "30rem" }}
        onClick={startAnimating}
        className="via-violtet-600 flex h-20 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 font-medium text-white"
      >
        <span className="text flex items-center text-2xl">
          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="loader h-5 w-5 text-white"
            initial={{ width: 0 }}
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M12 3a9 9 0 1 0 9 9" />
          </motion.svg>
          Purchase Now ($169)
        </span>
      </motion.button>

      <motion.svg
        fill="none"
        viewBox="0 0 24 24"
        stroke="#fff"
        strokeWidth={3}
        className="check-icon pointer-events-none absolute inset-0 z-50 m-auto h-8 w-8"
        style={{ opacity: 0 }}
      >
        <motion.path
          initial={{ pathLength: 0 }}
          transition={{ duration: 0.3, type: "tween", ease: "easeOut" }}
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 13l4 4L19 7"
        />
      </motion.svg>
    </div>
  );
};

export default Animationsequences;
