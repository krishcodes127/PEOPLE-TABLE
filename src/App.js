import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [place, setPlace] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [table, setTable] = useState([]);

  const addRow = () => {
    if (!place || !name || !age) return;

    const newRow = { place, name, age };
    setTable([...table, newRow]);

    setPlace("");
    setName("");
    setAge("");
  };

  const clearFields = () => {
    setPlace("");
    setName("");
    setAge("");
  };

  const removeRow = (index) => {
   setTable(table.filter((item, idx) => idx !== index));
  };

  return (
    <div className="container">
      <h1>Add People to Table</h1>
      <p>Enter Place, Name, and Age, then click Add.</p>

      <div className="inputs">
        <div>
          <label>Place</label>
          <input
            name="place"
            placeholder="e.g. Mumbai"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          />
        </div>

        <div>
          <label>Name</label>
          <input
            name="name"
            placeholder="e.g. Akash"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label>Age</label>
          <input
            name="age"
            placeholder="e.g. 24"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
      </div>

      <div className="buttons">
        <button onClick={addRow}>Add</button>
        <button onClick={clearFields} className="clear-btn">
          Clear
        </button>
      </div>

      <div className="tableBox">
        {table.length === 0 ? (
          <p className="noData">No entries yet. Add your first row!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Place</th>
                <th>Name</th>
                <th>Age</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {table.map((row, i) => (
                <tr key={i}>
                  <td>{row.place}</td>
                  <td>{row.name}</td>
                  <td>{row.age}</td>
                  <td>
                    <button className="remove" onClick={() => removeRow(i)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
