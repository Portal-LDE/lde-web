import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-112px shadow-[0px_4px_4px_0px_#00000040]">
      <div className="max-w-[1100px] mx-auto">
        <Image
          src="/logo.png"
          alt="LDE logo"
          width={176}
          height={72}
          priority
        />
      </div>
    </div>
  );
}
