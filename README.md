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

## Dashboard, scanning and reports

- **Scanner** accepts typed SKUs and keyboard scanners ending in Enter. To use the camera on HTTPS, click **Start camera**, center one barcode and verify the result before pressing **Add**. Camera access ends on recognition or closing the dialog. Native barcode support varies by browser. The built-in fallback reads horizontal EAN-8 and EAN-13. A barcode must match the SKU in the expected table exactly. No product lookup is performed.
- Adjust staged quantities with + and −. **Apply to count** adds to existing counts, consolidates duplicate SKUs and replaces the counted input with a two-column table. A confirmation appears before merging. Staging is temporary and is lost on reload.
- Add a unit cost column in Expected. Use a single currency, up to two decimals, no grouping symbols. Currency labels never convert values. A blank price is unknown, while 0 is an explicit zero. Different prices for a repeated SKU require correction. A zero-quantity expected row can supply the price of an unexpected SKU. The built-in example shows 45.90 EUR short, 48.00 EUR over and +2.10 EUR net.
- Match rate is the share of unique SKUs present on both sides with equal quantities. Select a top gap to search for its SKU. The trend compares saved reports in save order, including any sample reports you saved.
- **PDF** downloads a paginated A4 report for the current selection, with selection totals, up to 3,000 rows. Pages are raster images. For searchable data, very long SKUs or larger exports, choose Excel. Saved history includes unit costs, so avoid saving sensitive reports on shared devices.

## Сканирование, стоимость и отчёты

В «Сканере» можно ввести артикул, использовать сканер с Enter или включить камеру. Код должен совпадать с артикулом в учёте. Проверьте код, нажмите «Добавить», затем «Внести в факт». При объединении сохраняются артикулы и суммарные количества. Необработанный список сканера сбрасывается при перезагрузке страницы.

Выберите столбец цены за единицу в учётной таблице. Допускаются запятая и точка, максимум два знака после разделителя. Пересчёта валют нет. Пустая цена исключает позицию из финансовой суммы. Стоимость хранится в сохранённых отчётах. Доля совпадений показывает, какая часть всех уникальных артикулов присутствует в обеих таблицах с одинаковым количеством.

PDF содержит текущую выборку и её итоги, до 3 000 строк. Страницы сохраняются как изображения. Для поиска по тексту и больших выгрузок используйте Excel.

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
