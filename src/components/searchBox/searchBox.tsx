import React from "react";
import { FaSearch } from "react-icons/fa";
import styles from "./searchBox.module.scss";

interface SearchBoxProps {
  onSearch: (value: string) => void;
  placeholder: string;
  className?: string;
}

export const SearchBox: React.FC<SearchBoxProps> = ({
  onSearch,
  placeholder,
}) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  return (
    <div className={styles.searchBoxContainer}>
      <input
        className={styles.searchBox}
        type="text"
        placeholder={placeholder}
        onChange={handleInputChange}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "16px",
          border: "none",
        }}
      />
      <span className={styles.iconSearchBox}>
        <FaSearch />
      </span>
    </div>
  );
};
