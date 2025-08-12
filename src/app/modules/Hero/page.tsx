// export default function Page() {
//   return <h1>adwdaw</h1>;
// }

"use client";

import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
// import { Button } from "@/lib/components/ui/button";
export default function Hero() {
  return (
    <section className=" py-6">
      <div className="relative rounded-2xl overflow-hidden">
        <AspectRatio ratio={16 / 6}>
          <Image
            src="/pexels-igor-ovsyannykov-56123-205961 1.png"
            alt="Витрина с десертами"
            fill
            className="object-cover"
            priority
          />
        </AspectRatio>

        {/* overlay + текст */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="font-signPainter text-white text-2xl md:text-4xl tracking-tight font-signPainter">
            Flake & Cake — место, где сладкое становится искусством.
          </h1>
          <p className="text-white/90 mt-3 max-w-2xl text-sm md:text-base pt-4 font-roboto">
            Flake & Cake — Сладкие победы, лёгкие встречи и счастливые моменты.
          </p>
          {/* <Button className="mt-6">Перейти в каталог</Button> */}
        </div>
      </div>
    </section>
  );
}
