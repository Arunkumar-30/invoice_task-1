import React from "react";

export default function InvoiceRow({ row, products, onChange, onDelete, calcLine }) {
  const product = products.find(p => p.id === Number(row.productId));
  const computed = calcLine();

  return (
    <tr className="border-b">
      <td className="p-2">
        <select value={row.productId} onChange={(e) => onChange({ productId: Number(e.target.value) })} className="p-1 border rounded">
          {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </td>
      <td className="p-2 text-right">
        <input type="number" value={row.unitPrice} onChange={(e) => onChange({ unitPrice: Number(e.target.value) })} className="w-24 p-1 border rounded text-right" />
      </td>
      <td className="p-2 text-right">
        <input type="number" value={row.quantity} onChange={(e) => onChange({ quantity: Number(e.target.value) })} className="w-20 p-1 border rounded text-right" min={0} />
      </td>
      <td className="p-2 text-right">
        <input type="number" value={row.discountPercent} onChange={(e) => onChange({ discountPercent: Number(e.target.value) })} className="w-20 p-1 border rounded text-right" min={0} />
      </td>
      <td className="p-2 text-right">{computed.discountAmount.toFixed(2)}</td>
      <td className="p-2 text-right">
        <input type="number" value={row.taxPercent} onChange={(e) => onChange({ taxPercent: Number(e.target.value) })} className="w-20 p-1 border rounded text-right" min={0} />
      </td>
      <td className="p-2 text-right">{computed.taxAmount.toFixed(2)}</td>
      <td className="p-2 text-right">{computed.lineTotal.toFixed(2)}</td>
      <td className="p-2">
        <button type="button" onClick={onDelete} className="px-2 py-1 border rounded text-red-600">Delete</button>
      </td>
    </tr>
  );
}
