import Image from "next/image";

export function Shot({ src, alt, url }: { src: string; alt: string; url: string }) {
  return (
    <a href={url} className="shot">
      <Image src={src} alt={alt} width={1373} height={868} sizes="(max-width: 900px) 100vw, 700px" />
    </a>
  );
}
