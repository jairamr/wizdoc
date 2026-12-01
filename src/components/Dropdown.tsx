import React, { useState, useEffect, useRef } from "react";

// 1. Define types for the Component structure
export interface DropdownOption {
  label: string;
  value: string | number;
}

export interface DropdownProps {
  options: DropdownOption[];
  placeholder?: string;
  onChange?: (selected: DropdownOption) => void;
}

export default function Dropdown({ 
  options, 
  placeholder = "Select an option", 
  onChange 
}: Readonly<DropdownProps>) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<DropdownOption | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Toggle open/close state
  const toggleDropdown = (): void => setIsOpen((prev) => !prev);

  // Handle option selection
  const handleOptionClick = (option: DropdownOption): void => {
    setSelectedOption(option);
    setIsOpen(false);
    if (onChange) onChange(option);
  };

  // Close the dropdown when clicking anywhere outside of it
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent): void => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Keyboard navigation helpers
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLElement>, 
    option?: DropdownOption
  ): void => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (option) {
        handleOptionClick(option);
      } else {
        toggleDropdown();
      }
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <>
    <div className="dropdown-container" ref={dropdownRef} style={styles.container}>
      {/* Dropdown Trigger Button */}
      <button
        type="button"
        onClick={toggleDropdown}
        onKeyDown={(e) => handleKeyDown(e)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        style={styles.button}
      >
        {selectedOption ? selectedOption.label : placeholder}
        <span style={styles.arrow}>{isOpen ? "▲" : "▼"}</span>
      </button>

      {/* Dropdown Menu List */}
      {isOpen && (
        <ul role="listbox" style={styles.menu}>
          {options.map((option) => (
            <li
              key={option.value}
              role="option"
              aria-selected={selectedOption?.value === option.value}
              onClick={() => handleOptionClick(option)}
              onKeyDown={(e) => handleKeyDown(e, option)}
              tabIndex={0}
              style={{
                ...styles.item,
                ...(selectedOption?.value === option.value ? styles.selectedItem : {}),
              }}
            >{option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
    </>
  );
}

// Strictly type the inline CSS dictionary
const styles: Record<string, React.CSSProperties> = {
  container: { position: "relative", width: "220px", fontFamily: "sans-serif" },
  button: {
    width: "100%",
    padding: "10px 14px",
    background: "#fff",
    border: "1px solid #ccc",
    borderRadius: "6px",
    textAlign: "left",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "14px",
    color: "#333",
  },
  arrow: { fontSize: "10px", color: "#666" },
  menu: {
    position: "absolute",
    top: "100%",
    left: 0,
    width: "100%",
    background: "#fff",
    border: "1px solid #ccc",
    borderRadius: "6px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    padding: "4px 0",
    margin: "4px 0 0 0",
    listStyle: "none",
    zIndex: 10,
    maxHeight: "200px",
    overflowY: "auto",
  },
  item: {
    padding: "10px 14px",
    cursor: "pointer",
    fontSize: "14px",
    outline: "none",
    color: "#000",
  },
  selectedItem: { background: "#f0f0f0", fontWeight: "bold", color: "#000" },
};
