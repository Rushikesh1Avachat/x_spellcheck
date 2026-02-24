import React, { useState } from "react";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

const SpellCheck = () => {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleChange = (e) => {
    const inputText = e.target.value;
    setText(inputText);

    // If textarea is empty → clear suggestion
    if (!inputText.trim()) {
      setSuggestion("");
      return;
    }

    // Split sentence into words
    const words = inputText.split(/\s+/);

    // Find first incorrect word
    for (let word of words) {
      const lowerCaseWord = word.toLowerCase();

      if (customDictionary[lowerCaseWord]) {
        setSuggestion(
          `Did you mean: ${customDictionary[lowerCaseWord]}?`
        );
        return; // Stop after first incorrect word
      }
    }

    // If no mistakes found
    setSuggestion("");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>Spell Check and Auto-Correction</h2>

      <textarea
        value={text}
        onChange={handleChange}
        rows="5"
        style={{ width: "100%", padding: "10px" }}
        placeholder="Type something..."
      />

      {suggestion && (
        <p style={{ marginTop: "10px", color: "red" }}>
          {suggestion}
        </p>
      )}
    </div>
  );
};

export default SpellCheck;