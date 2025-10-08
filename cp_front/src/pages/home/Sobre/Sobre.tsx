function Sobre() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 rounded-2xl px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="sm:text-[2.75rem] text-[3rem] font-extrabold text-gray-800 leading-tight">
            Sobre a Samna Minis: Construindo Universos em Miniatura
          </h1>
          <p className="text-[1.125rem] text-gray-700 leading-relaxed">
            Bem-vindo à Samna Minis, seu espaço dedicado ao universo das minifiguras LEGO®. O que começou como um hobby entre colecionadores, cresceu e se tornou uma loja com a missão de conectar fãs e construtores às peças que procuram.
            <br/><br/><span className="font-bold">Nossa Missão</span>
            <br/>Nossa missão é simples: ser a ponte entre você e a minifigura perfeita. Entendemos a emoção de encontrar aquele personagem especial, por isso nos dedicamos a oferecer um catálogo vasto e diversificado, com a garantia de autenticidade e qualidade que você merece.
            <br/><br/><span className="font-bold">O Que Nos Move</span>
            <br/>Paixão por LEGO®: Somos fãs de verdade e selecionamos cada item com o máximo cuidado.
            <br/><br/>Qualidade e Autenticidade: Trabalhamos apenas com produtos originais LEGO®.
            <br/>Comunidade: Queremos criar um ambiente de troca e amizade entre todos os amantes de LEGO®.
            <br/><br/>Na Samna Minis, cada minifigura conta uma história. Qual será a sua próxima?
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src="/public/img/Mídia (5).jpg"
            alt="imagem miniatura"
            className="max-w-xs md:max-w-md rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Sobre;