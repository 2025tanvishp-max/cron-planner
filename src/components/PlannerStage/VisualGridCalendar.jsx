import { Calendar, dateFnsLocalizer }
from "react-big-calendar";

import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";

const locales = {};

const localizer =
  dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
  });

function VisualGridCalendar({
  executions,
}) {

  const events =
    executions.map((date) => ({
      title: "Cron Trigger",
      start: date,
      end: date,
    }));

  return (
    <div
      style={{
        height: "600px",
        marginTop: "30px",
      }}
    >
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
      />
    </div>
  );
}

export default VisualGridCalendar;