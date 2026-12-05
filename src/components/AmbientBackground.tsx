export function AmbientBackground() {
  return (
    <div
      data-print-hide="true"
      className="ambient-bg no-print"
      aria-hidden="true"
    >
      <div className="ocean-wave-layer" />
      <div className="ambient-orb orb-deep" />
      <div className="ambient-orb orb-bright" />
      <div className="ambient-orb orb-mist" />
      <div className="grid-overlay" />
    </div>
  );
}
