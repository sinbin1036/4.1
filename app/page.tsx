import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="image-3d-scene">
        <div className="image-3d-card">
          <Image
            src="/image.jpg"
            alt="3D spinning image"
            fill
            sizes="320px"
            priority
            className="rounded-xl object-contain"
          />
        </div>
      </div>
    </main>
  );
}
