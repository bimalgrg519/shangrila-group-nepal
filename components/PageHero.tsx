type PageHeroProps = {
  title: string;
  description?: string;
};

export function PageHero({ title, description }: PageHeroProps) {
  return (
    <section className="bg-brand px-5 pt-28 pb-10 text-white sm:px-6 sm:pt-32 sm:pb-14">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-display max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-4 sm:text-base md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      <div className="gold-divider mx-auto mt-8 max-w-7xl sm:mt-10" />
    </section>
  );
}
