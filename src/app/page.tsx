import LoginButton from "~/components/login-button";

export default function HomePage() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold">This is the home page</h1>
        <LoginButton />
      </div>
    </div>
  );
}
