"use client";

import Image from "next/image";
import {  Search } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Header = () => {
    const pathname = usePathname();

    const menuOptions = [
        {
            label: "Inicio",
            href: "/"
        },
        {
            label: "Cursos",
            href: "/courses"
        },
        {
            label: "Novidades",
            href: "/news"
        },
        {
            label: "Sobre nós",
            href: "/aboutUs"
        },
        {
            label: "Canais Oficiais",
            href: "/contact"
        },
        {
            label: "Entrar",
            href: "/login"
        },
    ]
    return (
        <div className="w-full h-112px shadow-[0px_4px_4px_0px_#00000040]">
            <div className="w-full max-w-[1400px] mx-auto flex items-center justify-between h-full">
                <div className="flex items-center gap-5 flex-grow-1">
                    <Image
                        src="/logo.png"
                        alt="LDE logo"
                        width={176}
                        height={72}
                        priority
                    />
                    <InputGroup className="w-full max-w-[560px]">
                        <InputGroupInput
                        id="inline-end-input"
                        type="text"
                        placeholder="Buscar cursos, aulas ou temas..."
                        />
                        <InputGroupAddon align="inline-end">
                            <Search />
                        </InputGroupAddon>
                    </InputGroup>
                </div>
                <ul className="flex flex-row items-center gap-5">
                    {menuOptions.map((option, index) => (
                        <li key={index}>
                            <Link href={option.href}>
                                <Button
                                    className={
                                        `
                                        ${option.label === "Entrar" 
                                            ? "bg-primary text-primary-foreground hover:bg-primary-hover" 
                                            : "bg-transparent text-foreground hover:bg-muted hover:text-foreground"}
                                        ${pathname === option.href ? "text-primary" : ""}
                                        cursor-pointer
                                        `
                                    }
                                >
                                    {option.label}
                                </Button>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
};

export default Header;