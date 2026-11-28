import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import { useAuth } from "./authorization.jsx";
import Onboarding from "./Onboarding.jsx";

function Layout() {
  const { user } = useAuth();

  // If no user → show onboarding
  if (!user) {
    return <Onboarding />;
  }

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "60px" }}>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
