import { Link } from "react-router-dom";

const Landingpage = () => {
  const demos = [
    { title: "Simple Animations", path: "/simple" },
    { title: "Scrolling Animation", path: "/scrolling" },
    { title: "Variants & Stagger", path: "/variants" },
    { title: "Layout Cards", path: "/cards" },
    { title: "Animated Text", path: "/animatedtext" },
    { title: "Animation Sequences", path: "/sequences" },
    { title: "Subscribe", path: "/subscribe" },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="rounded-lg bg-white p-12 shadow-lg">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">
          Framer Motion Demos - Yash Kesariya
        </h1>

        <div className="space-y-3">
          {demos.map((demo) => (
            <Link
              key={demo.path}
              to={demo.path}
              className="block rounded-lg border-2 border-gray-300 px-6 py-3 text-center font-semibold text-gray-900 transition-colors hover:border-gray-900 hover:bg-gray-900 hover:text-white"
            >
              {demo.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landingpage;
