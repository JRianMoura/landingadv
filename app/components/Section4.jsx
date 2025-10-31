const Section1 = () => {
  return (
    <section className="px-[40px] h-100 flex gap-1 mt-10">
      <div className="w-[50%] h-full bg-gold flex items-center justify-center text-white rounded-3xl">
        imagem
      </div>
      <div className="bg-primary w-full h-full rounded-3xl overflow-hidden p-10 text-white selection:bg-gold">
        <div className="flex flex-col gap-10 items-center justify-center">
          <h2 className="text-3xl font-secondary">
            Experiência que inspira confiança.
          </h2>
          <div className="flex">
            <div className="flex flex-col gap-2 font-primary flex-1">
              <p className="text-md">
                Mais de{" "}
                <span className="font-semibold">120 casos resolvidos</span> em
                esfera extrajudicial.
              </p>
              <p className="text-md">
                Clientes atendidos em{" "}
                <span className="font-semibold">
                  diversos estados do Brasil
                </span>
                , com foco em{" "}
                <span className="font-semibold">clareza e resultado real.</span>
              </p>
              <p className="text-md">
                Formação sólida, atuação constante em atualização e{" "}
                <span className="font-semibold">
                  comprometimento ético em cada atendimento.
                </span>
              </p>
            </div>
          </div>
          <p className="italic font-extralight">
            “A Mariana me orientou com tanta clareza que tudo ficou leve.
            Resolvi um contrato sem precisar entrar na Justiça.” - Patrícia M.,
            empresária
          </p>
        </div>
      </div>
    </section>
  );
};

export default Section1;
