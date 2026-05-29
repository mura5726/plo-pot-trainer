interface NumberPadProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
}

export function NumberPad({ value, onChange, onSubmit, disabled }: NumberPadProps) {
  const handleKey = (key: string) => {
    if (disabled) return
    if (key === 'backspace') {
      onChange(value.slice(0, -1))
    } else if (key === 'clear') {
      onChange('')
    } else {
      onChange(value + key)
    }
  }

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'backspace']

  return (
    <div className="flex flex-col gap-2 px-4">
      <div className="grid grid-cols-3 gap-2">
        {keys.map(key => (
          <button
            key={key}
            onClick={() => key === 'backspace' || key === 'clear' ? handleKey(key) : handleKey(key)}
            disabled={disabled}
            className={`h-14 rounded-xl text-xl font-bold transition-colors active:scale-95
              ${key === 'clear'
                ? 'bg-slate-700 text-slate-300 active:bg-slate-600'
                : key === 'backspace'
                  ? 'bg-slate-700 text-slate-300 active:bg-slate-600'
                  : 'bg-poker-card border border-poker-border text-white active:bg-poker-highlight'
              }
              ${disabled ? 'opacity-50' : ''}
            `}
          >
            {key === 'backspace' ? '⌫' : key === 'clear' ? 'C' : key}
          </button>
        ))}
      </div>
      <button
        onClick={onSubmit}
        disabled={disabled || !value}
        className={`h-14 rounded-xl text-xl font-bold transition-colors
          ${!value || disabled
            ? 'bg-slate-700 text-slate-500'
            : 'bg-gold text-poker-bg active:bg-gold-dim active:scale-95'
          }
        `}
      >
        回答する
      </button>
    </div>
  )
}
