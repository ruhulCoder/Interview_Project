import { useEffect } from "react";
import { Button, Result } from "antd";
import { useLocation } from "react-router-dom";

export const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <Result
        title="404"
        status="404"
        subTitle="Oops! Page not found"
        extra={
          <Button type="primary" href="/">
            Return to Home
          </Button>
        }
      />
    </div>
  );
};
