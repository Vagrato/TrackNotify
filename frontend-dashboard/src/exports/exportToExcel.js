import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

/**
 * Export data to Excel
 * @param {Array} data - Array of objects to export
 * @param {string} fileName - Name of the output file (without extension)
 */
export const exportToExcel = async (data, fileName = 'export') => {
  if (!Array.isArray(data) || data.length === 0) {
    console.error('No data to export.');
    return;
  }

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Data');

  // Extract headers from the first object keys
  const headers = Object.keys(data[0]);
  worksheet.columns = headers.map((header) => ({
    header: header.charAt(0).toUpperCase() + header.slice(1),
    key: header,
    width: 20,
  }));

  // Add rows
  data.forEach((row) => {
    worksheet.addRow(row);
  });

  // Style header row
  const headerRow = worksheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF1F4E78' },
  };

  // Save to Blob and trigger download
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  saveAs(blob, `${fileName}.xlsx`);
};
