export function AppHeader() {
  return (
    <header className="flex flex-col items-center gap-1.5 px-5 pt-7">
      <div className="font-serif text-[30px] leading-none italic tracking-tight">CineMatch</div>
      <div className="font-mono text-[10px] leading-none font-medium tracking-[0.28em] text-muted uppercase">
        recomendação por descrição
      </div>
    </header>
  );
}
