import React, { useState, useCallback } from 'react';
import { generatePassword } from './utils';
import './App.css';

function App() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleGeneratePassword = useCallback(() => {
    const newPassword = generatePassword(
      length,
      includeUppercase,
      includeNumbers,
      includeSymbols
    );
    setPassword(newPassword);
    setCopied(false);
  }, [length, includeUppercase, includeNumbers, includeSymbols]);

  const handleCopyPassword = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  React.useEffect(() => {
    handleGeneratePassword();
  }, [handleGeneratePassword]);

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Password Generator</h1>
        
        <div className="password-display">
          <input
            type="text"
            value={password}
            readOnly
            className="password-input"
            placeholder="Click Generate to create a password"
          />
          <button
            className={`copy-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopyPassword}
            title="Copy to clipboard"
          >
            {copied ? '✓ Copied!' : '📋 Copy'}
          </button>
        </div>

        <div className="controls">
          <div className="length-control">
            <label htmlFor="length">Length: {length}</label>
            <input
              type="range"
              id="length"
              min="8"
              max="64"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="slider"
            />
          </div>

          <div className="options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeUppercase}
                onChange={(e) => setIncludeUppercase(e.target.checked)}
              />
              <span>Uppercase (A-Z)</span>
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
              />
              <span>Numbers (0-9)</span>
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
              />
              <span>Symbols (!@#$%...)</span>
            </label>
          </div>

          <button
            className="generate-btn"
            onClick={handleGeneratePassword}
          >
            Generate Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
