function Loader({ size = 40 }: { size?: number }) {
  return (
    <div
      className="animate-spin rounded-full"
      style={{
        width: size,
        height: size,
        border: `3px solid var(--brand-primary-light, #d6eef2)`,
        borderTopColor: 'var(--brand-primary)',
      }}
      role="status"
      aria-label="Loading"
    />
  );
}

export default Loader;
