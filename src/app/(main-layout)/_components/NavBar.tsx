"use client";
import { Button } from "@/components/ui/button";
import { useWorkspaceConfigured } from "@/components/providers/ConvexClientProvider";
import Link from "next/link";
import { ModeToggle } from "./ModeToggle";
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function NavBar() {
  const isConfigured = useWorkspaceConfigured();

  return (
    <div className="flex gap-3 items-center justify-center mt-3 sm:mt-0">
      {isConfigured ? (
        <AccountLinks />
      ) : (
        <>
          <Button asChild variant="outline" className="rounded-[5px]">
            <Link href="/auth/login">Login</Link>
          </Button>
          <Button asChild className="rounded-[5px]">
            <Link href="/auth/register">Get Jotion Free</Link>
          </Button>
        </>
      )}
      <ModeToggle />
    </div>
  );
}

function AccountLinks() {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) {
    return <LoadingSpinner />;
  }

  if (isSignedIn) {
    return (
      <>
        <span>Hi, {user.fullName}</span>
        <Button asChild variant="outline" className="rounded-[5px]">
          <Link href="/documents">Enter Jotion</Link>
        </Button>
        <UserButton />
      </>
    );
  }

  return (
    <>
      <SignInButton mode="modal" fallbackRedirectUrl="/documents">
        <Button variant="outline" className="cursor-pointer rounded-[5px]">
          Login
        </Button>
      </SignInButton>
      <SignUpButton mode="modal" fallbackRedirectUrl="/documents">
        <Button className="cursor-pointer rounded-[5px]">Get Jotion Free</Button>
      </SignUpButton>
    </>
  );
}
