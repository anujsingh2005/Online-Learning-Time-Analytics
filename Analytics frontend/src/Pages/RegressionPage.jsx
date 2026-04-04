import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ScatterChart,
  Scatter,
  LineChart,
  Line,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { analyticsApi } from "../api/analyticsApi";

export default function RegressionPage() {
  const { data: sessions, isLoading: sessionsLoading } = useQuery({
    queryKey: ["sessions"],
    queryFn: analyticsApi.getSessions,
  });

  const { data: regression, isLoading: regressionLoading } = useQuery({
    queryKey: ["regression"],
    queryFn: analyticsApi.getRegression,
  });

  const { data: prediction, isLoading: predictionLoading } = useQuery({
    queryKey: ["prediction"],
    queryFn: analyticsApi.getPrediction,
  });

  const scatterData = useMemo(() => {
    if (!Array.isArray(sessions)) return [];
    return sessions.map((item, index) => ({
      day: index + 1,
      duration: Number(item.duration_min),
    }));
  }, [sessions]);

  const lineData = useMemo(() => {
    if (!regression || scatterData.length === 0) return [];
    const slope = Number(regression.slope ?? 0);
    const intercept = Number(regression.intercept ?? 0);

    return scatterData.map((point) => ({
      day: point.day,
      actual: point.duration,
      predicted: slope * point.day + intercept,
    }));
  }, [regression, scatterData]);

  const predictionData = useMemo(() => {
    if (!prediction || typeof prediction !== "object") return [];
    return Object.entries(prediction).map(([key, value], index) => ({
      label: key.replace("_", " "),
      day: index + 1,
      value: Number(value),
    }));
  }, [prediction]);

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <div className="card">
        <h1 className="page-title">Regression and Prediction</h1>
        <p className="muted">
          This page is using your backend regression and prediction endpoints.
        </p>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Regression Stats</h2>
        {regressionLoading ? (
          <p>Loading regression...</p>
        ) : (
          <div className="grid grid-3">
            <div><strong>Slope:</strong> {regression?.slope ?? "--"}</div>
            <div><strong>Intercept:</strong> {regression?.intercept ?? "--"}</div>
            <div><strong>R²:</strong> {regression?.r_squared ?? "--"}</div>
          </div>
        )}
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Actual vs Regression Line</h2>
        {sessionsLoading || regressionLoading ? (
          <p>Loading chart...</p>
        ) : (
          <div style={{ width: "100%", height: 360 }}>
            <ResponsiveContainer>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="#f97316" strokeWidth={3} />
                <Line type="monotone" dataKey="predicted" stroke="#ec4899" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Session Scatter Plot</h2>
        {sessionsLoading ? (
          <p>Loading scatter chart...</p>
        ) : (
          <div style={{ width: "100%", height: 360 }}>
            <ResponsiveContainer>
              <ScatterChart>
                <CartesianGrid />
                <XAxis type="number" dataKey="day" name="Day" />
                <YAxis type="number" dataKey="duration" name="Duration" />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter data={scatterData} fill="#fb923c" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Next Predictions</h2>
        {predictionLoading ? (
          <p>Loading prediction...</p>
        ) : (
          <div style={{ width: "100%", height: 360 }}>
            <ResponsiveContainer>
              <BarChart data={predictionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#fdba74" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}