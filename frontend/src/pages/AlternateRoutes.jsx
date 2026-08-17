import { useState } from "react";
import {
  Route,
  MapPin,
  GitBranch,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const routeData = [
  {
    id: 1,
    name: "Primary Alternate",
    option: "#1",
    distance: "7.84 km",
    extra: "+0.10 km",
    time: "14 min",
    resilience: "92.4",
    recommended: true,
  },
  {
    id: 2,
    name: "Secondary Route",
    option: "#2",
    distance: "8.31 km",
    extra: "+0.57 km",
    time: "16 min",
    resilience: "88.7",
    recommended: false,
  },
  {
    id: 3,
    name: "Emergency Route",
    option: "#3",
    distance: "9.12 km",
    extra: "+1.38 km",
    time: "19 min",
    resilience: "81.5",
    recommended: false,
  },
];

function AlternateRoutes() {
  const [activeRoute, setActiveRoute] = useState(null);

  const handleUseRoute = (route) => {
    setActiveRoute(route);
  };

  return (
    <div className="space-y-6">

      {/* ================= CURRENT EVENT ================= */}

      <div
        className="
          rounded-2xl
          border border-red-500/30
          bg-red-500/[0.04]
          p-6
        "
      >
        <div className="flex items-center gap-4">

          <div
            className="
              w-12 h-12
              rounded-xl
              bg-red-500/10
              flex
              items-center
              justify-center
            "
          >
            <GitBranch
              size={24}
              className="text-red-400"
            />
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase">
              Current Network Event
            </p>

            <h3 className="text-xl font-bold mt-1">
              Road #2 is blocked
            </h3>

            <p className="text-gray-500 mt-1">
              3 alternative routes identified.
            </p>
          </div>

        </div>
      </div>


      {/* ================= ACTIVE ROUTE ================= */}

      {activeRoute && (
        <div
          className="
            rounded-2xl
            border border-cyan-400/30
            bg-cyan-400/[0.04]
            p-6
          "
        >

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div
                className="
                  w-12 h-12
                  rounded-xl
                  bg-cyan-400/10
                  flex
                  items-center
                  justify-center
                "
              >
                <CheckCircle2
                  size={25}
                  className="text-cyan-400"
                />
              </div>

              <div>

                <p className="text-xs text-cyan-400 uppercase">
                  Active Route
                </p>

                <h3 className="text-xl font-bold">
                  {activeRoute.name}
                </h3>

                <p className="text-gray-500 mt-1">
                  Route {activeRoute.option} selected for navigation.
                </p>

              </div>

            </div>

            <div className="text-right">

              <p className="text-xs text-gray-500">
                Distance
              </p>

              <p className="text-xl font-bold text-cyan-400">
                {activeRoute.distance}
              </p>

            </div>

          </div>

        </div>
      )}


      {/* ================= ROUTES ================= */}

      <div className="space-y-5">

        {routeData.map((route) => {

          const isActive =
            activeRoute?.id === route.id;

          return (
            <div
              key={route.id}
              className={`
                rounded-2xl
                border
                p-6
                transition-all
                duration-200

                ${
                  isActive
                    ? "border-cyan-400 bg-cyan-400/[0.05]"
                    : route.recommended
                    ? "border-green-500/50 bg-green-500/[0.03]"
                    : "border-white/10 bg-white/[0.02]"
                }

                hover:border-cyan-400/40
              `}
            >

              {/* TOP */}

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <div
                    className="
                      w-12 h-12
                      rounded-xl
                      bg-cyan-400/10
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Route
                      size={23}
                      className="text-cyan-400"
                    />
                  </div>

                  <div>

                    <div className="flex items-center gap-3">

                      <h3 className="text-xl font-bold">
                        {route.name}
                      </h3>

                      {route.recommended && (
                        <span
                          className="
                            px-3
                            py-1
                            rounded-full
                            bg-green-500/10
                            text-green-400
                            text-xs
                            font-semibold
                          "
                        >
                          RECOMMENDED
                        </span>
                      )}

                      {isActive && (
                        <span
                          className="
                            px-3
                            py-1
                            rounded-full
                            bg-cyan-400/10
                            text-cyan-400
                            text-xs
                            font-semibold
                          "
                        >
                          ACTIVE ROUTE
                        </span>
                      )}

                    </div>

                    <p className="text-gray-500 mt-1">
                      Route option {route.option}
                    </p>

                  </div>

                </div>


                {/* BUTTON */}

                <button
                  onClick={() =>
                    handleUseRoute(route)
                  }
                  disabled={isActive}
                  className={`
                    px-6
                    py-3
                    rounded-xl
                    font-semibold
                    transition

                    ${
                      isActive
                        ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 cursor-default"
                        : route.recommended
                        ? "bg-green-500 text-black hover:bg-green-400"
                        : "border border-white/10 text-white hover:bg-white/5"
                    }
                  `}
                >
                  {isActive ? "Route Active" : "Use Route"}
                </button>

              </div>


              {/* DETAILS */}

              <div className="grid grid-cols-4 gap-4 mt-6">

                {/* DISTANCE */}

                <div
                  className="
                    p-4
                    rounded-xl
                    border border-white/5
                    bg-black/20
                  "
                >

                  <div className="flex items-center gap-2">

                    <MapPin
                      size={18}
                      className="text-gray-500"
                    />

                    <span className="text-sm text-gray-500">
                      Distance
                    </span>

                  </div>

                  <p className="text-xl font-bold mt-3">
                    {route.distance}
                  </p>

                </div>


                {/* EXTRA DISTANCE */}

                <div
                  className="
                    p-4
                    rounded-xl
                    border border-white/5
                    bg-black/20
                  "
                >

                  <div className="flex items-center gap-2">

                    <GitBranch
                      size={18}
                      className="text-gray-500"
                    />

                    <span className="text-sm text-gray-500">
                      Extra Distance
                    </span>

                  </div>

                  <p className="text-xl font-bold text-green-400 mt-3">
                    {route.extra}
                  </p>

                </div>


                {/* TIME */}

                <div
                  className="
                    p-4
                    rounded-xl
                    border border-white/5
                    bg-black/20
                  "
                >

                  <div className="flex items-center gap-2">

                    <Clock
                      size={18}
                      className="text-gray-500"
                    />

                    <span className="text-sm text-gray-500">
                      Estimated Time
                    </span>

                  </div>

                  <p className="text-xl font-bold mt-3">
                    {route.time}
                  </p>

                </div>


                {/* RESILIENCE */}

                <div
                  className="
                    p-4
                    rounded-xl
                    border border-white/5
                    bg-black/20
                  "
                >

                  <div className="flex items-center gap-2">

                    <ShieldCheck
                      size={18}
                      className="text-gray-500"
                    />

                    <span className="text-sm text-gray-500">
                      Resilience
                    </span>

                  </div>

                  <p className="text-xl font-bold text-green-400 mt-3">
                    {route.resilience}
                  </p>

                </div>

              </div>


              {/* ACTIVE MESSAGE */}

              {isActive && (
                <div
                  className="
                    mt-5
                    p-4
                    rounded-xl
                    bg-cyan-400/5
                    border border-cyan-400/20
                    flex items-center gap-3
                  "
                >

                  <CheckCircle2
                    size={20}
                    className="text-cyan-400"
                  />

                  <div>

                    <p className="font-semibold text-cyan-400">
                      Route activated successfully
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Navigation will use this alternate
                      corridor while Road #2 remains blocked.
                    </p>

                  </div>

                </div>
              )}

            </div>
          );
        })}

      </div>


      {/* ================= DECISION SUMMARY ================= */}

      <div
        className="
          rounded-2xl
          border border-white/10
          bg-white/[0.02]
          p-6
        "
      >

        <div className="flex items-center gap-3 mb-5">

          <AlertTriangle
            size={21}
            className="text-yellow-400"
          />

          <h3 className="text-lg font-semibold">
            Route Decision Summary
          </h3>

        </div>


        <div className="grid grid-cols-3 gap-5">

          <div>

            <p className="text-xs text-gray-500">
              BLOCKED ROAD
            </p>

            <p className="text-lg font-bold mt-1">
              Road #2
            </p>

          </div>


          <div>

            <p className="text-xs text-gray-500">
              AVAILABLE ALTERNATIVES
            </p>

            <p className="text-lg font-bold text-green-400 mt-1">
              3 Routes
            </p>

          </div>


          <div>

            <p className="text-xs text-gray-500">
              BEST OPTION
            </p>

            <p className="text-lg font-bold text-cyan-400 mt-1">
              Primary Alternate
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AlternateRoutes;