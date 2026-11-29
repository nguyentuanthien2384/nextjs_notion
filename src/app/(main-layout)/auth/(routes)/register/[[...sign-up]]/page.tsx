import { SignUp } from "@clerk/nextjs";

export default function RegisterPage() {
  return (
    <SignUp
      routing="path"
      path="/auth/register"
      signInUrl="/auth/login"
      fallbackRedirectUrl="/documents"
    />
  );
}
