// import React from "react";
// import * as XLSX from "xlsx-js-style";
// import { saveAs } from "file-saver";
// import { Button } from "@mui/material";
// import { ReactComponent as Exporticon } from "@/assets/logo/logout.svg";


// interface ExportExcelProps {
//   data: any[];
//   fileName?: string;
//   headers?: string[];
// }

// const ExportExcel: React.FC<ExportExcelProps> = ({
//   data,
//   fileName = "data.xlsx",
//   headers,
// }) => {
//   const handleExport = () => {
//     if (!data || data.length === 0) return;

//     // Replace null/undefined with ""
//     const cleanedData = data.map((row) => {
//       const newRow: Record<string, any> = {};
//       Object.keys(row).forEach((key) => {
//         newRow[key] = row[key] == null ? "" : row[key];
//       });
//       return newRow;
//     });

//     const exportHeaders = headers ?? Object.keys(cleanedData[0]);

//     const headerLabels = exportHeaders.map((h) =>
//       h
//         .replace(/[_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : "")) // snake_case → camel
//         .replace(/^(.)/, (c) => c.toUpperCase()) // Capitalize first
//     );

//     // Prepare sheet data: headers + rows
//     const sheetData = [headerLabels, ...cleanedData.map((row) => exportHeaders.map((h) => row[h]))];

//     // Create worksheet
//     const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

//     // Apply styles
//     const range = XLSX.utils.decode_range(worksheet["!ref"]!);

//     // Loop through rows & columns
//     for (let R = range.s.r; R <= range.e.r; R++) {
//       for (let C = range.s.c; C <= range.e.c; C++) {
//         const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
//         const cell = worksheet[cellAddress];

//         if (!cell) continue;

//         // Header row (row 0)
//         if (R === 0) {
//           cell.s = {
//             alignment: { horizontal: "center", vertical: "center" },
//             font: { bold: true, color: { rgb: "FFFFFF" } },
//             fill: { fgColor: { rgb: "2C1538" } }, // blue background
//           };
//         } else {
//           // Data rows
//           cell.s = {
//             alignment: { horizontal: "center", vertical: "center" },
//           };
//         }
//       }
//     }

//     // Create workbook
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

//     // Write buffer
//     const excelBuffer = XLSX.write(workbook, {
//       bookType: "xlsx",
//       type: "array",
//     });

//     // Save file
//     const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
//     saveAs(blob, fileName);
//   };

//   return (
//     <Button variant="outlined" onClick={handleExport} sx={{display:'flex',gap:1}}>
//     <Exporticon/> Export
//     </Button>
//   );
// };

// export default ExportExcel;


import React from "react";
import * as XLSX from "xlsx-js-style";
import { saveAs } from "file-saver";
import { Button } from "@mui/material";
import { ReactComponent as Exporticon } from "@/assets/logo/logout.svg";

interface ExportExcelProps {
  data: any[];
  fileName?: string;
  headers?: string[];
}

const ExportExcel: React.FC<ExportExcelProps> = ({
  data,
  fileName = "data.xlsx",
  headers,
}) => {
  const handleExport = () => {
    if (!data || data.length === 0) return;

    // Replace null/undefined with ""
    const cleanedData = data.map((row) => {
      const newRow: Record<string, any> = {};
      Object.keys(row).forEach((key) => {
        newRow[key] = row[key] == null ? "" : row[key];
      });
      return newRow;
    });

    const exportHeaders = headers ?? Object.keys(cleanedData[0]);

    // Prepare sheet data: headers + rows (preserve header order)
    const sheetData = [
      exportHeaders,
      ...cleanedData.map((row) => exportHeaders.map((h) => row[h] ?? "")),
    ];

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

    // 🔹 Auto-adjust column widths based on header and data
    const colWidths = exportHeaders.map((header) => {
      const maxLength = Math.max(
        header.length,
        ...cleanedData.map((r) => (r[header] ? String(r[header]).length : 0))
      );
      return { wch: Math.min(Math.max(maxLength + 2, 12), 40) }; // between 12–40 width
    });
    worksheet["!cols"] = colWidths;

    // 🔹 Apply styling
    const range = XLSX.utils.decode_range(worksheet["!ref"]!);

    for (let R = range.s.r; R <= range.e.r; R++) {
      for (let C = range.s.c; C <= range.e.c; C++) {
        const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
        const cell = worksheet[cellAddress];
        if (!cell) continue;

        // Header row style
        if (R === 0) {
          cell.s = {
            alignment: { horizontal: "center", vertical: "center", wrapText: true },
            font: { bold: true, color: { rgb: "FFFFFF" }, sz: 11 },
            fill: { fgColor: { rgb: "2C1538" } },
            border: {
              top: { style: "thin", color: { rgb: "CCCCCC" } },
              bottom: { style: "thin", color: { rgb: "CCCCCC" } },
              left: { style: "thin", color: { rgb: "CCCCCC" } },
              right: { style: "thin", color: { rgb: "CCCCCC" } },
            },
          };
        } else {
          // Data cell style
          cell.s = {
            alignment: { horizontal: "center", vertical: "center", wrapText: true },
            border: {
              top: { style: "thin", color: { rgb: "EEEEEE" } },
              bottom: { style: "thin", color: { rgb: "EEEEEE" } },
              left: { style: "thin", color: { rgb: "EEEEEE" } },
              right: { style: "thin", color: { rgb: "EEEEEE" } },
            },
          };
        }
      }
    }

    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    // Write to buffer
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    // Save file
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, fileName);
  };

  return (
    <Button
      variant="outlined"
      onClick={handleExport}
      sx={{ display: "flex", gap: 1, borderRadius: "10px" }}
    >
      <Exporticon /> Export
    </Button>
  );
};

export default ExportExcel;
