export function translateCron(expression) {
  const fields = expression.trim().split(/\s+/);

  if (fields.length !== 5) {
    return null;
  }

  return [
    translateMinute(fields[0]),
    translateHour(fields[1]),
    translateDayOfMonth(fields[2]),
    translateMonth(fields[3]),
    translateDayOfWeek(fields[4]),
  ];
}

function translateMinute(field) {
  if (field.startsWith("*/")) {
    return `Every ${field.split("/")[1]} minutes`;
  }

  if (field === "*") {
    return "Every minute";
  }

  return `Minute: ${field}`;
}

function translateHour(field) {
  if (field === "*") {
    return "Every hour";
  }

  if (field.includes("-")) {
    const [start, end] = field.split("-");
    return `Between ${start}:00 and ${end}:59`;
  }

  return `Hour: ${field}`;
}

function translateDayOfMonth(field) {
  return field === "*"
    ? "Every day of month"
    : `Day of month: ${field}`;
}

function translateMonth(field) {
  return field === "*"
    ? "Every month"
    : `Month: ${field}`;
}

function translateDayOfWeek(field) {
  if (field === "1-5") {
    return "Monday through Friday";
  }

  return field === "*"
    ? "Every day of week"
    : `Day of week: ${field}`;
}