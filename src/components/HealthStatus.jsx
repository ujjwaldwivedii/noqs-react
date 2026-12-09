function HealthStatus({ health }) {
  const labels = {
    checking: "Checking server…",
    online: "Server online",
    offline: "Server offline",
  };

  return (
    <p className={`health health-${health.status}`} role="status">
      {labels[health.status]}
    </p>
  );
}

export default HealthStatus;