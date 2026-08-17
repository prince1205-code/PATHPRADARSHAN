import { motion } from "framer-motion";
import {
  ShieldAlert,
  TrendingUp,
  Activity,
  Network,
} from "lucide-react";

const criticalRoads = [
  {
    id: 2,
    score: 98.7,
    impact: "Very High",
    connectivity: 4,
    status: "CRITICAL",
  },
  {
    id: 7,
    score: 91.4,
    impact: "High",
    connectivity: 3,
    status: "CRITICAL",
  },
  {
    id: 4,
    score: 78.2,
    impact: "Medium",
    connectivity: 3,
    status: "HIGH",
  },
  {
    id: 3,
    score: 42.6,
    impact: "Low",
    connectivity: 2,
    status: "NORMAL",
  },
  {
    id: 6,
    score: 35.8,
    impact: "Low",
    connectivity: 2,
    status: "NORMAL",
  },
];

function Criticality() {
  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <p className="text-cyan-400 text-sm">
          NETWORK ANALYTICS
        </p>

        <h2 className="text-3xl font-bold mt-1">
          Criticality Analysis
        </h2>

        <p className="text-gray-500 mt-2">
          Identification of roads that have the highest
          impact on network connectivity.
        </p>
      </div>


      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-3 gap-5">

        <SummaryCard
          icon={<ShieldAlert size={22} />}
          title="Critical Roads"
          value="2"
          subtitle="Require immediate attention"
        />

        <SummaryCard
          icon={<TrendingUp size={22} />}
          title="Highest Score"
          value="98.7"
          subtitle="Road #2"
        />

        <SummaryCard
          icon={<Network size={22} />}
          title="Network Impact"
          value="HIGH"
          subtitle="Connectivity sensitive"
        />

      </div>


      {/* TABLE */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="rounded-2xl border border-white/10 overflow-hidden"
      >

        {/* TABLE HEADER */}
        <div className="px-6 py-5 border-b border-white/10">

          <div className="flex items-center gap-3">

            <Activity
              size={20}
              className="text-cyan-400"
            />

            <h3 className="text-lg font-semibold">
              Road Criticality Ranking
            </h3>

          </div>

        </div>


        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="text-left text-gray-500 text-sm border-b border-white/10">

                <th className="px-6 py-4">
                  Rank
                </th>

                <th className="px-6 py-4">
                  Road
                </th>

                <th className="px-6 py-4">
                  Criticality Score
                </th>

                <th className="px-6 py-4">
                  Connectivity
                </th>

                <th className="px-6 py-4">
                  Failure Impact
                </th>

                <th className="px-6 py-4">
                  Status
                </th>

              </tr>
            </thead>


            <tbody>

              {criticalRoads.map(
                (road, index) => (

                  <motion.tr
                    key={road.id}

                    initial={{
                      opacity: 0,
                    }}

                    animate={{
                      opacity: 1,
                    }}

                    transition={{
                      delay:
                        index * 0.08,
                    }}

                    className="border-b border-white/5 hover:bg-white/[0.03] transition"
                  >

                    {/* RANK */}
                    <td className="px-6 py-5">

                      <span className="text-gray-500">
                        #{index + 1}
                      </span>

                    </td>


                    {/* ROAD */}
                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div
                          className="w-9 h-9 rounded-lg
                          bg-cyan-400/10
                          flex items-center justify-center"
                        >
                          <Network
                            size={17}
                            className="text-cyan-400"
                          />
                        </div>

                        <span className="font-semibold">
                          Road #{road.id}
                        </span>

                      </div>

                    </td>


                    {/* SCORE */}
                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">

                          <div
                            className="h-full bg-cyan-400 rounded-full"
                            style={{
                              width: `${road.score}%`,
                            }}
                          />

                        </div>

                        <span className="font-semibold">
                          {road.score}
                        </span>

                      </div>

                    </td>


                    {/* CONNECTIVITY */}
                    <td className="px-6 py-5 text-gray-300">

                      {road.connectivity} connections

                    </td>


                    {/* IMPACT */}
                    <td className="px-6 py-5">

                      <span
                        className={
                          road.impact === "Very High"
                            ? "text-red-400"
                            : road.impact === "High"
                            ? "text-orange-400"
                            : road.impact === "Medium"
                            ? "text-yellow-400"
                            : "text-green-400"
                        }
                      >
                        {road.impact}
                      </span>

                    </td>


                    {/* STATUS */}
                    <td className="px-6 py-5">

                      <span
                        className={`
                          px-3 py-1.5
                          rounded-full
                          text-xs
                          font-semibold

                          ${
                            road.status ===
                            "CRITICAL"
                              ? "bg-red-400/10 text-red-400"
                              : road.status ===
                                "HIGH"
                              ? "bg-orange-400/10 text-orange-400"
                              : "bg-green-400/10 text-green-400"
                          }
                        `}
                      >
                        {road.status}
                      </span>

                    </td>

                  </motion.tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </motion.div>


      {/* EXPLANATION */}
      <div className="grid grid-cols-2 gap-5">

        <InfoCard
          title="What is Criticality?"
          text="Criticality measures how strongly the failure of a road can affect overall network connectivity."
        />

        <InfoCard
          title="How it helps"
          text="High-criticality roads can be prioritized for monitoring, maintenance and failure simulation."
        />

      </div>

    </div>
  );
}


/* ============================================================
   SUMMARY CARD
============================================================ */

function SummaryCard({
  icon,
  title,
  value,
  subtitle,
}) {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      className="
        p-5
        rounded-2xl
        border border-white/10
        bg-white/[0.03]
        hover:border-cyan-400/30
        transition
      "
    >

      <div className="flex items-center gap-3">

        <div
          className="
            w-10 h-10
            rounded-xl
            bg-cyan-400/10
            text-cyan-400
            flex items-center
            justify-center
          "
        >
          {icon}
        </div>

        <p className="text-gray-400">
          {title}
        </p>

      </div>

      <p className="text-3xl font-bold mt-4">
        {value}
      </p>

      <p className="text-sm text-gray-500 mt-1">
        {subtitle}
      </p>

    </motion.div>
  );
}


/* ============================================================
   INFO CARD
============================================================ */

function InfoCard({
  title,
  text,
}) {
  return (
    <div
      className="
        p-5
        rounded-2xl
        border border-white/10
        bg-white/[0.02]
      "
    >

      <h3 className="font-semibold text-lg">
        {title}
      </h3>

      <p className="text-gray-500 mt-2 text-sm leading-6">
        {text}
      </p>

    </div>
  );
}


export default Criticality;