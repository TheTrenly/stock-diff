# Stock Diff

Compare a warehouse export with a physical count in a browser. No installation, account, analytics or network requests. The interface is in Russian.

## Try it

Download index.html, open it locally in a modern desktop browser and click **Пример**. The synthetic example has five SKUs and four discrepancies. Shortages total four units and surpluses total five. They are reported separately because the net difference of one hides the extent of the mismatch.

## Сверка

1. Открой index.html в Chrome, Firefox или Edge. В левую таблицу вставь выгрузку учётной системы, в правую — результат пересчёта. Можно загрузить файлы из examples.
2. Используй UTF-8 CSV или TSV с одной строкой заголовков. Поддерживаются запятая, точка с запятой и табуляция. Из Excel можно копировать диапазон с заголовками. Файлы XLSX напрямую не читаются.
3. Проверь выбранные столбцы, особенно если в таблице есть несколько видов количества. Нажми «Сверить остатки».
4. Выбери «Расхождения» и нажми «Скачать выборку CSV». В таблице видны первые 500 результатов, в файл попадает вся выборка. Для сохранения ведущих нулей импортируй столбец SKU в Excel как текст.

## Rules and limits

- Compare one location and unit of measure at a time. Rows with the same case-sensitive SKU are added, including signed adjustments. Outer whitespace is trimmed. Quantities must be whole units.
- Missing SKUs appear even when their other quantity is zero. Delta is actual minus expected. A missing row contributes zero to arithmetic.
- Input files are processed in memory. Large files can slow the browser. Output uses semicolons and a UTF-8 BOM. Formula-like SKU prefixes receive an apostrophe in the exported report. Review untrusted data before opening it in a spreadsheet.
- This tool never updates inventory. Review discrepancies before making corrections.

## Development

Edit index.html directly. Run `node --test test.cjs` with Node.js 20 or later. No package installation is needed. The tests exercise the embedded parser, comparison and CSV export logic. For UI checks, try both example files, switch the filter and check the exported rows.

Please report bugs with a small synthetic example, expected result and browser version. Keep customer records, real warehouse exports and credentials out of public issues.

MIT licensed. See LICENSE.
