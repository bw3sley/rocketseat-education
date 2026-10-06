export function Hero() {
  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="m-0 font-serif text-[clamp(44px,8vw,76px)] leading-[0.95] font-normal tracking-tight text-balance">
        Descreva uma cena.
        <br />
        <em className="text-accent italic">A gente acha o filme.</em>
      </h1>
      <p className="m-0 max-w-[440px] text-[17px] leading-[26px] text-muted text-pretty">
        Conte a história, o clima ou a época. Mostramos os filmes mais próximos do que você escreveu.
      </p>
    </div>
  );
}
