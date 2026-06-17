import { scheduleJobs } from "../../utils/priorityScheduler";

function PriorityQueuePanel({ jobs }) {

  const sortedJobs =
    scheduleJobs(jobs);

  return (
    <section className="priority-panel">

      <h3>
        Scheduler Queue
      </h3>

      {sortedJobs.length === 0 ? (
        <p>
          No jobs available.
        </p>
      ) : (
        sortedJobs.map(
          (job, index) => (
            <div
              key={index}
              className="queue-item"
            >

              <div>
                #{index + 1}
              </div>

              <div
                className={`priority-badge ${job.priority.toLowerCase()}`}
              >
                {job.priority}
              </div>

              <div className="queue-expression">
                {job.expression}
              </div>

            </div>
          )
        )
      )}

    </section>
  );
}

export default PriorityQueuePanel;