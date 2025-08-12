import Image from "next/image";
import { Card, CardContent } from "@/lib/components/ui/card";
// import { Separator } from "@/lib/components/ui/separator";

export function AboutSection() {   
  return (
    <section className="mx-auto py-10 w-full">
      <Card className=" rounded-3xl ring-1 ring-black/5 shadow-sm bg-[#857B69]/10">
        <CardContent className="p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            {/* Текст */}
            <div>
              <h2 className="text-xl md:text-2xl font-semibold inline-block border-b-2 border-[#E39648] pb-4 ">О нас</h2>
              {/* <Separator className="my-4" /> */}
              <p className="text-muted-foreground text-sm text-black pt-4">
                <span className="font-bold text-black">
                  Flake & Cake — это не просто кондитерская. Это место, где сладости обретают душу.
                </span>
                <br />
                Мы начинали с маленькой кухни и большой мечты — создавать десерты, которые будут не
                просто вкусными, а по-настоящему запоминающимися. Каждый наш торт, каждое пирожное и
                каждая булочка — это результат любви к деталям, свежим продуктам и людям, для
                которых мы печём.
              </p>
              <p className="text-muted-foreground mt-3 pt-4  text-sm ">
                Нам важно, чтобы в каждом кусочке вы чувствовали:
                <br />
                — что тесто замешано вручную,
                <br />
                — что крем взбит с заботой,
                <br />
                — что ягоды выбраны с душой.
                <br />
                Flake & Cake — это про уют, про тепло, про то, что вкусное может быть и красивым, и
                честным. <br />
                Мы — за натуральность, эстетику и настоящее счастье, которое начинается с маленькой
                сладости.
              </p>
            </div>

            {/* Фото */}
            <div>
              <div className="rounded-xl overflow-hidden">
                <Image
                  src="/pexels-ron-lach-8426685 1.png"
                  alt="Кондитер за работой"
                  width={800}
                  height={600}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
