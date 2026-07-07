import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FBF7F0] px-6">
      <div className="flex flex-col items-center gap-8 text-center max-w-xl">
        <div className="w-16 h-16 rounded-full border-2 border-[#B8860B] flex items-center justify-center">
          <span className="text-[#7A1F3D] text-2xl font-serif">R</span>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-[0.35em] uppercase text-[#7A1F3D] font-medium">
            Radiance Cosmetology Academy
          </p>
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-[#2A2015] leading-tight">
            Certificate Generator
          </h1>
          <p className="text-[#8A7350] text-lg leading-relaxed mt-2">
            Create beautifully designed, print-ready completion certificates
            for your cosmetology students in seconds.
          </p>
        </div>

        <Link
          href="/certificate"
          className="mt-4 px-8 py-3.5 rounded-lg bg-[#7A1F3D] text-white font-medium tracking-wide hover:bg-[#5C1730] transition"
        >
          Open Generator
        </Link>
      </div>
    </div>
  );
}