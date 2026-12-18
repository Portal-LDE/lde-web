import Footer from "@/components/landingPage/footer";
import Header from "@/components/landingPage/header";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="w-full max-w-[1200px] flex-grow mx-auto flex flex-col justify-center">
        <h2>Ops! Não encontramos nada por aqui</h2>
        <ul className="list-disc list-inside mt-5 gap-2 flex flex-col">
            <li>Confira se as palavras foram digitadas corretamente.</li>
            <li>Verifique se o endereço URL está correto.</li>
            <li>Volte para a página inicial e tente novamente.</li>
        </ul>
      </div>
      <Footer />
    </div>
  );
}
