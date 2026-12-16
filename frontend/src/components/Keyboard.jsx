
function Keyboard({ onKeyPress, keyColours, disabled }) {
  const rows = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"]
  ];

  return (
    <div className="keyboard">
      {rows.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {row.map((key) => (
            <button
              className={`key ${keyColours[key] || ""}`}
              key={key}
              disabled={disabled}
              onClick={() => onKeyPress({
                key: key === "⌫" ? "Backspace" : key === "ENTER" ? "Enter" : key
              })}
            >
              {key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
