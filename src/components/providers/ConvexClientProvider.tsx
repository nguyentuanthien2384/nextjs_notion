"use client";

import { ClerkProvider, useAuth } from "@clerk/nextjs";
import { ConvexReactClient } from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { createContext, useContext, useState, type ReactNode } from "react";

const WorkspaceContext = createContext(false);

export function useWorkspaceConfigured() {
  return useContext(WorkspaceContext);
}

function ConnectedWorkspace({
  children,
  convexUrl,
}: {
  children: ReactNode;
  convexUrl: string;
}) {
  const [convex] = useState(() => new ConvexReactClient(convexUrl));

  return (
    <ClerkProvider
      signInUrl={process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || "/auth/login"}
      signUpUrl={process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "/auth/register"}
    >
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <WorkspaceContext.Provider value={true}>
          {children}
        </WorkspaceContext.Provider>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

export function ConvexClientProvider({
  children,
  convexUrl,
}: {
  children: ReactNode;
  convexUrl?: string;
}) {
  if (!convexUrl) {
    return children;
  }

  return <ConnectedWorkspace convexUrl={convexUrl}>{children}</ConnectedWorkspace>;
}
