export function AmbientBackground() {
  return (
    <div
      data-print-hide="true"
      className="ambient-bg no-print"
      aria-hidden="true"
    >
      <div className="ambient-orb orb-indigo" />
      <div className="ambient-orb orb-cyan" />
      <div className="grid-overlay" />
    </div>
  );
}
