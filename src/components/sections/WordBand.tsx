const words = ["Strength", "Discipline", "Structure", "Progress", "Transformation"];

/** Giant line of type that slides sideways as the page scrolls. */
export function WordBand() {
  return (
    <div aria-hidden className="relative overflow-x-clip py-10 md:py-16">
      <p className="slide-left display flex w-max gap-[0.35em] text-[22vw] leading-[0.8] whitespace-nowrap text-charcoal [--from:6%] [--to:-58%] md:text-[17vw]">
        {words.map((w, i) => (
          <span key={w} className={i % 2 ? "text-steel" : "text-offwhite"}>
            {w}.
          </span>
        ))}
      </p>
    </div>
  );
}
