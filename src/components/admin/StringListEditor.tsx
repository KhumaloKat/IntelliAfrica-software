"use client";

import { useState } from "react";

export function StringListEditor({
  name,
  label,
  initial,
}: {
  name: string;
  label: string;
  initial: string[];
}) {
  const [items, setItems] = useState(initial.length > 0 ? initial : [""]);

  return (
    <fieldset className="admin-list-field">
      <legend>{label}</legend>
      {items.map((item, index) => (
        <div key={`${name}-${index}`} className="admin-list-row">
          <input
            name={name}
            defaultValue={item}
            onChange={(event) => {
              const next = [...items];
              next[index] = event.target.value;
              setItems(next);
            }}
          />
          <button
            type="button"
            className="admin-btn admin-btn-ghost"
            onClick={() => {
              const next = items.filter((_, itemIndex) => itemIndex !== index);
              setItems(next.length > 0 ? next : [""]);
            }}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="admin-btn admin-btn-secondary"
        onClick={() => setItems([...items, ""])}
      >
        Add item
      </button>
    </fieldset>
  );
}
