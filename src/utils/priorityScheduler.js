const weights = {
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};

export function scheduleJobs(
  jobs
) {
  return [...jobs].sort(
    (a, b) =>
      weights[b.priority] -
      weights[a.priority]
  );
}