import React, { useEffect, useState } from "react";
import Styles from "./table.module.scss";

interface DynamicTableProps {
  fetchData: () => Promise<any[]>;
}

const DynamicTable: React.FC<DynamicTableProps> = ({ fetchData }) => {
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);

  useEffect(() => {
    fetchData().then((result) => {
      if (result.length > 0) {
        setColumns(Object.keys(result[0]));
      }
      setData(result);
    });
  }, [fetchData]);

  return (
    <table className={Styles.table}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((col) => (
              <td key={col}>
                {typeof row[col] === "object"
                  ? JSON.stringify(row[col])
                  : row[col]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DynamicTable;
