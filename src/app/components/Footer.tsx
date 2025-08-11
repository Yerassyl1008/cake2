export default function Footer() {
  return (
    <footer className="w-full bg-white border-y border-[#FCAC45]">
      <div className="mx-auto w-full max-w-6xl px-5 lg:py-10 ">
        <div className="flex flex-col lg:gap-10 lg:gap-0 lg:flex-row lg:justify-between lg:divide-x lg:divide-[#FCAC45]">
          {/* Адрес */}
          <section className="px-0 lg:px-10 text-center py-14 lg:py-0 border-b border-[#FCAC45] lg:border-b-0">
            <h3 className="text-2xl lg:text-[26px] font-semibold italic">Адрес</h3>
            <div className="mt-6 lg:text-lg">город Алматы</div>
            <span className="block h-[2px] w-12 bg-[#FCAC45] my-4 mx-auto" />
            <div className="lg:text-lg">улица Кунаева, д. 30в</div>
          </section>

          {/* Часы работы */}
          <section className="px-0 lg:px-10 text-center py-14 lg:py-0 border-b border-[#FCAC45] lg:border-b-0">
            <h3 className="text-2xl lg:text-[26px] font-semibold italic">Часы работы</h3>
            <div className="mt-6 lg:text-lg">Пн - Вс: 10:00 - 22:00</div>
            <div className="mt-4 lg:text-lg">без выходных</div>
            <div className="mt-6 lg:text-lg">Еда в ресторане и на вынос!</div>
          </section>

          {/* Контакты */}
          <section className="px-0 lg:px-10 text-center py-14 lg:py-0">
            <h3 className="text-2xl lg:text-[26px] font-semibold italic">Контакты</h3>
            <div className="mt-6 lg:text-lg">+7 747 341 3413</div>
            <div className="mt-4 lg:text-lg">flakencake@gmail.com</div>
          </section>
        </div>
      </div>
    </footer>
  );
}
