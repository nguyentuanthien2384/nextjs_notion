"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Error() {
  const router = useRouter();
  return (
    <div className="flex flex-col justify-center items-center gap-5 h-screen">
      <Image
        src={"/error.png"}
        alt="Error"
        width={300}
        height={300}
        className="dark:hidden"
      />
      <Image
        src={"/error-dark.png"}
        alt="Error"
        width={300}
        height={300}
        className="hidden dark:block"
      />
      <h1 className="text-2xl">Something went wrong!</h1>
      <Button onClick={() => router.push("/")}>Go back</Button>
    </div>
  );
}
