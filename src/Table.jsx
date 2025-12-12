import { useState } from "react";

export default function Table({ data, selected, onSelect, onSelectAll }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>
            <input
              type="checkbox"
              checked={data.length > 0 && selected.length === data.length}
              onChange={(e) => onSelectAll(e.target.checked)}
            />
          </th>
          <th>#</th>
          <th>Name</th>
          <th>Age</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            <td>
              <input
                type="checkbox"
                checked={selected.includes(row.id)}
                onChange={() => onSelect(row.id)}
              />
            </td>
            <td>{row.id}</td>
            <td>{row.name}</td>
            <td>{row.age}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}