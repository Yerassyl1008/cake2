import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface MenuCardProps {
  title: string;
  description: React.ReactNode;
  image: string;
  bgColor: string;
}

export function MenuCard({ title, description, image, bgColor }: MenuCardProps) {
  return (
    <section className={`w-full rounded-xl ${bgColor}`}>
      <div className="p-6 flex flex-col md:flex-row gap-8  ">
        
        {/* Картинка с фиксированным соотношением 1:1 */}
        <div className="relative flex-shrink-0 aspect-square w-full max-w-[360px]">
          <Image
            src={image}
            alt={title}
            fill
            className="rounded-lg object-cover"
            sizes="(min-width: 768px) 360px, 100vw"
          />
        </div>

        {/* Текст */}
        <div className="flex flex-col gap-3 w-full justify-center align-center">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold text-[#B06A29] text-4xl">{title}</h3>
            <button className="flex items-center gap-1 text-lg font-medium hover:underline">
              Каталог <ArrowRight size={16} />
            </button>
          </div>
          <div className="text-gray-800">{description}</div>
          
        </div>

      </div>
    </section>
  );
}
