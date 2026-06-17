function CronJobInput({
  index,
  value,
  onChange,
  onRemove,
  canRemove,
}) {
  return (
    <div className="cron-job-card">

      <div className="cron-job-header">
        <h3>
          Cron Job {index + 1}
        </h3>

        {canRemove && (
          <button
            className="remove-job-btn"
            onClick={() => onRemove(index)}
          >
            Remove
          </button>
        )}
      </div>

      <input
        type="text"
        value={value}
        placeholder="*/15 * * * *"
        onChange={(e) =>
          onChange(index, e.target.value)
        }
      />

    </div>
  );
}

export default CronJobInput;