type OptionButtonProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
};

export function OptionButton({ label, selected, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
        selected
          ? 'border-rosewood bg-rosewood text-white shadow-md'
          : 'border-stone-200 bg-white text-stone-700 hover:border-rosewood/40'
      }`}
    >
      {label}
    </button>
  );
}
