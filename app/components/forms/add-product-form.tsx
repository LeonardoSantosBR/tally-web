export function ProductFields({
  name,
  quantity,
  price,
  onNameChange,
  onQuantityChange,
  onPriceChange,
  autoFocus = false,
}: {
  name: string;
  quantity: string;
  price: string;
  onNameChange: (value: string) => void;
  onQuantityChange: (value: string) => void;
  onPriceChange: (value: string) => void;
  autoFocus?: boolean;
}) {
  return (
    <>
      <label className="mb-4 block">
        <span className="mb-1 block text-sm text-emerald-700">Nome</span>
        <input
          autoFocus={autoFocus}
          className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Ex: Halls"
          type="text"
          value={name}
        />
      </label>
      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm text-emerald-700">Quantidade</span>
          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            inputMode="numeric"
            onChange={(event) => onQuantityChange(event.target.value)}
            type="text"
            value={quantity}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-emerald-700">Preço unitário</span>
          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            inputMode="decimal"
            onChange={(event) => onPriceChange(event.target.value)}
            type="text"
            value={price}
          />
        </label>
      </div>
    </>
  );
}

export function parseProduct(name: string, quantity: string, price: string) {
  const parsedQuantity = Number.parseInt(quantity, 10);
  const parsedPrice = Number.parseFloat(price.replace(",", "."));
  if (
    !name.trim() ||
    Number.isNaN(parsedQuantity) ||
    parsedQuantity < 0 ||
    Number.isNaN(parsedPrice) ||
    parsedPrice <= 0
  ) {
    return null;
  }
  return { name: name.trim(), quantity: parsedQuantity, price: parsedPrice };
}
