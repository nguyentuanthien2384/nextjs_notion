"use client";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { useWorkspaceConfigured } from "@/components/providers/ConvexClientProvider";
import { ArrowRight } from "lucide-react";
import { SignUpButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";

const actionClassName = "rounded-[5px] py-3 px-5 cursor-pointer";

export default function Heading() {
  const isConfigured = useWorkspaceConfigured();

  return (
    <div className="max-w-3xl mx-auto text-center">
      <h1 className="text-3xl font-bold sm:text-5xl md:text-6xl">
        Your Ideas, Documents, & Plans. Unified. Welcome to{" "}
        <span className="underline">Jotion</span>
      </h1>
      <p className="text-base sm:text-xl md:text-2xl my-3">
        Jotion is the connected workspace where <br /> better, faster work
        happens.
      </p>
      {isConfigured ? (
        <WorkspaceAction />
      ) : (
        <Button asChild size={null} className={actionClassName}>
          <Link href="/auth/register">
            Get Jotion Free <ArrowRight />
          </Link>
        </Button>
      )}
    </div>
  );
}

function WorkspaceAction() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <div className="flex justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (isSignedIn) {
    return (
      <Button asChild size={null} className={actionClassName}>
        <Link href="/documents">
          Enter Jotion <ArrowRight />
        </Link>
      </Button>
    );
  }

  return (
    <SignUpButton mode="modal" fallbackRedirectUrl="/documents">
      <Button size={null} className={actionClassName}>
        Get Jotion Free <ArrowRight />
      </Button>
    </SignUpButton>
  );
}
