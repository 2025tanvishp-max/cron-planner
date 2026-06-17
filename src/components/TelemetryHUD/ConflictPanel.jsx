function ConflictPanel({
  conflicts,
}) {

  return (
    <section className="conflict-panel">

      <h3>
        Conflict Detection
      </h3>

      {conflicts.length === 0 ? (

        <div className="conflict-empty">
          No scheduling conflicts found.
        </div>

      ) : (

        <div className="conflict-list">

          {conflicts.map(
            (
              conflict,
              index
            ) => (
              <div
                key={index}
                className="conflict-item"
              >
                <strong>
                  {
                    conflict.time.toLocaleString()
                  }
                </strong>

                <br />

                {
                  conflict.jobs.join(
                    ", "
                  )
                }
              </div>
            )
          )}

        </div>

      )}

    </section>
  );

}

export default ConflictPanel;