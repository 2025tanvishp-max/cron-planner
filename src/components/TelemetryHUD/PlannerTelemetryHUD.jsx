function PlannerTelemetryHUD({
  executionCount,
  timezone,
  parserStatus,
  conflictCount,
}) {

  const telemetry = [
    {
      icon: "⚡",
      value: executionCount,
      label: "Future Runs",
    },
    {
      icon: "🌎",
      value: timezone,
      label: "Timezone",
    },
    {
      icon: "✅",
      value: parserStatus,
      label: "Parser Status",
    },
    {
      icon: "🕒",
      value: "50",
      label: "Execution Window",
    },
    {
      icon: "⚠️",
      value: conflictCount,
      label: "Conflicts",
    },
  ];

  return (
    <section className="telemetry-panel">

      <h2>
        System Telemetry
      </h2>

      <div className="telemetry-grid">

        {telemetry.map(
          (item) => (
            <div
              key={item.label}
              className="telemetry-card"
            >

              <div className="telemetry-icon">
                {item.icon}
              </div>

              <p>
                {item.value}
              </p>

              <h3>
                {item.label}
              </h3>

            </div>
          )
        )}

      </div>

    </section>
  );
}

export default PlannerTelemetryHUD;