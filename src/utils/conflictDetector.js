export function detectConflicts(
  allJobs
) {

  const conflicts = [];

  const executionMap =
    new Map();

  allJobs.forEach(
    (job) => {

      job.executions.forEach(
        (time) => {

          const key =
            new Date(time)
              .getTime();

          if (
            !executionMap.has(
              key
            )
          ) {

            executionMap.set(
              key,
              []
            );

          }

          executionMap
            .get(key)
            .push(job.name);

        }
      );

    }
  );

  executionMap.forEach(
    (jobs, timestamp) => {

      if (
        jobs.length > 1
      ) {

        conflicts.push({
          time:
            new Date(
              timestamp
            ),
          jobs,
        });

      }

    }
  );

  return conflicts;

}