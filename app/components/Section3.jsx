const Section3 = () => {
  const data = [
    {
      title: "Direito Civil",
      p: "Contratos, notificações, cobranças e acordos. Documentos claros, prazos reais e prevenção de riscos.",
    },
    {
      title: "Direito de Família",
      p: "Separações, guarda, pensão e inventário. Soluções empáticas, seguras e extrajudiciais sempre que possível.",
    },
    {
      title: "Consultoria Extrajudicial",
      p: "Acordos, mediações e negociações antes de qualquer processo. Resolver sem brigar é possível — e mais inteligente.",
    },
    {
      title: "Direito Digital e Contratual",
      p: "Proteja sua imagem e seus dados. Políticas de privacidade, termos de uso e contratos digitais adequados à LGPD.",
    },
  ];

  return (
    <main className="container">
      <section className="flex flex-col items-start justify-center gap-2">
        <h2 className="text-gold selection:bg-gold selection:text-white">
          Como posso te ajudar:
        </h2>
        <div className="grid grid-cols-4 w-full gap-2 selection:bg-gold">
          {data.map((item, index) => {
            return <Card title={item.title} text={item.p} key={index} />;
          })}
        </div>
      </section>
    </main>
  );
};

function Card({ title, text }) {
  return (
    <div>
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  );
}

export default Section3;
