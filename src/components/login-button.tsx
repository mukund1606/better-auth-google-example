"use client";

import { Button } from "~/components/ui/button";
import { authClient } from "~/lib/auth-client";

const LoginButton = () => {
  const handleLogin = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
  };
  return (
    <Button onClick={handleLogin} variant="outline">
      Login
    </Button>
  );
};

export default LoginButton;
