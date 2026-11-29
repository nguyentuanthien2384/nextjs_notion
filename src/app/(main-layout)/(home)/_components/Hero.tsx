import Image from "next/image";

const imageSizes = "(min-width: 768px) 400px, (min-width: 640px) 350px, 300px";

export default function Hero() {
  return (
    <div className="mx-auto flex w-full max-w-5xl items-center justify-center">
      <div className="relative h-[400px] w-[300px] sm:w-[350px] md:w-[400px]">
        <Image
          src={`/documents.png`}
          alt="Documents"
          className="object-contain max-w-full dark:hidden"
          sizes={imageSizes}
          fill
        />
        <Image
          src={`/documents-dark.png`}
          alt="Documents"
          className="object-contain max-w-full hidden dark:block"
          sizes={imageSizes}
          fill
        />
      </div>
      <div className="relative h-[400px] w-[300px] sm:w-[350px] md:w-[400px] hidden sm:block">
        <Image
          src={`/reading.png`}
          alt="Reading"
          className="object-contain max-w-full dark:hidden"
          sizes={imageSizes}
          fill
        />
        <Image
          src={`/reading-dark.png`}
          alt="Reading"
          className="object-contain max-w-full hidden dark:block"
          sizes={imageSizes}
          fill
        />
      </div>
    </div>
  );
}
