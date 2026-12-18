import type { ReactNode } from "react";
import {
    BookOpenText,
    Camera,
    ExternalLink,
    Globe,
    Play,
    Send,
} from "lucide-react";
import { officialChannelLinks } from "@/lib/official-channel-links";

type OfficialChannel = {
    name: string;
    description: string;
    href: string;
    icon: ReactNode;
    className: string;
};

const channels: OfficialChannel[] = [
    {
        name: "YouTube",
        description: "Aulas completas, transmissões ao vivo e palestras.",
        href: officialChannelLinks.youtube,
        icon: <Play aria-hidden="true" className="size-5 fill-current" />,
        className: "bg-red-600 text-white",
    },
    {
        name: "Blog Oficial",
        description: "Cronogramas, editais de inscrição e materiais de apoio.",
        href: officialChannelLinks.blog,
        icon: <BookOpenText aria-hidden="true" className="size-5" />,
        className: "border border-slate-300 bg-slate-200 text-slate-900",
    },
    {
        name: "Site Institucional",
        description: "Projetos, documentação e informações gerais do laboratório.",
        href: officialChannelLinks.institutionalSite,
        icon: <Globe aria-hidden="true" className="size-5" />,
        className: "bg-yellow-300 text-slate-950",
    },
    {
        name: "Instagram",
        description: "Destaques visuais, bastidores e novidades rápidas.",
        href: officialChannelLinks.instagram,
        icon: <Camera aria-hidden="true" className="size-5" />,
        className: "bg-gradient-to-br from-orange-500 via-rose-500 to-purple-700 text-white",
    },
    {
        name: "Telegram",
        description: "Comunidade e avisos diretos de novas aulas e conteúdos.",
        href: officialChannelLinks.telegram,
        icon: <Send aria-hidden="true" className="size-5" />,
        className: "bg-sky-500 text-white",
    },
    {
        name: "Galeria / Behance",
        description: "Registros fotográficos organizados por eventos e cursos.",
        href: officialChannelLinks.behance,
        icon: <span aria-hidden="true" className="text-sm font-bold">Bē</span>,
        className: "bg-blue-700 text-white",
    },
    {
        name: "Facebook",
        description: "Divulgação de eventos, lives e interação com educadores.",
        href: officialChannelLinks.facebook,
        icon: <span aria-hidden="true" className="text-xl font-black leading-none">f</span>,
        className: "bg-blue-600 text-white",
    },
    {
        name: "Twitter / X",
        description: "Atualizações rápidas e cobertura em tempo real.",
        href: officialChannelLinks.twitter,
        icon: <span aria-hidden="true" className="text-lg font-semibold">X</span>,
        className: "bg-black text-white",
    },
];

const OfficialChannelsGrid = () => {
    return (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel) => (
                <li key={channel.name}>
                    <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex h-full min-h-44 flex-col rounded-xl p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${channel.className}`}
                    >
                        <span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-white/90 text-slate-900">
                            {channel.icon}
                        </span>
                        <span className="text-lg font-semibold leading-tight">
                            {channel.name}
                        </span>
                        <span className="mt-1 flex-1 text-sm leading-5 opacity-90">
                            {channel.description}
                        </span>
                        <span className="mt-4 inline-flex items-center gap-1.5 break-all text-xs font-semibold">
                            {channel.href.split("?")[0].replace(/^https?:\/\//, "").replace(/\/$/, "")}
                            <ExternalLink aria-hidden="true" className="size-3" />
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
};

export default OfficialChannelsGrid;
