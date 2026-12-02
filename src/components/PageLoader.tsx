interface PageLoaderProps {
  message?: string;
}

export default function PageLoader({
  message = "Loading page...",
}: PageLoaderProps) {

  return (
    <div
      className="page-loader"
      role="status"
      aria-live="polite"
    >
      <div
        className="loading-spinner"
        aria-hidden="true"
      />

      <p>{message}</p>
    </div>
  );
}