// // // import React from "react";
// // // import * as XLSX from "xlsx-js-style";
// // // import { saveAs } from "file-saver";
// // // import { Button } from "@mui/material";
// // // import { ReactComponent as DownloadArroeIcon } from "@/assets/icons/downloadarrow.svg";


// // // interface ExportExcelProps {
// // //   data: any[];
// // //   fileName?: string;
// // //   headers?: string[];
// // // }

// // // const DownloadSample: React.FC<ExportExcelProps> = ({
// // //   data,
// // //   fileName = "data.xlsx",
// // //   headers,
// // // }) => {
// // //   const handleExport = () => {
// // //     if (!data || data.length === 0) return;

// // //     // Replace null/undefined with ""
// // //     const cleanedData = data.map((row) => {
// // //       const newRow: Record<string, any> = {};
// // //       Object.keys(row).forEach((key) => {
// // //         newRow[key] = row[key] == null ? "" : row[key];
// // //       });
// // //       return newRow;
// // //     });

// // //     const exportHeaders = headers ?? Object.keys(cleanedData[0]);

// // //     const headerLabels = exportHeaders.map((h) =>
// // //       h
// // //         .replace(/[_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : "")) // snake_case → camel
// // //         .replace(/^(.)/, (c) => c.toUpperCase()) // Capitalize first
// // //     );

// // //     // Prepare sheet data: headers + rows
// // //     const sheetData = [headerLabels, ...cleanedData.map((row) => exportHeaders.map((h) => row[h]))];

// // //     // Create worksheet
// // //     const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

// // //     // Apply styles
// // //     const range = XLSX.utils.decode_range(worksheet["!ref"]!);

// // //     // Loop through rows & columns
// // //     for (let R = range.s.r; R <= range.e.r; R++) {
// // //       for (let C = range.s.c; C <= range.e.c; C++) {
// // //         const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
// // //         const cell = worksheet[cellAddress];

// // //         if (!cell) continue;

// // //         // Header row (row 0)
// // //         if (R === 0) {
// // //           cell.s = {
// // //             alignment: { horizontal: "center", vertical: "center" },
// // //             font: { bold: true, color: { rgb: "FFFFFF" } },
// // //             fill: { fgColor: { rgb: "2C1538" } }, // blue background
// // //           };
// // //         } else {
// // //           // Data rows
// // //           cell.s = {
// // //             alignment: { horizontal: "center", vertical: "center" },
// // //           };
// // //         }
// // //       }
// // //     }

// // //     // Create workbook
// // //     const workbook = XLSX.utils.book_new();
// // //     XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

// // //     // Write buffer
// // //     const excelBuffer = XLSX.write(workbook, {
// // //       bookType: "xlsx",
// // //       type: "array",
// // //     });

// // //     // Save file
// // //     const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
// // //     saveAs(blob, fileName);
// // //   };

// // //   return (
// // //      <Button variant="contained" onClick={handleExport} startIcon={<DownloadArroeIcon />} sx={{ mt: 1, borderRadius: '18px' }}>
// // //               Download Template
// // //             </Button>
// // //   );
// // // };

// // // export default DownloadSample;


// // import React from "react";
// // import * as XLSX from "xlsx-js-style";
// // import { saveAs } from "file-saver";
// // import { Button } from "@mui/material";
// // import { ReactComponent as DownloadArroeIcon } from "@/assets/icons/downloadarrow.svg";
// // const bankData =[
// //   {name:'hdfc'},{name:'indian bank'}
// // ]
// // interface ExportExcelProps {
// //   data: any[];
// //   fileName?: string;
// //   headers?: string[];
// // }

// // const DownloadSample: React.FC<ExportExcelProps> = ({
// //   data,
// //   fileName = "data.xlsx",
// //   headers,
// // }) => {
// //   // const handleExport = () => {
// //   //   if (!data || data.length === 0) return;

// //   //   // Replace null/undefined with ""
// //   //   const cleanedData = data.map((row) => {
// //   //     const newRow: Record<string, any> = {};
// //   //     Object.keys(row).forEach((key) => {
// //   //       newRow[key] = row[key] == null ? "" : row[key];
// //   //     });
// //   //     return newRow;
// //   //   });

// //   //   const exportHeaders = headers ?? Object.keys(cleanedData[0]);

// //   //   // Prepare sheet data: headers + rows (keep header order)
// //   //   const sheetData = [
// //   //     exportHeaders, // original header order
// //   //     ...cleanedData.map((row) => exportHeaders.map((h) => row[h] ?? "")),
// //   //   ];

// //   //   // Create worksheet
// //   //   const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

// //   //   // Set automatic column widths based on longest content
// //   //   const colWidths = exportHeaders.map((header) => {
// //   //     const maxLength = Math.max(
// //   //       header.length,
// //   //       ...cleanedData.map((r) =>
// //   //         r[header] ? String(r[header]).length : 0
// //   //       )
// //   //     );
// //   //     // add padding
// //   //     return { wch: Math.min(Math.max(maxLength + 2, 12), 35) };
// //   //   });
// //   //   worksheet["!cols"] = colWidths;

// //   //   // Apply styles
// //   //   const range = XLSX.utils.decode_range(worksheet["!ref"]!);

// //   //   for (let R = range.s.r; R <= range.e.r; R++) {
// //   //     for (let C = range.s.c; C <= range.e.c; C++) {
// //   //       const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
// //   //       const cell = worksheet[cellAddress];
// //   //       if (!cell) continue;

// //   //       // Header row style
// //   //       if (R === 0) {
// //   //         cell.s = {
// //   //           alignment: { horizontal: "center", vertical: "center", wrapText: true },
// //   //           font: { bold: true, color: { rgb: "FFFFFF" }, sz: 11 },
// //   //           fill: { fgColor: { rgb: "2C1538" } },
// //   //           border: {
// //   //             top: { style: "thin", color: { rgb: "999999" } },
// //   //             bottom: { style: "thin", color: { rgb: "999999" } },
// //   //             left: { style: "thin", color: { rgb: "999999" } },
// //   //             right: { style: "thin", color: { rgb: "999999" } },
// //   //           },
// //   //         };
// //   //       } else {
// //   //         // Data cell style
// //   //         cell.s = {
// //   //           alignment: { horizontal: "center", vertical: "center", wrapText: true },
// //   //           border: {
// //   //             top: { style: "thin", color: { rgb: "DDDDDD" } },
// //   //             bottom: { style: "thin", color: { rgb: "DDDDDD" } },
// //   //             left: { style: "thin", color: { rgb: "DDDDDD" } },
// //   //             right: { style: "thin", color: { rgb: "DDDDDD" } },
// //   //           },
// //   //         };
// //   //       }
// //   //     }
// //   //   }

// //   //   // Create workbook
// //   //   const workbook = XLSX.utils.book_new();
// //   //   XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

// //   //   // Write buffer
// //   //   const excelBuffer = XLSX.write(workbook, {
// //   //     bookType: "xlsx",
// //   //     type: "array",
// //   //   });

// //   //   // Save file
// //   //   const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
// //   //   saveAs(blob, fileName);
// //   // };

// //   const handleExport = () => {
// //     if (!data || data.length === 0) return;
  
// //     const cleanedData = data.map((row) => {
// //       const newRow: Record<string, any> = {};
// //       Object.keys(row).forEach((key) => {
// //         newRow[key] = row[key] == null ? "" : row[key];
// //       });
// //       return newRow;
// //     });
  
// //     const exportHeaders = headers ?? Object.keys(cleanedData[0]);
  
// //     // Sheet1 data
// //     const sheetData = [
// //       exportHeaders,
// //       ...cleanedData.map((row) => exportHeaders.map((h) => row[h] ?? "")),
// //     ];
  
// //     const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  
// //     // ----------------------------
// //     // 1️⃣ ADD BANK LIST DROPDOWN
// //     // ----------------------------
// //     const bankList = bankData.map((b) => b.name); // ["HDFC", "Indian Bank"]
// //     const bankSheet = XLSX.utils.aoa_to_sheet(bankList.map((name) => [name])); // vertical
  
// //     // Hidden sheet name
// //     const bankSheetName = "BankList";
  
// //     // ----------------------------
// //     // 2️⃣ ADD DATA VALIDATION TO BANK NAME COLUMN
// //     // ----------------------------
// //     const bankColumnIndex = exportHeaders.indexOf("Bank Name"); // find column index
  
// //     if (bankColumnIndex !== -1) {
// //       const rowCount = cleanedData.length;
  
// //       // Excel cell range (B2:B1000 for example)
// //       const colLetter = XLSX.utils.encode_col(bankColumnIndex);
// //       const validationRange = `${colLetter}2:${colLetter}${rowCount + 1}`;
  
// //       worksheet["!dataValidation"] = [
// //         {
// //           // Excel dropdown formula
// //           sqref: validationRange,
// //           type: "list",
// //           allowBlank: true,
// //           formula1: `=${bankSheetName}!$A$1:$A$${bankList.length}`,
// //         },
// //       ];
// //     }
  
// //     // ----------------------------
// //     // 3️⃣ Set Column Widths
// //     // ----------------------------
// //     const colWidths = exportHeaders.map((header) => {
// //       const maxLength = Math.max(
// //         header.length,
// //         ...cleanedData.map((r) => (r[header] ? String(r[header]).length : 0))
// //       );
// //       return { wch: Math.min(Math.max(maxLength + 2, 12), 35) };
// //     });
// //     worksheet["!cols"] = colWidths;
  
// //     // ----------------------------
// //     // 4️⃣ Create Workbook
// //     // ----------------------------
// //     const workbook = XLSX.utils.book_new();
// //     XLSX.utils.book_append_sheet(workbook, worksheet, "EmployeeData");
  
// //     // Add bank list sheet & hide it
// //     XLSX.utils.book_append_sheet(workbook, bankSheet, bankSheetName);
// //     bankSheet["!hidden"] = 1; // hide sheet
  
// //     // ----------------------------
// //     // 5️⃣ Save File
// //     // ----------------------------
// //     const excelBuffer = XLSX.write(workbook, {
// //       bookType: "xlsx",
// //       type: "array",
// //     });
  
// //     const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
// //     saveAs(blob, fileName);
// //   };
  
// //   return (
// //     <Button
// //       variant="contained"
// //       onClick={handleExport}
// //       startIcon={<DownloadArroeIcon />}
// //       sx={{ mt: 1, borderRadius: "18px" }}
// //     >
// //       Download Template
// //     </Button>
// //   );
// // };

// // export default DownloadSample;


// import React from "react";
// import { Workbook } from "exceljs";
// import { saveAs } from "file-saver";
// import { Button } from "@mui/material";
// import { ReactComponent as DownloadArroeIcon } from "@/assets/icons/downloadarrow.svg";

// interface ExportExcelProps {
//   data: any[];
//   fileName?: string;
//   headers?: string[];
//   bankData?: { name: string }[]; // dropdown options
// }

// const DownloadSample: React.FC<ExportExcelProps> = ({
//   data,
//   fileName = "data.xlsx",
//   headers,
//   bankData = [],
// }) => {
//   const handleExport = async () => {
//     if (!data || data.length === 0) return;

//     const cleanedData = data.map((row) => {
//       const newRow: Record<string, any> = {};
//       Object.keys(row).forEach((key) => {
//         newRow[key] = row[key] == null ? "" : row[key];
//       });
//       return newRow;
//     });

//     const exportHeaders = headers ?? Object.keys(cleanedData[0]);

//     // Create workbook
//     const workbook = new Workbook();
//     const worksheet = workbook.addWorksheet("Sample Sheet");

//     // Add Header Row
//     const headerRow = worksheet.addRow(exportHeaders);

//     // Header Styles
//     headerRow.eachCell((cell) => {
//       cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
//       cell.fill = {
//         type: "pattern",
//         pattern: "solid",
//         fgColor: { argb: "2C1538" },
//       };
//       cell.alignment = { vertical: "middle", horizontal: "center" };
//       cell.border = {
//         top: { style: "thin" },
//         bottom: { style: "thin" },
//         left: { style: "thin" },
//         right: { style: "thin" },
//       };
//     });

//     // Add data rows
//     cleanedData.forEach((row) => {
//       worksheet.addRow(exportHeaders.map((h) => row[h] ?? ""));
//     });

//     // ---------------------------------------------------------------------
//     // 🔽 BANK NAME DROPDOWN - APPLY TO ENTIRE COLUMN (FOR NEW ROWS TOO)
//     // ---------------------------------------------------------------------
//     if (bankData.length > 0) {
//       const bankList = bankData.map((b) => b.name).join(","); // "HDFC,Indian Bank,IOB"

//       const bankColIndex = exportHeaders.indexOf("Bank Name") + 1;

//       if (bankColIndex > 0) {
//         const START_ROW = 2;
//         const END_ROW = 10000; // covers future rows added by user

//         for (let r = START_ROW; r <= END_ROW; r++) {
//           const cell = worksheet.getCell(r, bankColIndex);

//           cell.dataValidation = {
//             type: "list",
//             allowBlank: true,
//             formulae: [`"${bankList}"`], // Direct dropdown
//             showErrorMessage: true,
//             errorTitle: "Invalid Bank",
//             error: "Please select a bank from the dropdown.",
//           };
//         }
//       }
//     }

//     // Auto column width
//     worksheet.columns = exportHeaders.map((h) => ({
//       header: h,
//       width: Math.max(15, h.length + 3),
//     }));

//     // Save Excel
//     const buffer = await workbook.xlsx.writeBuffer();
//     const blob = new Blob([buffer], {
//       type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//     });

//     saveAs(blob, fileName);
//   };

//   return (
//     <Button
//       variant="contained"
//       onClick={handleExport}
//       startIcon={<DownloadArroeIcon />}
//       sx={{ mt: 1, borderRadius: "18px" }}
//     >
//       Download Template
//     </Button>
//   );
// };

// export default DownloadSample;
import React from "react";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import { Button } from "@mui/material";
import { ReactComponent as DownloadArroeIcon } from "@/assets/icons/downloadarrow.svg";

interface ExportExcelProps {
  data: any[];
  fileName?: string;
  headers?: string[];
  bankData?: { name: string }[]; 
}

const DownloadSample: React.FC<ExportExcelProps> = ({
  data,
  fileName = "data.xlsx",
  headers,
  bankData = [],
}) => {
  const handleExport = async () => {
    if (!data || data.length === 0) return;

    const cleanedData = data.map((row) => {
      const newRow: Record<string, any> = {};
      Object.keys(row).forEach((key) => {
        newRow[key] = row[key] == null ? "" : row[key];
      });
      return newRow;
    });

    const exportHeaders = headers ?? Object.keys(cleanedData[0]);

    const workbook = new Workbook();
    const sheet = workbook.addWorksheet("Sample");

    // -----------------------------
    //  HEADER
    // -----------------------------
    const headerRow = sheet.addRow(exportHeaders);

    headerRow.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "2C1538" } };
      cell.alignment = { horizontal: "center", vertical: "middle" };
    });

    cleanedData.forEach((row) => {
      sheet.addRow(exportHeaders.map((h) => row[h] ?? ""));
    });

    // -----------------------------
    //  HIDDEN SHEET FOR BANK LIST
    // -----------------------------
    const bankSheet = workbook.addWorksheet("BankList");
    bankData.forEach((b, i) => {
      bankSheet.getCell(`A${i + 1}`).value = b.name;
    });
    bankSheet.state = "veryHidden";

    // -----------------------------
    //  DATA VALIDATION FOR BANK NAME
    // -----------------------------
    const bankColIndex = exportHeaders.indexOf("Bank Name") + 1;

    if (bankColIndex > 0) {
      const START = 2;
      const END = 10000; 

      for (let r = START; r <= END; r++) {
        const cell = sheet.getCell(r, bankColIndex);
        cell.dataValidation = {
          type: "list",
          allowBlank: true,
          formulae: [`=BankList!$A$1:$A$${bankData.length}`],
          showErrorMessage: true,
          errorTitle: "Invalid Bank",
          error: "Select a valid bank name from dropdown",
        };
      }
    }

    // -----------------------------
    //  AUTO WIDTH
    // -----------------------------
    sheet.columns = exportHeaders.map((h) => ({
      header: h,
      width: Math.max(15, h.length + 3),
    }));

    // -----------------------------
    //  FILE DOWNLOAD
    // -----------------------------
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob, fileName);
  };

  return (
    <Button
      variant="contained"
      onClick={handleExport}
      startIcon={<DownloadArroeIcon />}
      sx={{ mt: 1, borderRadius: "18px" }}
    >
      Download Template
    </Button>
  );
};

export default DownloadSample;
