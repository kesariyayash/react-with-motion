import { motion } from "motion/react";
import { useState } from "react";

const Variantsandstagger = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 1, label: "Dashboard", icon: "📊" },
    { id: 2, label: "Analytics", icon: "📈" },
    { id: 3, label: "Settings", icon: "⚙️" },
    { id: 4, label: "Users", icon: "👥" },
    { id: 5, label: "Reports", icon: "📄" },
  ];

  const sidebarVariants = {
    open: { width: "16rem", transition: { duration: 0.1 } },
    closed: { width: "4.5rem", transition: { duration: 0.1 } },
  };

  const sidebarChildrenVariants = {
    open: {
      opacity: 1,
      y: 0,
    },
    closed: {
      opacity: 0.5,
      y: -20,
    },
  };

  const sidebarParentVariants = {
    open: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
    closed: {
      transition: {
        staggerChildren: 0.1,
        staggerDirection: -1,
      },
    },
  };

  return (
    <motion.div
      initial={false}
      animate={sidebarOpen ? "open" : "closed"}
      exit="closed"
      className="flex h-screen bg-gray-100"
    >
      {/* Sidebar */}
      <motion.div
        variants={sidebarVariants}
        // whileHover="open"
        // animate={sidebarOpen ? "open" : "closed"}
        // transition={{
        //   duration: 0.1,
        // }}
        className="flex flex-col overflow-hidden bg-gray-900 text-white transition-all duration-300"
      >
        <div className="border-b border-gray-700 p-4">
          <h1 className={`text-xl font-bold ${!sidebarOpen && "hidden"}`}>
            Menu
          </h1>
        </div>

        <motion.nav
          variants={sidebarParentVariants}
          className="flex-1 space-y-2 p-4"
        >
          {menuItems.map((item) => (
            <motion.div
              key={item.id}
              variants={sidebarChildrenVariants}
              transition={{ duration: 0.2 }}
              className="flex cursor-pointer items-center gap-4 rounded-lg p-3 transition-colors hover:bg-gray-700"
            >
              <span className="text-2xl">{item.icon}</span>
              <motion.span>{item.label}</motion.span>
            </motion.div>
          ))}
        </motion.nav>
      </motion.div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex items-center gap-4 bg-white p-4 shadow-sm">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg bg-black p-2 text-white transition-colors hover:bg-gray-400"
            title="Toggle Sidebar"
          >
            &rarr;
          </button>
          <h1 className="text-2xl font-bold text-black">Dashboard</h1>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((card) => (
              <div
                key={card}
                className="rounded-lg bg-white p-6 shadow transition-shadow hover:shadow-lg"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  Card {card}
                </h3>
                <p className="mt-2 text-gray-600">Content goes here</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </motion.div>
  );
};

export default Variantsandstagger;
