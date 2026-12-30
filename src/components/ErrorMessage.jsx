function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-message">
      <h3>Something went wrong!</h3>
      <p>{message || "Unable to load content."}</p>

      {onRetry && (
        <button onClick={onRetry} className="retry-btn">
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;