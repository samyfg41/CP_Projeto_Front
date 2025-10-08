function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 rounded-2xl px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="sm:text-[2.75rem] text-[3rem] font-extrabold text-gray-800 leading-tight">
            Bem-vindo ao <span className="text-[red]">Samna Minis</span>
          </h1>
          <p className="text-[1.125rem] text-gray-700 leading-relaxed">
            O <span className="font-semibold">Samna Minis</span> é um site para os amantes 
            de miniaturas de Lego, venha conhecer nossas miniaturas!
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src="/public/img/Mídia (3).jpg"
            alt="imagem miniatura"
            className="max-w-xs md:max-w-md rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
