interface HeaderProps {
  title: string
  onBack?: () => void
}

export function Header({ title, onBack }: HeaderProps) {
  return (
    <header className="flex items-center h-14 px-4 border-b border-poker-border bg-poker-card">
      {onBack ? (
        <button
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center text-xl text-slate-400 active:text-white"
        >
          ←
        </button>
      ) : (
        <div className="w-10" />
      )}
      <h1 className="flex-1 text-center text-lg font-bold text-white">{title}</h1>
      <div className="w-10" />
    </header>
  )
}
