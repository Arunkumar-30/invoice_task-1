import React from "react";

export default function TotalSummary({ totals }) {
  return (
    <div className="bg-gray-50 rounded p-3 border">
      <div className="flex justify-between">
        <div>Subtotal</div>
        <div>{totals.subtotal.toFixed(2)}</div>
      </div>
      <div className="flex justify-between">
        <div>Total Discount</div>
        <div>{totals.totalDiscount.toFixed(2)}</div>
      </div>
      <div className="flex justify-between">
        <div>Total Tax</div>
        <div>{totals.totalTax.toFixed(2)}</div>
      </div>
      <hr className="my-2" />
      <div className="flex justify-between font-semibold">
        <div>Grand Total</div>
        <div>{totals.grandTotal.toFixed(2)}</div>
      </div>
      <div className="flex justify-between">
        <div>Round Off</div>
        <div>{totals.roundOff.toFixed(2)}</div>
      </div>
      <div className="flex justify-between text-lg font-bold">
        <div>Net Amount</div>
        <div>{totals.netAmount.toFixed(2)}</div>
      </div>
    </div>
  );
}
