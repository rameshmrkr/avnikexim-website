import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink-950 bg-grid-dark pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        aria-hidden
        className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-brand-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-brand-600/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal mount className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-400">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink-300">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
