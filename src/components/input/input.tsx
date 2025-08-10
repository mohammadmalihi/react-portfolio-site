import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import styles from "./input.module.scss";

interface InputProps {
  value: string | number | undefined;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  className?: string;
  type?: string;
  maxLength?: number;
}

const Input: React.FC<InputProps> = ({
  value,
  onChange,
  placeholder,
  className,
  type = "text",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={styles.inputContainer}>
      <input
        type={type === "password" && !showPassword ? "password" : "text"}
        className={`${styles.input} ${styles.roundedInput} ${className}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {/* {type === 'password' && (
        <button 
          type="button" 
          className={styles.showPasswordButton} 
          onClick={handleTogglePasswordVisibility}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}  
        </button>
      )} */}
    </div>
  );
};

export default Input;
