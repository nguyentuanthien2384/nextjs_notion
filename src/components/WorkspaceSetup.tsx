import Link from "next/link";

export default function WorkspaceSetup() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-2xl font-semibold">Workspace setup required</h1>
      <p className="text-muted-foreground">
        Configure Clerk and Convex in .env.local to enable sign-in and documents.
        See the setup steps in README.md.
      </p>
      <Link href="/" className="underline">
        Back to home
      </Link>
    </div>
  );
}
