import { useQuery } from "@tanstack/react-query";
import { analyticsApi } from "../api/analyticsApi";
import MetricCard from "../components/MetricCard";

export default function Dashboard() {
  const summaryQuery = useQuery({
    queryKey: ["summary"],
    queryFn: analyticsApi.getSummary,
  });

  const statsQuery = useQuery({
    queryKey: ["stats"],
    queryFn: analyticsApi.getStats,
  });

  const regressionQuery = useQuery({
    queryKey: ["regression"],
    queryFn: analyticsApi.getRegression,
  });

  const optimalQuery = useQuery({
    queryKey: ["optimal"],
    queryFn: analyticsApi.getOptimal,
  });

  const loading =
    summaryQuery.isLoading ||
    statsQuery.isLoading ||
    regressionQuery.isLoading ||
    optimalQuery.isLoading;

  const error =
    summaryQuery.error ||
    statsQuery.error ||
    regressionQuery.error ||
    optimalQuery.error;

  const summary = summaryQuery.data;
  const stats = statsQuery.data;
  const regression = regressionQuery.data;
  const optimal = optimalQuery.data;

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <section className="card">
        <h1 className="hero-title">Peach Floral Study Analytics Dashboard</h1>
        <p className="muted">
          Beautiful frontend connected to your real numerical mathematics backend.
        </p>
      </section>

      {loading ? <div className="card"><p>Loading dashboard...</p></div> : null}
      {error ? (
        <div className="card">
          <p style={{ color: "crimson" }}>{error.message}</p>
        </div>
      ) : null}

      {!loading && !error && (
        <section>
          <div className="page-title">Overview</div>
          <div className="grid grid-3">
            <MetricCard
              title="Total Study Sessions"
              value={summary?.total_sessions ?? "--"}
              subtitle="Fetched from backend"
            />
            <MetricCard
              title="Unique Subjects"
              value={summary?.subjects?.length ?? "--"}
              subtitle="Detected categories"
            />
            <MetricCard
              title="Mean Study Duration"
              value={stats?.mean ? `${stats.mean} min` : "--"}
              subtitle="Average study duration"
            />
            <MetricCard
              title="Standard Deviation"
              value={stats?.std_deviation ?? "--"}
              subtitle="Spread of session durations"
            />
            <MetricCard
              title="Regression R²"
              value={regression?.r_squared ?? "--"}
              subtitle="Trend accuracy"
            />
            <MetricCard
              title="Optimal Duration"
              value={
                optimal?.optimal_duration_min
                  ? `${optimal.optimal_duration_min} min`
                  : "--"
              }
              subtitle="Best productivity point"
            />
          </div>
        </section>
      )}
    </div>
  );
}