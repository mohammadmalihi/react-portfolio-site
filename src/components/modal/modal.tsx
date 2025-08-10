import React from "react";
import styles from "./modal.module.scss";

type BoxContent = {
  left: React.ReactNode[];
  right: React.ReactNode[];
};

interface ModalProps {
  header: BoxContent;
  body: BoxContent;
  footer: BoxContent;
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
}

const Modal: React.FC<ModalProps> = ({
  header,
  body,
  footer,
  isOpen,
  onClose,
  className,
  headerClassName,
  bodyClassName,
  footerClassName,
}) => {
  if (!isOpen) return null;

  const renderItems = (items: React.ReactNode[]) => (
    <>
      {items.map((item, index) => (
        <div key={index} className="mx-1 d-flex align-items-center">
          {item}
        </div>
      ))}
    </>
  );

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div
        className={`${styles.modalContent} ${className || ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className={`card-header d-flex justify-content-between align-items-center ${
            styles.modalHeader
          } ${headerClassName || ""}`}
        >
          <div className="d-flex align-items-start">
            {renderItems(header.right)}
          </div>
          <div className="d-flex justify-content-end">
            {renderItems(header.left)}
          </div>
        </div>

        {/* Body */}
        <div
          className={`card-body d-flex justify-content-between align-items-center ${
            styles.modalBody
          } ${bodyClassName || ""}`}
        >
          <div className="d-flex align-items-start">
            {renderItems(body.right)}
          </div>
          <div className="d-flex justify-content-end">
            {renderItems(body.left)}
          </div>
        </div>

        {/* Footer */}
        <div
          className={`card-footer d-flex justify-content-between align-items-center ${
            styles.modalFooter
          } ${footerClassName || ""}`}
        >
          <div className="d-flex justify-content-start">
            {renderItems(footer.right)}
          </div>
          <div className="d-flex justify-content-end">
            {renderItems(footer.left)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
