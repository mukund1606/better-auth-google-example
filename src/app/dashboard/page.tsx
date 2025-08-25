import { headers } from "next/headers";

import LogoutButton from "~/components/logout-button";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { auth } from "~/lib/auth";

const DashboardPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold">This is the dashboard</h1>
        <div className="flex items-center gap-2">
          <Avatar>
            <AvatarImage src={session?.user?.image ?? "1"} />
            <AvatarFallback>{session?.user?.name?.charAt(0)}</AvatarFallback>
          </Avatar>
          <p>Welcome, {session?.user?.name}</p>
        </div>
        <LogoutButton />
      </div>
    </div>
  );
};

export default DashboardPage;
