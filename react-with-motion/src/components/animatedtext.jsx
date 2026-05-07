import { useAnimate, motion, stagger } from "motion/react";
import { useEffect } from "react";

const Animatedtext = () => {
  const [scope, animate] = useAnimate();
  const text =
    "Welcome to fight club. The first rule of fight club is: You do not talk about fight club. The second rule of fight club is: You do not talk about fight club.";

  const startAnimating = () => {
    animate(
      "span",
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
      },
      {
        duration: 0.5,
        ease: "easeInOut",
        delay: stagger(0.05),
      },
    );
  };

  useEffect(() => {
    startAnimating();
  });

  return (
    <div
      ref={scope}
      className="mx-auto flex min-h-screen max-w-4xl flex-wrap content-center items-start gap-y-1 text-3xl font-bold text-white"
    >
      {/* <motion.span style={{ opacity: 0 }}>{text}</motion.span> */}
      {text.split(" ").map((word, index) => (
        <motion.span
          key={word + index}
          style={{ opacity: 0, filter: "blur(10px)", y: 10 }}
          className="inline-block"
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </div>
  );
};

export default Animatedtext;
