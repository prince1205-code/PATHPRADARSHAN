import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Activity,
  Route,
  ShieldCheck,
  TrendingDown,
} from "lucide-react";

const scenarios = [
  {
    id: 2,
    score: 98.7,
    impact: "VERY HIGH",
    resilienceBefore: 94.49,
    resilienceAfter: 87.32,
    extraDistance: 0.10,
  },
  {
    id: 7,
    score: 91.4,
    impact: "HIGH",
    resilienceBefore: 94.49,
    resilienceAfter: 89.61,
    extraDistance: 0.35,
  },
  {
    id: 4,
    score: 78.2,
    impact: "MEDIUM",
    resilienceBefore: 94.49,
    resilienceAfter: 92.18,
    extraDistance: 0.62,
  },
];

function Simulation() {
  const [selected, setSelected] = useState(null);
  const [running, setRunning] = useState(false);

  const runSimulation = () => {
    setRunning(true);

    setTimeout(() => {
      setRunning(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-white p-8">

      {/* Header */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <p className="text-cyan-400 text-sm font-medium">
            WHAT-IF ANALYSIS
          </p>

          <h1 className="text-4xl font-bold mt-2">
            Failure Simulation
          </h1>

          <p className="text-gray-500 mt-3">
            Simulate road failures and analyse their impact
            on network resilience.
          </p>
        </div>

        <div className="flex items-center gap-2 text-green-400 text-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          SYSTEM ONLINE
        </div>
      </div>

      {/* Scenario Cards */}
      <div className="grid grid-cols-3 gap-6">

        {scenarios.map((scenario, index) => (
          <motion.button
            key={scenario.id}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelected(scenario)}
            className={`text-left p-6 rounded-2xl border transition
              ${
                selected?.id === scenario.id
                  ? "border-cyan-400 bg-cyan-400/10"
                  : "border-white/10 bg-white/[0.03] hover:border-red-400/40"
              }`}
          >

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
                <AlertTriangle size={22} />
              </div>

              <span className="text-gray-500 text-sm">
                SCENARIO {index + 1}
              </span>
            </div>

            <h2 className="text-2xl font-bold mt-6">
              Road #{scenario.id}
            </h2>

            <p className="text-gray-500 mt-3">
              Criticality Score
            </p>

            <p className="text-xl font-semibold text-red-400 mt-1">
              {scenario.score}
            </p>

          </motion.button>
        ))}

      </div>

      {/* Empty State */}
      {!selected && (
        <div className="mt-8 h-[430px] rounded-2xl border border-white/10
                        bg-white/[0.02] flex flex-col items-center
                        justify-center text-center">

          <Activity size={60} className="text-gray-600 mb-6" />

          <h2 className="text-2xl font-bold">
            Select a Failure Scenario
          </h2>

          <p className="text-gray-500 mt-3">
            Choose a critical road above to begin simulation.
          </p>

        </div>
      )}

      {/* Simulation */}
      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >

          {/* Selected Road */}
          <div className="rounded-2xl border border-red-400/30
                          bg-red-400/[0.04] p-6">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-500 text-sm">
                  SELECTED FAILURE
                </p>

                <h2 className="text-3xl font-bold mt-1">
                  Road #{selected.id}
                </h2>
              </div>

              <div className="text-right">
                <p className="text-gray-500 text-sm">
                  IMPACT LEVEL
                </p>

                <p className="text-red-400 text-xl font-bold">
                  {selected.impact}
                </p>
              </div>

            </div>

            <button
              onClick={runSimulation}
              disabled={running}
              className="mt-6 w-full py-4 rounded-xl
                         bg-red-500 hover:bg-red-600
                         disabled:opacity-50
                         font-semibold transition"
            >
              {running
                ? "Running Network Simulation..."
                : "Run Failure Simulation"}
            </button>

          </div>

          {/* Results */}
          {running ? (
            <div className="h-[350px] flex items-center justify-center">

              <div className="text-center">

                <Activity
                  size={55}
                  className="mx-auto text-cyan-400 animate-pulse"
                />

                <p className="text-xl font-semibold mt-5">
                  Analysing Network Impact...
                </p>

                <p className="text-gray-500 mt-2">
                  Recalculating road connectivity and alternate routes.
                </p>

              </div>

            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6"
            >

              <p className="text-cyan-400 text-sm mb-4">
                NETWORK IMPACT ANALYSIS
              </p>

              <div className="grid grid-cols-3 gap-5">

                {/* Resilience */}
                <ResultCard
                  icon={<TrendingDown size={22} />}
                  title="Resilience Score"
                  value={`${selected.resilienceBefore}`}
                  after={`${selected.resilienceAfter}`}
                  danger
                />

                {/* Criticality */}
                <ResultCard
                  icon={<AlertTriangle size={22} />}
                  title="Criticality Score"
                  value={`${selected.score}`}
                  after="Failure detected"
                  danger
                />

                {/* Alternate */}
                <ResultCard
                  icon={<Route size={22} />}
                  title="Alternate Route"
                  value="AVAILABLE"
                  after={`+${selected.extraDistance} km`}
                  success
                />

              </div>

              {/* Decision Panel */}
              <div className="mt-6 p-6 rounded-2xl border
                              border-green-400/30
                              bg-green-400/[0.04]">

                <div className="flex items-center gap-4">

                  <div className="p-3 rounded-xl bg-green-500/10 text-green-400">
                    <ShieldCheck size={28} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">
                      Network remains connected
                    </h3>

                    <p className="text-gray-500 mt-1">
                      An alternate route is available after
                      Road #{selected.id} failure.
                    </p>
                  </div>

                </div>

                <div className="mt-5 grid grid-cols-3 gap-4">

                  <MiniStat
                    label="Original Route"
                    value="7.74 km"
                  />

                  <MiniStat
                    label="Alternate Route"
                    value="7.84 km"
                    green
                  />

                  <MiniStat
                    label="Extra Distance"
                    value={`+${selected.extraDistance} km`}
                    yellow
                  />

                </div>

              </div>

            </motion.div>
          )}

        </motion.div>
      )}

    </div>
  );
}

function ResultCard({
  icon,
  title,
  value,
  after,
  danger,
  success,
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="p-6 rounded-2xl border border-white/10
                 bg-white/[0.03]"
    >

      <div className="flex items-center gap-3 text-gray-400">
        {icon}
        <span>{title}</span>
      </div>

      <p
        className={`text-2xl font-bold mt-5 ${
          danger
            ? "text-red-400"
            : success
            ? "text-green-400"
            : "text-white"
        }`}
      >
        {value}
      </p>

      <p className="text-gray-500 mt-2">
        {after}
      </p>

    </motion.div>
  );
}

function MiniStat({ label, value, green, yellow }) {
  return (
    <div className="p-4 rounded-xl bg-black/20 border border-white/5">

      <p className="text-gray-500 text-sm">
        {label}
      </p>

      <p
        className={`text-xl font-bold mt-2 ${
          green
            ? "text-green-400"
            : yellow
            ? "text-yellow-400"
            : "text-white"
        }`}
      >
        {value}
      </p>

    </div>
  );
}

export default Simulation;