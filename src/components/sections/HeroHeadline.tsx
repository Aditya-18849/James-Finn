const lines = ["Build strength.", "Become stronger."];

export function HeroHeadline() {
  return (
    <h1 className="display text-[min(10.7vw,8svh)] text-white md:text-[min(5.9vw,12svh)] portrait:md:text-[9vw] short:text-[min(5.9vw,15svh)]">
      {lines.map((line, i) => (
        <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <span
            className="rise block"
            style={{ animationDelay: `${0.08 + i * 0.12}s` }}
          >
            {line}
          </span>{" "}
        </span>
      ))}
    </h1>
  );
}
