import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface MenuCardProps {
  title: string;
  description: string;
  image: string;
  bgColor: string;
}

export function MenuCard({ title, description, image, bgColor }: MenuCardProps) {
  return (
    <div
      className={`flex flex-col md:flex-row w-full items-center gap-6 p-6 rounded-xl ${bgColor}`}
    >
      {/* Фото */}
      <div className="flex-shrink-0 w-full md:w-1/3">
        <Image
          src={image}
          alt={title}
          width={160}
          height={160}
          className="rounded-lg object-cover w-full h-full"
        />
      </div>

      {/* Текст */}
      <div className="flex flex-col gap-3 w-full md:w-2/3">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <button className="flex items-center gap-1 text-sm font-medium hover:underline">
            Каталог <ArrowRight size={16} />
          </button>
        </div>
        <p className="text-gray-800">{description}</p>
      </div>
    </div>
  );
}
