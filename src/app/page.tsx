import Hero from "./modules/Hero/page";
import { AboutSection } from "./components/ui/about-section";
import { MenuCard } from "@/lib/components/ui/menu-card";
import { Header } from "./modules";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <> 
      <Header />

    <div className="mx-auto max-w-6xl px-4 md:px-6 py-6 space-y-12">
      <AboutSection />
        
      <MenuCard
        title="Торты"
        description={`Торты от Flake & Cake — когда праздник внутри.
        От воздушных бисквитов до бархатных кремов — каждый наш торт продуман до мелочей. Мы создаём как классические вкусы, так и современные сочетания, которые удивляют. На день рождения, свадьбу, или просто «потому что хочется» — выберите торт, который расскажет вашу историю.

        ✨ Заказ возможен с индивидуальным дизайном и начинкой.`}
        image="/images/frame-427318236.png"
        bgColor="bg-pink-100"
      />
      <MenuCard
        title="Пирожное"
        description={`Маленькое счастье — в каждом пирожном.
        Пирожные от Flake & Cake — это изящество, вкус и удовольствие в миниатюре. Эклеры, муссовые десерты, макаруны, профитроли — для утреннего кофе, уютного вечера или подарка с настроением.

        Лёгкий десерт, который поднимает настроение.`}
        image="/images/pexels-dovinda-rd-993674313-31336112.png"
        bgColor="bg-yellow-100"
      />
      <MenuCard
        title="Тарталетки"
        description={`Хруст и нежность — идеальное сочетание.
        Наши тарталетки — это тонкое песочное тесто, наполненное кремами, ягодами, орехами и шоколадом. Они выглядят как произведения искусства и нравятся даже тем, кто «не сладкоежка».

        Тарталетки — это изысканный вкус на один укус.`}
        image="/images/pexels-pavel-danilyuk-8526413-1.png"
        bgColor="bg-pink-50"
      />
      <MenuCard
        title="Выпечка"
        description={`Тёплая. Свежая. Настоящая.
        Выпечка от Flake & Cake — это утренний багет, ароматный круассан, сдобные булочки и слойки, которые хрустят, как первый снег. Мы не торопимся, чтобы тесто подошло, как следует, а корочка стала золотистой и аппетитной.

        Пусть день начинается с правильной выпечки.`}
        image="/images/pexels-leigh-patrick-14477-298217.png"
        bgColor="bg-amber-50"
      />
    </div>
    <Footer />
    </>

  );
}
