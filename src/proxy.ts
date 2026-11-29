import { getWorkspaceUrl } from "@/lib/workspace-config";
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

const isProtectedRoute = createRouteMatcher(["/documents(.*)"]);

const clerk = clerkMiddleware(
  async (auth, request) => {
    if (isProtectedRoute(request)) {
      await auth.protect();
    }
  },
  {
    signInUrl:
      process.env.CLERK_SIGN_IN_URL ||
      process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL ||
      "/auth/login",
  },
);

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  return getWorkspaceUrl() ? clerk(request, event) : NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
