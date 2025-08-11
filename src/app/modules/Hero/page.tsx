// export default function Page() {
//   return <h1>adwdaw</h1>;
// }

"use client";

import Image from "next/image";
import { AspectRatio } from "@/lib/components/ui/aspect-ratio";
// import { Button } from "@/lib/components/ui/button";
export default function Hero() {
  return (
    <section className="mx-auto px-4 md:px-6 py-6">
      <div className="relative rounded-2xl overflow-hidden">
        <AspectRatio ratio={16 / 6}>
          <Image
            src="/3127114bf904c14c233054d6f7bbf57d59ade04e.jpg"
            alt="Витрина с десертами"
            fill
            className="object-cover"
            priority
          />
        </AspectRatio>

        {/* overlay + текст */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-white text-2xl md:text-4xl font-semibold tracking-tight">
            Flake & Cake — место, где сладкое становится искусством.
          </h1>
          <p className="text-white/90 mt-3 max-w-2xl text-sm md:text-base pt-4">
            Flake & Cake — Сладкие победы, лёгкие встречи и счастливые моменты.
          </p>
          {/* <Button className="mt-6">Перейти в каталог</Button> */}
        </div>
      </div>
    </section>
  );
}
