
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isAdmin } from "../services/adminService";

function ProtectedRoute() {
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkAccess() {
      const result = await isAdmin();
      setAuthorized(result);
    }

    checkAccess();
  }, []);

  if (authorized === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <p className="text-chocolate">Verificando acceso...</p>
      </div>
    );
  }

  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
