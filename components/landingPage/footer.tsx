import Image from "next/image";
import { Camera, Play } from "lucide-react";
import { io } from "next/cache";
import { Suspense } from "react";

const quickLinks = [
    { label: "Início", href: "" },
    { label: "Cursos", href: "" },
    { label: "Novidades", href: "" },
    { label: "Sobre nós", href: "" },
    { label: "Canais Oficiais", href: "" },
];

const officialChannels = [
    { label: "YouTube", href: "" },
    { label: "Blog Oficial", href: "" },
    { label: "Site Institucional", href: "" },
    { label: "Instagram", href: "" },
    { label: "Telegram", href: "" },
    { label: "Galeria / Behance", href: "" },
    { label: "Facebook", href: "" },
    { label: "Twitter / X", href: "" },
];

const socialLinks = [
    { label: "Facebook", href: "" },
    { label: "Instagram", href: "" },
    { label: "YouTube", href: "" },
];

async function CurrentYear() {
    await io();
    return <>{new Date().getFullYear()}</>;
}

const Footer = () => {
    return (
        <footer className="bg-[#111827] text-slate-100">
            <div className="mx-auto w-full max-w-[1400px] px-4 py-10 md:py-9">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-[minmax(0,1.4fr)_minmax(140px,0.45fr)_minmax(0,1fr)]">
                    <div className="sm:col-span-2 md:col-span-1">
                        <div className="mb-4 flex h-[62px] w-[170px] items-center justify-center rounded-lg bg-slate-50 px-3">
                            <Image
                                src="/logo.png"
                                alt="Laboratório Digital Educacional"
                                width={150}
                                height={41}
                                className="h-auto w-full object-contain"
                            />
                        </div>
                        <h2 className="mb-1 text-base font-semibold">
                            Laboratório Digital Educacional
                        </h2>
                        <p className="text-sm leading-5 text-slate-300">
                            Universidade Federal do Ceará (UFC)
                            <br />
                            Instituto Universidade Virtual (UFC Virtual)
                        </p>
                    </div>

                    <nav aria-label="Links rápidos">
                        <h2 className="mb-3 text-sm font-semibold text-white">
                            Links rápidos
                        </h2>
                        <ul className="flex flex-col gap-2">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href || undefined}
                                        className="text-sm text-slate-300 transition-colors hover:text-amber-400"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <nav aria-label="Canais oficiais">
                        <h2 className="mb-3 text-sm font-semibold text-white">
                            Canais oficiais
                        </h2>
                        <ul className="grid grid-flow-col grid-rows-4 gap-x-6 gap-y-2">
                            {officialChannels.map((channel) => (
                                <li key={channel.label}>
                                    <a
                                        href={channel.href || undefined}
                                        className="text-sm text-slate-300 underline underline-offset-2 transition-colors hover:text-amber-400"
                                    >
                                        {channel.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="mt-8 border-t border-slate-400/80 pt-4 text-xs text-slate-300">
                    © <Suspense fallback="2026"><CurrentYear /></Suspense>{" "}
                    Laboratório Digital Educacional - UFC. Todos os direitos reservados.
                </div>

                <div className="mt-10 flex justify-center gap-8">
                    {socialLinks.map(({ label, href }) => (
                        <a
                            key={label}
                            href={href || undefined}
                            aria-label={label}
                            className="flex size-9 items-center justify-center rounded-full bg-amber-400 text-slate-900 transition-colors hover:bg-amber-300"
                        >
                            {label === "Facebook" ? (
                                <span aria-hidden="true" className="text-xl font-black leading-none">
                                    f
                                </span>
                            ) : label === "Instagram" ? (
                                <Camera aria-hidden="true" className="size-5" />
                            ) : (
                                <span className="flex h-3.5 w-5 items-center justify-center rounded-[3px] bg-slate-900">
                                    <Play
                                        aria-hidden="true"
                                        className="size-3 fill-amber-400 text-amber-400"
                                    />
                                </span>
                            )}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
