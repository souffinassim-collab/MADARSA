import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function exportToExcel(data: any[], filename: string, columns: { key: string; label: string }[]) {
  const worksheet = XLSX.utils.json_to_sheet(
    data.map(item => {
      const row: any = {};
      columns.forEach(col => {
        row[col.label] = item[col.key];
      });
      return row;
    })
  );
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

export function exportToPDF(data: any[], filename: string, columns: { key: string; label: string }[], title: string) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(title, 14, 15);
  
  const tableData = data.map(item => 
    columns.map(col => {
      const value = item[col.key];
      if (value === null || value === undefined) return '';
      if (typeof value === 'object' && value !== null) {
        if (value.firstName && value.lastName) {
          return `${value.firstName} ${value.lastName}`;
        }
        return JSON.stringify(value);
      }
      return String(value);
    })
  );

  autoTable(doc, {
    head: [columns.map(col => col.label)],
    body: tableData,
    startY: 25,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [66, 139, 202] }
  });

  doc.save(`${filename}.pdf`);
}

