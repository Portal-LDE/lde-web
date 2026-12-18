import OfficialChannelsGrid from "@/components/landingPage/officialChannelsGrid";
import Footer from "@/components/landingPage/footer";
import Header from "@/components/landingPage/header";

const Contacts = () => {
    return (
        <>
            <Header />
            <main className="flex-1 bg-slate-50">
                <section
                    aria-labelledby="official-channels-heading"
                    className="mx-auto w-full max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
                >
                    <div className="mb-7">
                        <h1
                            id="official-channels-heading"
                            className="text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl"
                        >
                            Nossos Canais Oficiais
                        </h1>
                        <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
                            Acompanhe nossas aulas, editais, galerias e avisos diretamente
                            nas plataformas oficiais do LDE/UFC.
                        </p>
                    </div>
                    <OfficialChannelsGrid />
                </section>
            </main>
            <Footer />
        </>
    );
};

export default Contacts;