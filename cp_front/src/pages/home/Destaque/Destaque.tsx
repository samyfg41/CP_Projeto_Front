function Destaque() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 rounded-2xl px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="sm:text-[2.75rem] text-[3rem] font-extrabold text-gray-800 leading-tight">
            Coleção Exclusiva de Miniaturas LEGO®: A Turma 1TDSA Chegou!
          </h1>
          <p className="text-[1.125rem] text-gray-700 leading-relaxed">
            Prepare-se para uma novidade incrível! Apresentamos a coleção de miniaturas LEGO® Edição Exclusiva da Turma 1TDSA.
            <br/><br/>Cada figura foi cuidadosamente criada para representar a personalidade e o estilo único dos membros da nossa turma, transformando momentos inesquecíveis em uma recordação para toda a vida. Feitos com detalhes especiais, desde os penteados e roupas até os acessórios, estes bonecos são a homenagem perfeita à nossa jornada juntos.
            <br/><br/>Esta é uma edição limitada, disponível apenas para os integrantes e amigos da 1TDSA. Não perca a chance de ter em casa um pedaço da nossa história! Garanta já a sua e celebre o espírito da nossa turma.
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src="/public/img/Mídia.jpg"
            alt="imagem miniatura"
            className="max-w-xs md:max-w-md rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Destaque;