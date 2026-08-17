import { useState } from "react";
import { motion } from "framer-motion";

import Simulation from "./components/Simulation";
import NetworkMap from "./components/NetworkMap";
import Criticality from "./components/Criticality";
import AlternateRoutes from "./pages/AlternateRoutes";

import {
  Map,
  Network,
  AlertTriangle,
  Route,
} from "lucide-react";

function App() {
  const [activePage, setActivePage] = useState("overview");

  return (
    <div className="min-h-screen bg-[#05070a] text-white flex">

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside className="w-64 shrink-0 border-r border-white/10 p-6">

        {/* LOGO */}

        <h1 className="text-2xl font-bold tracking-wide">
          PATH
          <span className="text-cyan-400">
            PRADARSHAN
          </span>
        </h1>

        <p className="text-xs text-gray-500 mt-2">
          Road Resilience Intelligence
        </p>


        {/* NAVIGATION */}

        <nav className="mt-10 space-y-3">

          <NavItem
            icon={<Map size={18} />}
            text="Overview"
            active={activePage === "overview"}
            onClick={() => setActivePage("overview")}
          />

          <NavItem
            icon={<Network size={18} />}
            text="Criticality"
            active={activePage === "criticality"}
            onClick={() => setActivePage("criticality")}
          />

          <NavItem
            icon={<AlertTriangle size={18} />}
            text="Simulation"
            active={activePage === "simulation"}
            onClick={() => setActivePage("simulation")}
          />

          <NavItem
            icon={<Route size={18} />}
            text="Alternate Routes"
            active={activePage === "routes"}
            onClick={() => setActivePage("routes")}
          />

        </nav>

      </aside>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="flex-1 min-w-0 p-8">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <p className="text-cyan-400 text-sm font-medium">
              DECISION SUPPORT SYSTEM
            </p>

            <h2 className="text-3xl font-bold mt-1">
              {activePage === "overview" &&
                "Network Overview"}

              {activePage === "criticality" &&
                "Criticality Analysis"}

              {activePage === "simulation" &&
                "Failure Simulation"}

              {activePage === "routes" &&
                "Alternate Routes"}
            </h2>

          </div>


          {/* SYSTEM STATUS */}

          <div className="flex items-center gap-2 text-green-400 text-sm">

            <span
              className="
                w-2
                h-2
                bg-green-400
                rounded-full
                animate-pulse
              "
            />

            SYSTEM ONLINE

          </div>

        </div>


        {/* =================================================
            PAGE CONTENT
        ================================================= */}

        {activePage === "overview" && (
          <Overview />
        )}

        {activePage === "criticality" && (
          <Criticality />
        )}

        {activePage === "simulation" && (
          <Simulation />
        )}

        {activePage === "routes" && (
          <AlternateRoutes />
        )}

      </main>

    </div>
  );
}


/* ============================================================
   OVERVIEW PAGE
============================================================ */

function Overview() {
  return (
    <div>

      {/* ================= STATS ================= */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Road Edges"
          value="174,978"
        />

        <StatCard
          title="Critical Roads"
          value="1,000"
        />

        <StatCard
          title="Critical Corridors"
          value="38"
        />

        <StatCard
          title="Resilience Score"
          value="94.49"
        />

      </div>


      {/* ================= MAP ================= */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.4,
        }}
        className="
          mt-6
          rounded-2xl
          border
          border-white/10
          overflow-hidden
          bg-white/[0.02]
        "
      >

        <NetworkMap />

      </motion.div>

    </div>
  );
}


/* ============================================================
   NAV ITEM
============================================================ */

function NavItem({
  icon,
  text,
  active,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        w-full
        flex
        items-center
        gap-3
        px-4
        py-3
        rounded-xl
        cursor-pointer
        text-left
        transition-all
        duration-200

        ${
          active
            ? "bg-cyan-400/10 text-cyan-400"
            : "text-gray-400 hover:bg-white/5 hover:text-white"
        }
      `}
    >

      {icon}

      <span>
        {text}
      </span>

    </button>
  );
}


/* ============================================================
   STAT CARD
============================================================ */

function StatCard({
  title,
  value,
}) {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
        p-5
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
        hover:border-cyan-400/30
        transition-all
      "
    >

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <p className="text-2xl font-bold mt-2">
        {value}
      </p>

    </motion.div>
  );
}


export default App;