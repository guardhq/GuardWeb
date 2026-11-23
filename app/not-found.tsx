import Image from 'next/image';
import Link from 'next/link';
import { TileBackdrop } from '@/components/home/tile-backdrop';
import { MaskLines } from '@/components/motion/reveal';

export default function NotFound() {
  return (
    <main id="main" className="relative isolate flex min-h-svh flex-1 items-center justify-center overflow-hidden px-6 text-center text-white">
      <TileBackdrop />
      <div aria-hidden className="dot-grid absolute inset-0 [mask-image:radial-gradient(circle,black,transparent_75%)]" />
      <div className="relative flex flex-col items-center">
        <Image src="/brand/logo.svg" alt="Guard" width={144} height={144} className="size-28 animate-float rounded-[22%] shadow-2xl shadow-black/30 ring-1 ring-white/25 sm:size-36" />
        <p className="mt-8 font-mono text-[13px] tracking-wide text-shield">Error 404</p>
        <h1 className="display mt-3 text-6xl sm:text-8xl">
          <MaskLines lines={['Nothing here.']} />
        </h1>
        <p className="mt-5 max-w-md text-lg text-white/80">This page doesn’t exist, or it moved. Guard checked every channel.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/" className="key key-white">Back home</Link>
          <Link href="/guide" className="key key-glass">Read the guide</Link>
        </div>
      </div>
    </main>
  );
}
