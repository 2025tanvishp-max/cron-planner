import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function HorizontalGanttTimeline({ executions }) {

  const data = executions
    .slice(0, 20)
    .map((date, index) => ({
      name: date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      value: index + 1,
    }));

  return (
    <div className="timeline-panel">

      <h2>Execution Timeline</h2>

      <div className="timeline-chart">

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis dataKey="name" />

            <YAxis hide />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#60a5fa"
              strokeWidth={3}
              dot={{ r: 5 }}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default HorizontalGanttTimeline;