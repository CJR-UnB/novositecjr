import Image from "next/image";
import Blog from "./sections/blog/blog";
import Cases from "./sections/cases/cases";
import Contador from "./sections/contador/contador";
import Contato from "./sections/contato/contato";
import Depoimentos from "./sections/depoimentos/depoimentos";
import Footer from "./sections/footer";
import Header from "./sections/header/header";
import HomePage from "./sections/homepage";
import NossoTime from "./sections/nosso time/nossoTime";
import OndeEstamos from "./sections/onde estamos/OndeEstamos";
import Parceiros from "./sections/parceiros";
import QuemSomos from "./sections/quemSomos/quemSomos";
import Servicos from "./sections/servicos/servicos";

{
/* As cores principais que combinamos no figma já estão gravadas nos arquivos do projeto com os seguintes nomes:
    aquagreen: "#27BD80", // alterado de #27BD80 para #57a3ff no tailwind.config.ts, componentes, loadings, ondas, icones e setas (nome da chave mantido)
    spaceblue: "#001830",
    offwhite: "#D9D9D9", 
    mutedSpaceblue: "001830", 
    spaceblue: "#002F67", 
    white: "#FFFFFF", 
    black: "#000000", 
    green: "#73C04A", // no tailwind.config.ts era #38C28A; alterado para #3b8df2 para hover do header, botao de orçamento, foco dos inputs (nome da chave mantido)

    Outras cores alteradas na migração da paleta verde para azul (#57a3ff):
    // #3fb17d -> #57a3ff (divisoria PageBreak abaixo dos títulos em SVGicons.tsx)
    // #69CD99 -> #92c3ff (camada intermediaria das ondas em contador.tsx, SVGicons.tsx e public/wave.svg)
    // #B5E8CB -> #c4dfff (camada mais clara das ondas em contador.tsx e SVGicons.tsx)
    // public/background.png: degrade verde substituído pelo degrade azul ("#57a3ff") 

o link para o design do site no figma: // layout original na paleta verde
https://www.figma.com/file/hrDGvvGvbkOCQ3se3v4rM5/CJR?type=design&node-id=1004-176&mode=design&t=ODQEH1MjWQWgwdHr-0
Se precisarem de ajuda com tailwind, vai aqui um cheatsheet para ajudar
https://tailwindcomponents.com/cheatsheet/

Vai ficar incrível
*/
}

export default function Home() {
  return (
    <main className="text-spaceblue">
      <Header />
      <HomePage />
      <div className="absolute w-full transform -translate-y-16 md:-translate-y-32 ">
        <Image
          src={"/wave.svg"}
          width={2300}
          height={200}
          alt="waves"
          priority
        />
      </div>
      <Contador />
      <QuemSomos />
      <Servicos />
      <Cases />
      <NossoTime />
      <Blog />
      <Depoimentos />
      <OndeEstamos />
      <Parceiros />
      <Contato />
      <Footer />

      {/* <Cases /> os cases ainda não estão prontos para serem lançados*/}
    </main>
  );
}
