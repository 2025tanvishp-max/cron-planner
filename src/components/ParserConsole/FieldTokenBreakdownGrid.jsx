function FieldTokenBreakdownGrid({ expression }) {

  const fields =
    expression
      .trim()
      .split(/\s+/);

  if (fields.length !== 5)
    return null;

  const tokens = [
    {
      icon: "⏱",
      title: "MINUTE",
      value: fields[0],
      desc: "Execution Interval",
    },
    {
      icon: "🕒",
      title: "HOUR",
      value: fields[1],
      desc: "Hour Window",
    },
    {
      icon: "📅",
      title: "DOM",
      value: fields[2],
      desc: "Day Of Month",
    },
    {
      icon: "🗓",
      title: "MONTH",
      value: fields[3],
      desc: "Month Range",
    },
    {
      icon: "🌎",
      title: "DOW",
      value: fields[4],
      desc: "Week Schedule",
    },
  ];

  return (
    <div className="token-grid">

      {tokens.map(
        (token) => (
          <div
            key={token.title}
            className="token-card"
          >

            <div className="token-icon">
              {token.icon}
            </div>

            <h3>
              {token.title}
            </h3>

            <p>
              {token.value}
            </p>

            <small>
              {token.desc}
            </small>

          </div>
        )
      )}

    </div>
  );
}

export default FieldTokenBreakdownGrid;