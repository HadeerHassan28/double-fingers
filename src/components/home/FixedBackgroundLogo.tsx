import Image from "next/image";

export function FixedBackgroundLogo() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="relative h-[320px] w-[320px] sm:h-[480px] sm:w-[480px] lg:h-[620px] lg:w-[620px] opacity-[0.08] dark:opacity-[0.12] transition-opacity duration-300 select-none mix-blend-multiply dark:mix-blend-lighten">
        <Image
          src="/logo2.png"
          alt=""
          fill
          sizes="(max-width: 640px) 320px, (max-width: 1024px) 480px, 620px"
          loading="lazy"
          className="object-contain dark:brightness-110 dark:contrast-105"
        />
      </div>
    </div>
  );
}