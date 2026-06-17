export function generateNextExecutions(
  cronData,
  limit = 50
) {
  const executions = [];

  let current = new Date();

  current.setSeconds(0);
  current.setMilliseconds(0);

  while (executions.length < limit) {

    const minuteMatch =
      cronData.minute.includes(
        current.getMinutes()
      );

    const hourMatch =
      cronData.hour.includes(
        current.getHours()
      );

    const dayMatch =
      cronData.dayOfMonth.includes(
        current.getDate()
      );

    const monthMatch =
      cronData.month.includes(
        current.getMonth() + 1
      );

    const dowMatch =
      cronData.dayOfWeek.includes(
        current.getDay()
      );

    if (
      minuteMatch &&
      hourMatch &&
      dayMatch &&
      monthMatch &&
      dowMatch
    ) {
      executions.push(
        new Date(current)
      );
    }

    current.setMinutes(
      current.getMinutes() + 1
    );
  }

  return executions;
}