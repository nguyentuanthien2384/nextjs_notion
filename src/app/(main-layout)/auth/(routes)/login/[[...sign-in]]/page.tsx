import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <SignIn
      routing="path"
      path="/auth/login"
      signUpUrl="/auth/register"
      fallbackRedirectUrl="/documents"
    />
  );
}
