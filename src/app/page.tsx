import Hero from "./modules/Hero/page";
import { AboutSection } from "./components/ui/about-section";
import { MenuCard } from "@/lib/components/ui/menu-card";
import  Header  from "./components/ui/Header";
import Footer from "./components/Footer";
import { Divide } from "lucide-react";

// Унифицированный контейнер
function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mx-auto max-w-6xl px-4 md:px-6 ${className}`}>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />

      <main className="space-y-12 py-6">
        {/* Каждый блок внутри одинакового контейнера */}
        <Container>
          <Hero />
        </Container>

        <Container>
          <AboutSection />
        </Container>
        <h1 className=" font-signPainter text-center font-normal text-4xl text-[#B06A29]">Menu</h1>
        <Container> 
          <div className="flex gap-8 flex-col pb-6">

          <MenuCard
            title="Торты"
            description={
            <div className="flex flex-col gap-6 justify-end pt-4">
              <p className="font-bold text-base">Торты от Flake & Cake — когда праздник внутри. </p>
              <p>От воздушных бисквитов до бархатных кремов — каждый наш торт продуман до мелочей. Мы создаём как классические вкусы, так и современные сочетания, которые удивляют. На день рождения, свадьбу, или просто «потому что хочется» — выберите торт, который расскажет вашу историю.</p>

              <p>✨ Заказ возможен с индивидуальным дизайном и начинкой.</p>
              
            </div>
            }
            image="/pexels-zvolskiy-1721932.png"
            bgColor="bg-pink-100"
          />
          <MenuCard
            title="Пирожное"
            description={
              <div className="flex flex-col gap-6 justify-end pt-4"> 
                <p className="font-bold text-base"> Маленькое счастье — в каждом пирожном.</p>
                <p>Пирожные от Flake & Cake — это изящество, вкус и удовольствие в миниатюре. Эклеры, муссовые десерты, макаруны, профитроли — для утреннего кофе, уютного вечера или подарка с настроением.</p>
                <p>Лёгкий десерт, который поднимает настроение.</p>
             
            

            
            </div>
            }
            image="/pexels-dovinda-rd-993674313-31336112 (1).png"
            bgColor="bg-yellow-100"
          />
          <MenuCard
            title="Тарталетки"
            description={
              <div className="flex flex-col gap-6 justify-end pt-4">
                <p className="font-bold text-base"> Хруст и нежность — идеальное сочетание.</p>
                <p>Наши тарталетки — это тонкое песочное тесто, наполненное кремами, ягодами, орехами и шоколадом. Они выглядят как произведения искусства и нравятся даже тем, кто «не сладкоежка».</p>
                <p>Тарталетки — это изысканный вкус на один укус.</p>
             
            

            
            
            </div>}
            image="/pexels-pavel-danilyuk-8526413 1 (1).png"
            bgColor="bg-pink-50"
          />
          <MenuCard
            title="Выпечка"
            description={
            <div className="flex flex-col gap-6 justify-end pt-4">
              <p className="font-bold text-base">Тёплая. Свежая. Настоящая.</p>
              <p> Выпечка от Flake & Cake — это утренний багет, ароматный круассан, сдобные булочки и слойки, которые хрустят, как первый снег. Мы не торопимся, чтобы тесто подошло, как следует, а корочка стала золотистой и аппетитной.</p>
              <p>Пусть день начинается с правильной выпечки.</p>
      
            </div>}
            image="/pexels-leigh-patrick-14477-298217 (1).png"
            bgColor="bg-amber-50"
          />
          </div>
          
        </Container>
      </main>

      <Footer />
    </>
  );
}
