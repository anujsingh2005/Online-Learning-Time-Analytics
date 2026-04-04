import { useQuery } from "@tanstack/react-query";
import { analyticsApi } from "../api/analyticsApi";

export default function Report() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["full-analysis"],
    queryFn: analyticsApi.getFullAnalysis,
  });

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "center" }}>
          <div>
            <h1 className="page-title">Full Analysis Report</h1>
            <p className="muted">
              Printable report fetched from your backend.
            </p>
          </div>
          <button className="button" onClick={() => window.print()}>
            Print / Export PDF
          </button>
        </div>
      </div>

      <div className="card">
        {isLoading ? <p>Loading full analysis...</p> : null}
        {isError ? <p style={{ color: "crimson" }}>{error.message}</p> : null}

        {!isLoading && !isError && (
          <pre
            style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              margin: 0,
              fontSize: "14px",
              lineHeight: 1.6,
            }}
          >
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}