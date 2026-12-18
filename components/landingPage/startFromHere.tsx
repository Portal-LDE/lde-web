
import { Play, TextSearch, UserPlus } from "lucide-react";

const StartFromHere = () => {
    const startForHereContent = [
        {
        icon: TextSearch,
        title: "Explore o catálogo",
        desc: "Encontre cursos, aulas e materiais por área de interesse"
        },
        {
        icon: UserPlus,
        title: "Como se inscrever",
        desc: "Veja o passo a passo simples para criar a sua conta"
        },
        {
        icon: Play,
        title: "Acompanhe os canais",
        desc: "Acesse vídeos no Youtube e novidades"
        },
    ]
    return (
        <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-8 py-16 px-4">
            <h2 className="text-center text-blue-950">Comece por aqui</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {startForHereContent.map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-2 p-4 border rounded-lg shadow-md">
                <item.icon className="size-12 text-blue-950" />
                <h3 className="text-blue-950">{item.title}</h3>
                <p className="text-center">{item.desc}</p>
                </div>
            ))}
            </div>
        </div>
    )
};

export default StartFromHere;