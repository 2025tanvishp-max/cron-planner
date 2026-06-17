function DependencyGraphPanel() {

  const graph = [
    {
      from: "Database Backup",
      to: "Generate Report",
    },
    {
      from: "Generate Report",
      to: "Email Report",
    },
  ];

  return (
    <section className="dependency-panel">

      <h3>
        Dependency Graph
      </h3>

      {graph.map(
        (edge, index) => (
          <div
            key={index}
            className="dependency-edge"
          >

            <span>
              {edge.from}
            </span>

            <span>
              ↓
            </span>

            <span>
              {edge.to}
            </span>

          </div>
        )
      )}

    </section>
  );
}

export default DependencyGraphPanel;