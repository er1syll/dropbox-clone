export default function Hero() {
  return (
    <main className="bg-[#f5f0eb]">
      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center gap-10 px-8 lg:px-16 py-20 bg-[#f5f0eb] min-h-[700px]">
        {/* Left side - Text */}
        <div className="max-w-md w-full flex-shrink-0">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            Начните работать эффективнее
          </h1>
          <p className="text-gray-700 text-lg mb-8">
            Dropbox предоставляет инструменты, которые помогают вам с легкостью
            сотрудничать, быстрее продвигать работу и обеспечивать ее
            безопасность.
          </p>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-3 hover:bg-blue-700">
            Попробовать Dropbox бесплатно →
          </button>
        </div>

        {/* Right side - App mockup placeholder */}
        <div className="w-full lg:flex-1 min-w-0">
          <img
            src="/dropbox.png"
            alt="Dropbox app"
            width={750}
            height={550}
            className="rounded-2xl  backdrop:blur-2xl h-auto w-full"
          />
        </div>
      </section>

      {/* Logos Section */}
      <section className="px-16 py-16 text-center border-t border-gray-200">
        <p className="text-gray-800 font-bold mb-12 text-xl">
          Присоединяйтесь к более чем 700 миллионам зарегистрированных
          пользователей, которые доверяют Dropbox.
        </p>
        <div className="overflow-hidden ">
          <div className="flex w-max animate-marquee">
            {[...logos, ...logos].map((logo, i) => (
              <img
                key={i}
                src={`/${logo}.svg`}
                alt={logo}
                className="h-40 mx-8 hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

const logos = ["Zoom", "Lincoln", "McLaren", "Crunch", "Cirque", "Katz"];
