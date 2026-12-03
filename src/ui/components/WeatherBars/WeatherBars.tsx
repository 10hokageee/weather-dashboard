import { curveCatmullRom, line } from "d3-shape";
import { useMemo } from "react";
import type { WeatherPoint } from "../../../types/weather";

const yLabels = [
  { label: "Rainy", value: 100 },
  { label: "Sunny", value: 66 },
  { label: "Heavy", value: 33 },
];

type WeatherBarsProps = {
  data: WeatherPoint[];
};

export const WeatherBars: React.FC<WeatherBarsProps> = ({ data }) => {
  const width = 297;
  const height = 226;
  const padding = { top: 24, right: 37, bottom: 36, left: 64 };

  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const points = useMemo(() => {
    const stepX = chartWidth / (data.length - 1);

    return data.map((item, index) => {
      const x = padding.left + index * stepX;
      const y = padding.top + chartHeight - (item.value / 100) * chartHeight;
      const capY =
        padding.top + chartHeight - (item.capValue / 100) * chartHeight;

      return { ...item, x, y, capY };
    });
  }, [data, chartWidth, chartHeight]);

  const smoothPath = useMemo(() => {
    const lineGenerator = line<(typeof points)[0]>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(curveCatmullRom.alpha(0.5));

    return lineGenerator(points) || "";
  }, [points]);

  const bottomY = padding.top + chartHeight;
  return (
    <div className="self-start w-full xl:w-[297px] max-w-full min-w-0">
      <h1 className="font-medium text-lg sm:text-[20px]/[24px] weather-bars-text-primary mb-5 sm:mb-[33px]">
        Chance Of Rain
      </h1>

      {data.length < 2 && (
        <p className="weather-bars-text-primary">
          Insufficient data for the graph
        </p>
      )}

      <div className="w-full max-w-[297px] rounded-2xl weather-bars">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
        >
          <defs>
            <linearGradient id="lineFade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e88e5" stopOpacity="1" />
              <stop offset="65%" stopColor="#1e88e5" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#1e88e5" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {yLabels.map((item) => {
            const yPos =
              padding.top + chartHeight - (item.value / 100) * chartHeight;

            return (
              <g key={item.label}>
                <text
                  x={padding.left - 16}
                  y={yPos + 4}
                  textAnchor="end"
                  className="weather-bars-primary-fill text-[12px]/[15px] font-normal"
                >
                  {item.label}
                </text>

                <line
                  x1={padding.left - 6}
                  y1={yPos}
                  x2={width - padding.right + 10}
                  y2={yPos}
                  stroke="#26292e"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {points.map((p) => (
            <g key={p.time}>
              <line
                x1={p.x}
                y1={bottomY}
                x2={p.x}
                y2={p.capY}
                stroke="#232325"
                strokeWidth="5"
                strokeLinecap="round"
              />

              <line
                x1={p.x}
                y1={bottomY}
                x2={p.x}
                y2={p.y}
                stroke="#BAD4EB"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          ))}

          <path
            d={smoothPath}
            fill="none"
            stroke="url(#lineFade)"
            strokeWidth="1.75"
          />

          {points.map((p) => (
            <g key={p.time}>
              <circle
                cx={p.x}
                cy={p.y}
                r="4.5"
                fill="#7cc0ff"
                stroke="#1e88e5"
                strokeWidth="1.5"
              />

              <text
                x={p.x}
                y={bottomY + 24}
                textAnchor="middle"
                className="weather-bars-primary-fill text-[12px]/[15px] font-normal"
              >
                {p.time}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
