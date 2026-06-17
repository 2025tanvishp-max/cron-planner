function TranslationPanel({ translations }) {
  return (
    <div className="translation-panel">
      <h2>Cron Description</h2>

      {translations.map((item, index) => (
        <p key={index}>✓ {item}</p>
      ))}
    </div>
  );
}

export default TranslationPanel;