import Image from "next/image";
import { Camera, Play } from "lucide-react";
import { io } from "next/cache";
import { Suspense } from "react";
import Link from "next/link";
import { officialChannelLinks } from "@/lib/official-channel-links";

const quickLinks = [
    { label: "Início", href: "/" },
    { label: "Cursos", href: "/courses" },
    { label: "Novidades", href: "/news" },
    { label: "Sobre nós", href: "/aboutUs" },
    { label: "Canais Oficiais", href: "/contact" },
];

const officialChannels = [
    { label: "YouTube", href: officialChannelLinks.youtube },
    { label: "Blog Oficial", href: officialChannelLinks.blog },
    { label: "Site Institucional", href: officialChannelLinks.institutionalSite },
    { label: "Instagram", href: officialChannelLinks.instagram },
    { label: "Telegram", href: officialChannelLinks.telegram },
    { label: "Galeria / Behance", href: officialChannelLinks.behance },
    { label: "Facebook", href: officialChannelLinks.facebook },
    { label: "Twitter / X", href: officialChannelLinks.twitter },
];

const socialLinks = [
    { label: "Facebook", href: officialChannelLinks.facebook },
    { label: "Instagram", href: officialChannelLinks.instagram },
    { label: "YouTube", href: officialChannelLinks.youtube },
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
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-300 transition-colors hover:text-amber-400"
                                    >
                                        {link.label}
                                    </Link>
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
                                        href={channel.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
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
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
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
