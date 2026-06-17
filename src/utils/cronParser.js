export function parseCronExpression(expression) {
  const fields = expression.trim().split(/\s+/)

  if (fields.length !== 5) {
    throw new Error("Cron expression must contain exactly 5 fields")
  }

  return {
    minute: expandField(fields[0], 0, 59),
    hour: expandField(fields[1], 0, 23),
    dayOfMonth: expandField(fields[2], 1, 31),
    month: expandField(fields[3], 1, 12),
    dayOfWeek: expandField(fields[4], 0, 6),
  }
}

function expandField(field, min, max) {
  const result = new Set()

  const parts = field.split(",")

  for (const part of parts) {

    // *

    if (part === "*") {
      for (let i = min; i <= max; i++) {
        result.add(i)
      }
      continue
    }

    // */15 or 1-10/2

    if (part.includes("/")) {
      const [rangePart, stepPart] = part.split("/")

      const step = Number(stepPart)

      let start = min
      let end = max

      if (rangePart !== "*") {

        if (rangePart.includes("-")) {
          ;[start, end] = rangePart
            .split("-")
            .map(Number)
        } else {
          start = Number(rangePart)
        }
      }

      for (let i = start; i <= end; i += step) {
        result.add(i)
      }

      continue
    }

    // 1-10

    if (part.includes("-")) {

      const [start, end] = part
        .split("-")
        .map(Number)

      for (let i = start; i <= end; i++) {
        result.add(i)
      }

      continue
    }

    // single value

    result.add(Number(part))
  }

  return [...result].sort((a, b) => a - b)
}