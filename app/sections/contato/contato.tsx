import Orcamento from "@/app/components/botaoOrcamento";
import { Focatia, Instagram, MessageApp } from "@/app/components/SVGicons";

const Contato: React.FC = () => {
  return (
    <>
      {" "}
      <section className="px-5 mt-24" id="contato">
        <h1 className="text-center text-spaceblue font-bold text-4xl sm:text-5xl mb-14 px-5 mx-3">
          Como podemos te ajudar?
        </h1>
        <div className="flex justify-center text-spaceblue">
          <div className="hidden lg:block mr-10">
            <h1 className="text-2xl sm:text-3xl font-medium mb-2">
              Ainda tem alguma dúvida?
            </h1>
            <h2 className="text-lg sm:text-xl mb-5">
              Entre em contato com a nossa equipe
            </h2>
            <div className="hover:scale-110 transition-all duration-200 ease-out my-6">
              <a
                href="https://wa.me/556181539581?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20as%20solu%C3%A7%C3%B5es%20tecnol%C3%B3gicas%20da%20CJR%20e%20gostaria%20de%20solicitar%20um%20diagn%C3%B3stico%20gratuito%21"
                target="_blank"
                className="flex items-center"
              >
                <MessageApp />
                <h1 className="ml-2 text-xl">Via WhatsApp</h1>
              </a>
            </div>
            <div className="hover:scale-110 transition-all duration-200 ease-out my-6">
              <a
                href="https://www.instagram.com/cjr.unb/"
                target="_blank"
                className="flex items-center"
              >
                <Instagram />
                <h1 className="ml-2 text-xl">Via Instagram</h1>
              </a>
            </div>
          </div>
          <div className="bg-offwhite w-1 rounded-xl hidden lg:block"></div>{" "}
          {/* divisoria */}
          <div id="small screen" className="flex flex-col">
            <h1 className="text-2xl sm:text-3xl font-medium px-5 mb-2">
              Já tem uma ideia de projeto?
            </h1>
            <h2 className="text-lg sm:text-xl mb-5 px-5">
              Faça um orçamento e tire seu projeto do papel
            </h2>
            <div className="self-center lg:self-start px-5">
              <Orcamento className="flex bg-green items-center text-xl w-fit text-black rounded-lg mt-5 py-3 px-10" />
            </div>
            <div className="mt-14 block lg:hidden">
              <h1 className="text-2xl sm:text-3xl font-medium px-5 mb-2">
                Ainda tem alguma dúvida?
              </h1>
              <h2 className="text-lg sm:text-xl mb-5 w-full px-5 max-w-lg">
                Envie sua dúvida para{" "}
                <a
                  href="mailto:contato@cjr.org.br"
                  target="_blank"
                  className="font-semibold"
                >
                  contato@cjr.org.br
                </a>{" "}
                e nossa equipe entrará em contato o mais rápido possível
              </h2>
            </div>
            <Focatia className="w-full ml-0 sm:ml-20 mt-20" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contato;
