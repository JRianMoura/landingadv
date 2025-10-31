const Section2 = () => {
  return (
    <main className="container">
      <section className="flex flex-col items-center justify-center gap-7">
        <h2 className="text-gold selection:bg-gold selection:text-white">
          Advocacia extrajudicial moderna e humana.
        </h2>
        <div className="flex gap-3 selection:bg-gold">
          <div className="flex-1">
            <h3>O foco é resolver fora do tribunal.</h3>
            <p>
              Com técnica, estratégia e diálogo, construimos acordos, revisamos
              contratos e orienta decisões que previnem conflitos.
            </p>
          </div>
          <div className="flex-1">
            <h3>Nada de juridiquês, nada de promessas milagrosas.</h3>
            <p>Apenas um passo a passo claro, que você entende e acompanha.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Section2;
