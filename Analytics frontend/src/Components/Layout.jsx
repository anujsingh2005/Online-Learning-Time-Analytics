import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

export default function Layout() {
  return (
    <div className="flower-bg">
      <NavBar />
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}