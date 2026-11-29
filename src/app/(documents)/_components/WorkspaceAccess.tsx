"use client";

import { useAuth } from "@clerk/nextjs";
import { useConvexAuth } from "convex/react";
import Link from "next/link";
import type { ReactNode } from "react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function WorkspaceAccess({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const { isSignedIn } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (isAuthenticated) {
    return children;
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-2xl font-semibold">
        {isSignedIn ? "Workspace sign-in failed" : "Sign in to open your workspace"}
      </h1>
      {isSignedIn && (
        <p className="text-muted-foreground">
          Check the Clerk issuer configured on your Convex deployment.
        </p>
      )}
      <Link href={isSignedIn ? "/" : "/auth/login"} className="underline">
        {isSignedIn ? "Back to home" : "Sign in"}
      </Link>
    </div>
  );
}
