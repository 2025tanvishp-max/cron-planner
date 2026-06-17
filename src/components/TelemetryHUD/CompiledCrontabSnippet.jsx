function CompiledCrontabSnippet({ cron }) {

  const copyCron = async () => {
    try {
      await navigator.clipboard.writeText(cron);
      alert("Cron copied successfully!");
    } catch (error) {
      console.error(error);
    }
  };

  const exportCronFile = () => {

    const blob = new Blob(
      [cron],
      { type: "text/plain" }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      "schedule.cron";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="snippet-panel">

      <div className="snippet-header">

        <h2>
          Compiled Crontab Snippet
        </h2>

        <div className="snippet-actions">

          <button
            onClick={copyCron}
          >
            Copy
          </button>

          <button
            onClick={exportCronFile}
          >
            Export
          </button>

        </div>

      </div>

      <pre>
        {cron}
      </pre>

    </div>
  );
}

export default CompiledCrontabSnippet;