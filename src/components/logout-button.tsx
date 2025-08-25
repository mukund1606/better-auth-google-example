"use client";

import { redirect } from "next/navigation";
import { Button } from "~/components/ui/button";
import { authClient } from "~/lib/auth-client";

const LogoutButton = () => {
  const handleLogout = async () => {
    await authClient.signOut();
    redirect("/");
  };
  return (
    <Button onClick={handleLogout} variant="outline">
      Logout
    </Button>
  );
};

export default LogoutButton;
