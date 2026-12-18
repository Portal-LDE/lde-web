import { ArrowDown } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";

const Hero = () => {
    return (
        <div className="w-full h-[750px] bg-gradient-to-r from-[#FFFFFF] via-[#FCFAFE] via-[53%] to-[#F2E7F8]">
            <div className="w-full h-full flex items-center justify-between max-w-[1200px] mx-auto">
                <div className="flex flex-col gap-5 max-w-[500px]">
                    <h1 className="text-primary">Laboratório Digital Educacional</h1>
                    <p>Explore nosso acervo</p>
                    <div className="flex gap-3">
                        <Button variant="default" size="lg">
                            Comece por aqui <ArrowDown />
                        </Button>
                        <Button variant="outline" size="lg">
                            Saiba mais
                        </Button>
                    </div>
                </div>
                <Image
                    src="/hero-image.png"
                    alt="Hero image"
                    width={500}
                    height={500}
                    priority
                />
            </div>
        </div>
    )
};

export default Hero;