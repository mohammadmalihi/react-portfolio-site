import React, { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoIosCloseCircle } from "react-icons/io";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./comboBox.module.scss";

interface ComboBoxProps {
  options: string[];
  onSelect: (value: string) => void;
  placeholder?: string;
}

export const ComboBox: React.FC<ComboBoxProps> = ({
  options,
  onSelect,
  placeholder = "اداره اجرایی",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (option: string) => {
    onSelect(option);
    setIsModalOpen(false);
    setIsOpen(false);
    setSearchTerm(option);
  };

  return (
    <div className={styles.comboBoxContainer}>
      <div
        className={styles.comboBox}
        onClick={() => {
          if (window.innerWidth <= 768) {
            setIsModalOpen(true);
          } else {
            setIsOpen(!isOpen);
          }
        }}
      >
        <span>{searchTerm || placeholder}</span>
        <span className={styles.iconComboBox}>
          <MdKeyboardArrowDown />
        </span>
      </div>

      {/* برای دسکتاپ */}
      {isOpen && (
        <div className={styles.dropdownComboBoxMenu}>
          <input
            type="text"
            className="form-control my-2"
            placeholder="جستجو..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <ul className="list-group">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <li
                  key={index}
                  className="list-group-item list-group-item-action"
                  onClick={() => handleSelect(option)}
                >
                  {option}
                </li>
              ))
            ) : (
              <li className="list-group-item">هیچ موردی یافت نشد</li>
            )}
          </ul>
        </div>
      )}

      {/* مدال برای موبایل */}
      {isModalOpen && (
        <div className="modal d-block" onClick={() => setIsModalOpen(false)}>
          <div
            className="modal-dialog modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`modal-content ${styles.modalContent}`}>
              <div className="modal-header">
                <h5 className="modal-title">انتخاب گزینه</h5>
                <IoIosCloseCircle
                  className={styles.closeButton}
                  onClick={() => setIsModalOpen(false)}
                />
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="جستجو..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <ul className="list-group">
                  {filteredOptions.length > 0 ? (
                    filteredOptions.map((option, index) => (
                      <li
                        key={index}
                        className="list-group-item list-group-item-action"
                        onClick={() => handleSelect(option)}
                      >
                        {option}
                      </li>
                    ))
                  ) : (
                    <li className="list-group-item">هیچ موردی یافت نشد</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
