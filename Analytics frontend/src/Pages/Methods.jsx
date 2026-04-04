import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
} from "recharts";
import { analyticsApi } from "../api/analyticsApi";

export default function Methods() {
  const [xValue, setXValue] = useState(3.5);
  const [tEnd, setTEnd] = useState(10);

  const { data: integration, isLoading: integrationLoading } = useQuery({
    queryKey: ["integration"],
    queryFn: analyticsApi.getIntegration,
  });

  const { data: interpolation, isLoading: interpolationLoading } = useQuery({
    queryKey: ["interpolation", xValue],
    queryFn: () => analyticsApi.getInterpolation(xValue),
  });

  const { data: ode, isLoading: odeLoading } = useQuery({
    queryKey: ["ode", tEnd],
    queryFn: () => analyticsApi.getODE(tEnd),
  });

  const { data: optimal, isLoading: optimalLoading } = useQuery({
    queryKey: ["optimal"],
    queryFn: analyticsApi.getOptimal,
  });

  const odeChartData = useMemo(() => {
    if (!ode) return [];
    const t = ode.t || [];
    const y = ode.y || [];
    return t.map((time, index) => ({
      t: Number(time),
      y: Number(y[index]),
    }));
  }, [ode]);

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <div className="card">
        <h1 className="page-title">Numerical Methods Explorer</h1>
        <p className="muted">
          This page is fully connected to your backend numerical methods.
        </p>
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Integration</h2>
        {integrationLoading ? (
          <p>Loading integration...</p>
        ) : (
          <div className="grid grid-3">
            <div>
              <strong>Trapezoidal:</strong> {integration?.trapezoidal ?? "--"}
            </div>
            <div>
              <strong>Simpson's:</strong> {integration?.simpsons ?? "--"}
            </div>
            <div>
              <strong>Meaning:</strong> Total study effort under the curve
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Interpolation</h2>
        <label>Estimate at day X = {xValue}</label>
        <input
          type="range"
          min="1"
          max="10"
          step="0.1"
          value={xValue}
          onChange={(e) => setXValue(Number(e.target.value))}
        />

        {interpolationLoading ? (
          <p>Loading interpolation...</p>
        ) : (
          <div className="grid grid-3">
            <div>
              <strong>Lagrange:</strong> {interpolation?.lagrange ?? "--"}
            </div>
            <div>
              <strong>Newton:</strong> {interpolation?.newton ?? "--"}
            </div>
            <div>
              <strong>X:</strong> {xValue}
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>ODE Retention Curve</h2>
        <label>Simulate until day T = {tEnd}</label>
        <input
          type="range"
          min="1"
          max="30"
          step="1"
          value={tEnd}
          onChange={(e) => setTEnd(Number(e.target.value))}
        />

        {odeLoading ? (
          <p>Loading ODE...</p>
        ) : (
          <div style={{ width: "100%", height: 360 }}>
            <ResponsiveContainer>
              <LineChart data={odeChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="t" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="y" stroke="#f97316" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="card">
        <h2 style={{ marginTop: 0 }}>Optimal Duration</h2>
        {optimalLoading ? (
          <p>Loading optimal duration...</p>
        ) : (
          <div className="grid grid-3">
            <div>
              <strong>Optimal Duration:</strong>{" "}
              {optimal?.optimal_duration_min ?? "--"} min
            </div>
            <div>
              <strong>Method:</strong> Bisection / Root finding
            </div>
            <div>
              <strong>Meaning:</strong> Best productivity point
            </div>
          </div>
        )}
      </div>
    </div>
  );
}