export default function HeroSlide() {
  return (
    <section className="relative flex h-187.5 items-center justify-center overflow-hidden rounded-[40px] bg-neutral-950 text-white">
      <div className="absolute inset-0 bg-linear-to-br from-sky-500/20 via-transparent to-violet-500/20" />

      <div className="relative z-10 text-center">
        <p className="mb-4 text-sky-400">Chandni Tuition</p>

        <h1 className="text-6xl font-bold">
          Learning
          <br />
          Reimagined
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-white/70">
          Replace this with your actual hero slide.
        </p>
      </div>
    </section>
  );
}
