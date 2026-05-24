interface LoaderProps {
  label?: string;
}

function Loader({ label = "Loading..." }: LoaderProps) {
  return (
    <div className="status-card" role="status" aria-live="polite">
      <div className="loader-ring" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;
