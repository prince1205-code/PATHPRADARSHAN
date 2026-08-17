import { useState } from "react";

const roads = [
  // Main route
  {
    id: 1,
    x1: 80,
    y1: 100,
    x2: 350,
    y2: 200,
    critical: false,
  },

  // Critical road
  {
    id: 2,
    x1: 350,
    y1: 200,
    x2: 600,
    y2: 100,
    critical: true,
  },

  // Alternate route
  {
    id: 3,
    x1: 350,
    y1: 200,
    x2: 520,
    y2: 400,
    critical: false,
  },

  {
    id: 4,
    x1: 520,
    y1: 400,
    x2: 720,
    y2: 280,
    critical: false,
  },

  // Backup connection
  {
    id: 5,
    x1: 80,
    y1: 100,
    x2: 100,
    y2: 400,
    critical: false,
  },

  {
    id: 6,
    x1: 100,
    y1: 400,
    x2: 520,
    y2: 400,
    critical: false,
  },

  // Destination connection
  {
    id: 7,
    x1: 600,
    y1: 100,
    x2: 720,
    y2: 280,
    critical: false,
  },
];


// ============================================================
// DIJKSTRA SHORTEST PATH
// ============================================================

function findShortestPath(
  start,
  end,
  blockedRoadId = null
) {
  const graph = {};

  roads.forEach((road) => {
    // Blocked road ko graph se remove karo
    if (road.id === blockedRoadId) {
      return;
    }

    const a = `${road.x1},${road.y1}`;
    const b = `${road.x2},${road.y2}`;

    const distance = Math.hypot(
      road.x2 - road.x1,
      road.y2 - road.y1
    );

    if (!graph[a]) {
      graph[a] = [];
    }

    if (!graph[b]) {
      graph[b] = [];
    }

    // A -> B
    graph[a].push({
      node: b,
      distance: distance,
    });

    // B -> A
    graph[b].push({
      node: a,
      distance: distance,
    });
  });


  const distances = {};
  const previous = {};

  const unvisited = new Set(
    Object.keys(graph)
  );


  // Initialize distances

  Object.keys(graph).forEach((node) => {
    distances[node] = Infinity;
  });

  distances[start] = 0;


  // Dijkstra

  while (unvisited.size > 0) {
    let current = null;

    for (const node of unvisited) {
      if (
        current === null ||
        distances[node] <
          distances[current]
      ) {
        current = node;
      }
    }

    if (
      current === null ||
      distances[current] === Infinity
    ) {
      break;
    }

    unvisited.delete(current);

    if (current === end) {
      break;
    }

    for (const neighbor of graph[current]) {
      const newDistance =
        distances[current] +
        neighbor.distance;

      if (
        newDistance <
        distances[neighbor.node]
      ) {
        distances[neighbor.node] =
          newDistance;

        previous[neighbor.node] =
          current;
      }
    }
  }


  // Reconstruct path

  const path = [];

  let current = end;

  while (current) {
    path.unshift(current);
    current = previous[current];
  }


  return {
    distance: distances[end],
    path: path,
  };
}


// ============================================================
// NETWORK MAP
// ============================================================

function NetworkMap({ onSimulationChange }) {

  const [
    selectedRoad,
    setSelectedRoad,
  ] = useState(null);


  const [
    failedRoad,
    setFailedRoad,
  ] = useState(null);


  const [
    showAlternate,
    setShowAlternate,
  ] = useState(false);


  const [
    routeData,
    setRouteData,
  ] = useState(null);


  // ==========================================================
  // RESET SIMULATION
  // ==========================================================

  const resetSimulation = () => {

    setSelectedRoad(null);

    setFailedRoad(null);

    setShowAlternate(false);

    setRouteData(null);


    // Dashboard ko batana ki simulation reset ho gayi
    if (onSimulationChange) {
      onSimulationChange(false);
    }
  };


  // ==========================================================
  // FAILURE SIMULATION
  // ==========================================================

  const simulateFailure = () => {

    const start = "80,100";

    const end = "720,280";


    // Original route
    const original =
      findShortestPath(
        start,
        end
      );


    // Alternate route
    // selected critical road ko block karke
    // shortest alternate route find karo
    const alternate =
      findShortestPath(
        start,
        end,
        selectedRoad.id
      );


    // Road blocked
    setFailedRoad(
      selectedRoad.id
    );


    // Alternate route show
    setShowAlternate(true);


    // Route data save
    setRouteData({

      original:
        original.distance,

      alternate:
        alternate.distance,

      originalPath:
        original.path,

      alternatePath:
        alternate.path,
    });


    // Dashboard stats update
    if (onSimulationChange) {
      onSimulationChange(true);
    }


    console.log(
      "Original Route:",
      original
    );

    console.log(
      "Alternate Route:",
      alternate
    );
  };


  return (

    <div
      style={{
        width: "100%",
        height: "500px",
        background: "#05080c",
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
      }}
    >


      {/* =====================================================
          MAP
      ===================================================== */}

      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 500"
      >


        {/* ===================================================
            ROADS
        =================================================== */}

        {roads.map((road) => (

          <line
            key={road.id}

            x1={road.x1}
            y1={road.y1}

            x2={road.x2}
            y2={road.y2}

            stroke={
              failedRoad === road.id
                ? "#6b7280"
                : road.critical
                ? "#ef4444"
                : "#22d3ee"
            }

            strokeWidth={
              selectedRoad?.id === road.id
                ? 10
                : 6
            }

            strokeLinecap="round"

            style={{
              cursor: "pointer",
              transition:
                "all 0.2s",
            }}

            onClick={() =>
              setSelectedRoad(road)
            }
          />

        ))}


        {/* ===================================================
            ALTERNATE ROUTE
        =================================================== */}

        {showAlternate && (

          <polyline
            points="
              80,100
              80,400
              520,400
              720,280
            "

            fill="none"

            stroke="#22c55e"

            strokeWidth="10"

            strokeLinecap="round"

            strokeLinejoin="round"

            strokeDasharray="20 10"
          />

        )}


        {/* ===================================================
            NODES
        =================================================== */}

        {roads.map((road) => (

          <circle
            key={`node-${road.id}`}

            cx={road.x1}

            cy={road.y1}

            r="9"

            fill="#facc15"
          />

        ))}


        {/* Destination node */}
        <circle
          cx="720"
          cy="280"
          r="9"
          fill="#facc15"
        />

      </svg>


      {/* =====================================================
          ROAD INFORMATION PANEL
      ===================================================== */}

      {selectedRoad && (

        <div
          style={{
            position: "absolute",

            right: "20px",

            top: "20px",

            width: "240px",

            padding: "20px",

            background:
              "rgba(5,8,12,0.96)",

            border:
              "1px solid #26313d",

            borderRadius: "14px",

            color: "white",

            boxShadow:
              "0 10px 30px rgba(0,0,0,0.4)",
          }}
        >


          <h3
            style={{
              marginTop: 0,
              fontSize: "22px",
            }}
          >
            Road #{selectedRoad.id}
          </h3>


          <p
            style={{
              color: "#9ca3af",
              marginBottom: "6px",
            }}
          >
            Status
          </p>


          <strong
            style={{
              color:
                failedRoad ===
                selectedRoad.id

                  ? "#ef4444"

                  : selectedRoad.critical

                  ? "#ef4444"

                  : "#22d3ee",

              fontSize: "18px",
            }}
          >

            {failedRoad ===
            selectedRoad.id

              ? "BLOCKED"

              : selectedRoad.critical

              ? "CRITICAL"

              : "NORMAL"}

          </strong>


          {/* =================================================
              SIMULATE FAILURE
          ================================================= */}

          {selectedRoad.critical &&
            failedRoad !==
              selectedRoad.id && (

            <button
              onClick={
                simulateFailure
              }

              style={{
                width: "100%",

                marginTop: "20px",

                padding: "12px",

                border: "none",

                borderRadius: "8px",

                background:
                  "#ef4444",

                color: "white",

                cursor: "pointer",

                fontWeight: "600",

                fontSize: "15px",
              }}
            >
              Simulate Failure
            </button>

          )}


          {/* =================================================
              CLOSE
          ================================================= */}

          <button

            onClick={() =>
              setSelectedRoad(null)
            }

            style={{
              width: "100%",

              marginTop: "10px",

              padding: "10px",

              background:
                "transparent",

              color: "#9ca3af",

              border:
                "1px solid #374151",

              borderRadius: "8px",

              cursor: "pointer",
            }}
          >
            Close
          </button>


        </div>
      )}


      {/* =====================================================
          FAILURE STATUS
      ===================================================== */}

      {failedRoad && (

        <div
          style={{
            position: "absolute",

            left: "20px",

            bottom: "20px",

            padding:
              "14px 18px",

            background:
              "#450a0a",

            border:
              "1px solid #ef4444",

            borderRadius: "10px",

            color: "#fca5a5",

            fontWeight: "600",
          }}
        >
          ⚠ Road #{failedRoad} blocked
        </div>

      )}


      {/* =====================================================
          ALTERNATE ROUTE STATUS
      ===================================================== */}

      {showAlternate && (

        <div
          style={{
            position: "absolute",

            left: "20px",

            bottom: "75px",

            padding:
              "14px 18px",

            background:
              "#052e16",

            border:
              "1px solid #22c55e",

            borderRadius: "10px",

            color: "#86efac",

            fontWeight: "600",
          }}
        >
          ✓ Alternate route identified
        </div>

      )}


      {/* =====================================================
          ROUTE COMPARISON
      ===================================================== */}

      {routeData && (

        <div
          style={{
            position: "absolute",

            right: "20px",

            bottom: "20px",

            width: "280px",

            padding: "18px",

            background:
              "rgba(5,8,12,0.97)",

            border:
              "1px solid #22c55e",

            borderRadius: "14px",

            color: "white",

            boxShadow:
              "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >


          <h3
            style={{
              marginTop: 0,

              marginBottom:
                "18px",

              fontSize: "20px",
            }}
          >
            Route Comparison
          </h3>


          {/* ORIGINAL ROUTE */}

          <div
            style={{
              display: "flex",

              justifyContent:
                "space-between",

              marginBottom:
                "12px",
            }}
          >

            <span
              style={{
                color: "#9ca3af",
              }}
            >
              Original Route
            </span>


            <strong>
              {(
                routeData.original /
                100
              ).toFixed(2)}{" "}
              km
            </strong>

          </div>


          {/* ALTERNATE ROUTE */}

          <div
            style={{
              display: "flex",

              justifyContent:
                "space-between",

              marginBottom:
                "12px",
            }}
          >

            <span
              style={{
                color: "#9ca3af",
              }}
            >
              Alternate Route
            </span>


            <strong
              style={{
                color: "#22c55e",
              }}
            >
              {(
                routeData.alternate /
                100
              ).toFixed(2)}{" "}
              km
            </strong>

          </div>


          {/* EXTRA DISTANCE */}

          <div
            style={{
              display: "flex",

              justifyContent:
                "space-between",

              marginBottom:
                "16px",
            }}
          >

            <span
              style={{
                color: "#9ca3af",
              }}
            >
              Extra Distance
            </span>


            <strong
              style={{
                color: "#facc15",
              }}
            >
              +

              {(
                (
                  routeData.alternate -
                  routeData.original
                ) / 100
              ).toFixed(2)}

              {" "}km
            </strong>

          </div>


          {/* STATUS */}

          <div
            style={{
              padding: "10px",

              background:
                "#052e16",

              borderRadius: "8px",

              textAlign: "center",

              color: "#86efac",

              fontWeight: "600",
            }}
          >
            ✓ Alternate route available
          </div>


          {/* =================================================
              RESET SIMULATION
          ================================================= */}

          <button

            onClick={
              resetSimulation
            }

            style={{
              width: "100%",

              marginTop: "12px",

              padding: "11px",

              background:
                "transparent",

              color: "#22d3ee",

              border:
                "1px solid #22d3ee",

              borderRadius: "8px",

              cursor: "pointer",

              fontWeight: "600",

              fontSize: "14px",
            }}
          >
            ↻ Reset Simulation
          </button>


        </div>
      )}

    </div>
  );
}


export default NetworkMap;