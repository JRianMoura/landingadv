const Section1 = () => {
  return (
    <section className="px-[40px] h-[50vh] flex flex-col">
      <div className="bg-primary w-full h-100 rounded-3xl overflow-hidden p-10 text-white selection:bg-gold">
        <div className="flex flex-col gap-10 items-center justify-center">
          <h2 className="text-3xl font-secondary">
            Resolver sozinho custa mais caro do que pedir ajuda certa.
          </h2>
          <div className="flex">
            <div className="flex flex-col gap-5 font-primary flex-1">
              <p className="text-md">
                Muitos tentam redigir um contrato por conta própria, lidar com
                uma separação sem orientação, ou deixar um problema “para
                depois”.
              </p>
              <p className="text-md">
                O resultado é previsível: perda de tempo, desgaste emocional e
                gastos desnecessários.
              </p>
              <p className="text-md">
                A Mariana atua para evitar exatamente isso — transformando
                incerteza em tranquilidade e decisões seguras.
              </p>
            </div>
            <div className="flex-1 w-full min-h-full bg-white flex items-center justify-center text-black">
              imagem
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section1;
