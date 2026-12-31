# Stock Diff

Compare warehouse records with physical counts in a single HTML file. The interface, validation messages and reports are available in English and Russian. The app runs locally without external libraries, analytics or a backend.

## Quick start

1. Download [index.html](https://github.com/TheTrenly/stock-diff/raw/refs/heads/main/index.html) and open it in a current browser. English is the default. Select **RU** for Russian or **EN** to switch back. The browser remembers your choice when local storage is available.
2. Select **Try sample data**. The five sample SKUs include four discrepancies, a shortage of four units and a surplus of five. A net difference of one would hide the actual scale of the mismatch.
3. For your own data, clear the example, drag a file into each panel or paste a table including headers. Choose the worksheet, SKU and quantity columns on both sides.
4. Compare, click a chart segment to filter by status or choose **Largest gap first**. The totals cover the full comparison. Excel and CSV downloads include every filtered row in the selected order, across all pages.
5. **Save to history** keeps the entire report on this browser. You can reopen or delete reports in **History**.

## Быстрый старт

1. Скачайте [index.html](https://github.com/TheTrenly/stock-diff/raw/refs/heads/main/index.html) и откройте в современном браузере. При первом запуске выберите **RU** вверху страницы. Для проверки нажмите **Открыть пример**. В папке examples есть две тестовые выгрузки.
2. Слева загрузите учётные остатки, справа — результаты пересчёта. Можно вставить диапазон из Excel вместе с заголовками или выбрать разные листы одного файла.
3. Проверьте столбцы и нажмите **Сверить остатки**. Нажмите на сегмент диаграммы для фильтра по статусу. Повторное нажатие снимает фильтр. Итоги относятся ко всей сверке, экспорт охватывает все страницы текущей выборки.
4. История хранит последние десять вручную сохранённых отчётов в этом браузере, пока хватает места. На общем компьютере не сохраняйте конфиденциальные отчёты. Удаление данных браузера удалит историю.

## Data rules

- Use one warehouse and unit of measure per comparison. Use whole signed quantities without thousands separators. Outer whitespace is trimmed. SKU matching is case sensitive. Duplicate quantities are summed using BigInt.
- Delta equals counted minus expected. Absent entries contribute zero and receive a separate status even for zero quantity. The app never writes to the source files or adjusts warehouse records.
- Accepted files up to 10 MB each include UTF-8 CSV, TSV, delimited TXT and standard unencrypted XLSX. Use commas, semicolons or tabs. Place headers in the first row. No legacy XLS, password protection or macro execution.
- Store SKU values as text. Display-only number formats and date formatting are ignored. Excel formulas use cached results and are not recalculated. Save as values if needed. XLSX requires browser support for DecompressionStream with deflate-raw. Limits include 512 columns, two million rectangular cells per sheet and 64 MB of decoded XML per workbook.
- Use XLSX for text identifiers such as 0012. CSV export uses semicolons with a UTF-8 BOM and prefixes formula-like identifiers with an apostrophe. Review untrusted data before importing.
- Language and theme preferences persist locally. History stores up to ten explicitly saved reports in browser storage, subject to quota. No cloud sync or encryption of local history. Use export for a durable copy.

## Development

Edit index.html directly. Run `node --test test.cjs` with Node.js 20 or later. No installation required. For browser checks, compare both examples, filter, switch languages, save, reload, reopen the report and export it. Report bugs using synthetic data, expected output and browser version. Keep real warehouse records out of public issues.

MIT licensed. See LICENSE.
