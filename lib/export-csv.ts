/**
 * Utilidad universal para exportación de datos a CSV con soporte UTF-8 (BOM),
 * escape seguro de comillas y caracteres especiales para Excel / Google Sheets.
 */

export interface CSVColumn<T> {
  header: string;
  accessor: (item: T) => string | number | boolean | null | undefined;
}

export function exportToCSV<T>(
  data: T[],
  columns: CSVColumn<T>[],
  filename: string = 'export.csv'
) {
  if (!data || !data.length) {
    alert('No hay datos disponibles para exportar.');
    return;
  }

  // Encabezados
  const headers = columns.map((col) => `"${col.header.replace(/"/g, '""')}"`).join(',');

  // Filas
  const rows = data.map((item) => {
    return columns
      .map((col) => {
        const val = col.accessor(item);
        if (val === null || val === undefined) {
          return '""';
        }
        const stringVal = String(val).replace(/"/g, '""');
        return `"${stringVal}"`;
      })
      .join(',');
  });

  // UTF-8 BOM (\uFEFF) para garantizar compatibilidad con Microsoft Excel y acentos en español
  const csvContent = '\uFEFF' + [headers, ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
