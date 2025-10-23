import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative">
      <div className="container h-screen w-full flex flex-col">
        <nav className="w-full flex justify-between z-2 selection:bg-primary">
          <Image src={"/logo.svg"} width={100} height={100} alt="Logo" />
          <div className="flex gap-5 font-medium">
            <a>ÁREAS DE ATUAÇÃO</a>
            <a>SOBRE</a>
            <a>CONTEÚDOS</a>
          </div>
        </nav>
        <div className="flex justify-between h-full overflow-hidden">
          <div className=" flex flex-col justify-center text-white z-2 selection:bg-gold">
            <h1 className="tracking-tight leading-tight">
              Juridicamente impecável.
              <br /> Claramente humano.
            </h1>
            <p className="font-primary italic font-light max-w-[600px]">
              Consultoria jurídica em Direito Civil, Família e Extrajudicial —
              para quem quer resolver bem, rápido e com clareza.
            </p>
            <Button className="mt-5" />
          </div>
          <div className="select-none">
            <Image
              src={"/image-hero.png"}
              width={400}
              height={600}
              alt="Image Hero"
              className="absolute right-65 z-10 pointer-events-none"
            />
            <Image
              src={"/src/image-bg.png"}
              width={500}
              height={600}
              alt="estatua"
              className="opacity-10 pointer-events-none"
            />
            <Image
              src={"/src/texture.png"}
              width={580}
              height={400}
              alt="textura"
              className="absolute z-0 top-0 right-0 pointer-events-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-primary h-screen w-[60%] rounded-r-[70px] z-0 absolute top-0" />
      <div className="absolute bg-[#eeeeee] w-full h-15 rounded-t-[50px] bottom-0 z-10 flex items-center justify-center text-sm font-light text-gray-600 selection:bg-gold italic">
        Atendimento online em todo o Brasil | Advogada inscrita na OAB |
        Resultados reais, sem promessas impossíveis
      </div>
    </section>
  );
}

function Button({ className }) {
  return (
    <button
      className={`bg-gold max-w-fit px-8 py-2 rounded-br-3xl ${className} hover:bg-gold/80`}
    >
      Agendar consulta
    </button>
  );
}
