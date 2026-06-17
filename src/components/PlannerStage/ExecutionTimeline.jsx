function ExecutionTimeline({ executions }) {
  return (
    <div className="timeline-panel">
      <h2>Next 50 Executions</h2>

      <div className="execution-list">
        {executions.map((execution, index) => (
          <div
            key={index}
            className="execution-item"
          >
            {execution.toLocaleString()}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExecutionTimeline;