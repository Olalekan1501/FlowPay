import React from "react";

export default function TransactionListScreen({ onSelectTransaction }) {
  return (
    <div>
      <h2>Transaction List</h2>
      {/* Example transaction item */}
      <button onClick={() => onSelectTransaction({ id: 1 })}>
        View Transaction 1
      </button>
    </div>
  );
}