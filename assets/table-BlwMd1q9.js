import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fy as t,Gr as n,Ly as r,My as i,Ny as a,Py as o,Ry as s,Vy as c,jy as l,ky as u,tw as d,zy as f}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as p,Fs as m,Jt as h,Qt as g,Rs as _,Sa as v,Wa as y,Wi as b,_r as x,ei as S,et as C,fi as w,oa as T,va as E,ya as D}from"./index-CxmXYwmG.js";var O=e();function k(){return(0,O.jsxs)(S,{kind:`component`,route:`/components/table`,description:`Плотная таблица для записей, которые сравнивают по колонкам: реестр задач, мониторинг сервисов, отчёт. Числа выровнены, статус показан значком и словом.`,usage:(0,O.jsx)(y,{use:[`Записи с колонками, которые сравнивают между собой: реестр, мониторинг, отчёт.`,`Числа и статусы в строках.`],avoid:[{text:`Реестр с заголовком, пустым состоянием и подвалом.`,instead:{href:`/patterns/data-table-pattern`,label:`DataTablePattern`}},{text:`Записи с вложенностью.`,instead:{href:`/components/tree-view`,label:`TreeView`}},{text:`Пары «свойство — значение» одной сущности.`,instead:{href:`/components/detail-panel`,label:`DetailPanel`}}]}),example:(0,O.jsx)(p,{layout:`block`,code:`<Table>
  <TableHeader>
    <TableRow>
      <TableHead>ID</TableHead>
      <TableHead>Название</TableHead>
      <TableHead>Серьёзность</TableHead>
      <TableHead>Статус</TableHead>
      <TableHead>Регион</TableHead>
      <TableHead numeric>Длительность</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell wrap="nowrap" mono>INC-4012</TableCell>
      <TableCell>Таймаут шлюза API</TableCell>
      <TableCell><Badge variant="warn">SEV-2</Badge></TableCell>
      <TableCell><StatusTag tone="err" label="Активен" /></TableCell>
      <TableCell tone="muted" wrap="nowrap" mono>us-east-1</TableCell>
      <TableCell mono numeric>14 мин</TableCell>
    </TableRow>
    {/* Остальные строки */}
  </TableBody>
</Table>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let table = DsTable::new("incidents")
    .column(DsTableColumn::new("id", "ID").monospace(true))
    .column(DsTableColumn::new("title", "Название").sortable(true))
    .column(DsTableColumn::new("duration", "Длительность").align(DsTableAlign::Right).monospace(true))
    .row(DsTableRow::new("inc-4012", ["INC-4012", "Таймаут шлюза API", "14 мин"]))
    .sort(Some(DsTableSort::asc("title")))
    .on_row_click(|id, _window, _cx| {
        let _ = id;
    });`,children:(0,O.jsxs)(u,{children:[(0,O.jsx)(f,{children:(0,O.jsxs)(c,{children:[(0,O.jsx)(s,{children:`ID`}),(0,O.jsx)(s,{children:`Название`}),(0,O.jsx)(s,{children:`Серьёзность`}),(0,O.jsx)(s,{children:`Статус`}),(0,O.jsx)(s,{children:`Регион`}),(0,O.jsx)(s,{numeric:!0,children:`Длительность`})]})}),(0,O.jsxs)(l,{children:[(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{wrap:`nowrap`,mono:!0,children:`INC-4012`}),(0,O.jsx)(a,{children:`Таймаут шлюза API`}),(0,O.jsx)(a,{children:(0,O.jsx)(d,{variant:`warn`,children:`SEV-2`})}),(0,O.jsx)(a,{children:(0,O.jsx)(_,{tone:`err`,label:`Активен`})}),(0,O.jsx)(a,{tone:`muted`,wrap:`nowrap`,mono:!0,children:`us-east-1`}),(0,O.jsx)(a,{mono:!0,numeric:!0,children:`14 мин`})]}),(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{wrap:`nowrap`,mono:!0,children:`INC-4011`}),(0,O.jsx)(a,{children:`Отставание репликации базы`}),(0,O.jsx)(a,{children:(0,O.jsx)(d,{variant:`info`,children:`SEV-3`})}),(0,O.jsx)(a,{children:(0,O.jsx)(_,{tone:`ok`,label:`Решён`})}),(0,O.jsx)(a,{tone:`muted`,wrap:`nowrap`,mono:!0,children:`eu-west-1`}),(0,O.jsx)(a,{mono:!0,numeric:!0,children:`47 мин`})]}),(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{wrap:`nowrap`,mono:!0,children:`INC-4009`}),(0,O.jsx)(a,{children:`Сервис авторизации отвечает 503`}),(0,O.jsx)(a,{children:(0,O.jsx)(d,{variant:`err`,children:`SEV-1`})}),(0,O.jsx)(a,{children:(0,O.jsx)(_,{tone:`ok`,label:`Решён`})}),(0,O.jsx)(a,{tone:`muted`,wrap:`nowrap`,mono:!0,children:`us-east-1`}),(0,O.jsx)(a,{mono:!0,numeric:!0,children:`3 мин`})]}),(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{wrap:`nowrap`,mono:!0,children:`INC-4008`}),(0,O.jsx)(a,{children:`Устарел поисковый индекс`}),(0,O.jsx)(a,{children:(0,O.jsx)(d,{variant:`info`,children:`SEV-3`})}),(0,O.jsx)(a,{children:(0,O.jsx)(_,{tone:`warn`,label:`Наблюдение`})}),(0,O.jsx)(a,{tone:`muted`,wrap:`nowrap`,mono:!0,children:`us-west-2`}),(0,O.jsx)(a,{mono:!0,numeric:!0,children:`1 ч 12 мин`})]})]})]})}),imports:(0,O.jsx)(x,{from:`@chucky23/design-system/react`,names:`Table.TableHeader.TableBody.TableFooter.TableHead.TableRow.TableCell.TableCaption.TableColgroup.TableCol.DataTable.TableToolbar.FilterBuilder.SortBuilder.ColumnVisibility.CellRenderer.RowSelection.TableDensity.AggregationFooter.ConditionalFormatting.Sparkline.ColumnPinning.ColumnResizer.ColumnReorder.RowExpansion.InlineRowEdit.RowGrouping.Comparison.ComparisonTable.toggleTableSortRule.applyTableFilters.applyTableSort.selectTableRowRange.computeColumnAggregation.resizeColumnWidth.reorderColumns.groupTableRows.evaluateConditionalTone.formatTableDuration.Badge.StatusTag`.split(`.`)}),api:(0,O.jsx)(C,{items:[{name:`Table`,props:[{name:`aria-label`,type:`string`,description:`Имя таблицы. Таблица шире контейнера прокручивается и получает остановку Tab.`},{name:`stickyHeader`,type:`boolean`,defaultValue:`false`,description:`Закрепляет шапку у верхнего края прокручиваемого контейнера таблицы.`},{name:`maxHeight`,type:`number | string`,defaultValue:`"24rem"`,description:`Максимальная высота контейнера при stickyHeader (число в px или CSS-длина).`}]},{name:`TableHeader`,props:[{name:`children`,type:`TableRow`,description:`Строка заголовков из TableHead.`}]},{name:`TableBody`,props:[{name:`children`,type:`TableRow`,description:`Строки данных. Строки с onActivate открываются стрелками и Enter.`}]},{name:`TableFooter`,props:[{name:`children`,type:`TableRow`,description:`Итоговая строка.`}]},{name:`TableCaption`,props:[{name:`children`,type:`ReactNode`,description:`Подпись таблицы под ней.`}]},{name:`TableHead`,props:[{name:`sortable`,type:`boolean`,defaultValue:`false`,description:`Заголовок становится кнопкой сортировки, aria-sort обновляется сам.`},{name:`sortDirection`,type:`"asc" | "desc" | null`,defaultValue:`null`,description:`Направление сортировки колонки.`},{name:`onSortChange`,type:`() => void`,description:`Вызывается по нажатию на заголовок.`},{name:`pin`,type:`"start" | "end"`,description:`Закрепляет колонку у края при горизонтальной прокрутке.`},{name:`numeric`,type:`boolean`,defaultValue:`false`,description:`Заголовок числовой колонки прижат вправо, как её числа.`}]},{name:`TableRow`,props:[{name:`onActivate`,type:`() => void`,description:`Вся строка кликабельна, кроме кнопок, ссылок и полей внутри.`},{name:`current`,type:`boolean`,defaultValue:`false`,description:`Текущая строка, например открытая в панели: aria-current="true" и заливка --selected, как у выбранной строки.`},{name:`selected`,type:`boolean`,defaultValue:`false`,description:`Строка отмечена флажком для групповых действий: заливка --selected. Панель действий даёт RegistryWorkspace selection.`},{name:`rowAccentToken`,type:`string`,deprecated:`значок и слово в ячейке`,description:`Полосу слева больше не рисует: цветных полос в системе нет. Сигнал строки покажи StatusTag или SignalIcon в ячейке.`}]},{name:`TableCell`,props:[{name:`tone`,type:`"default" | "muted"`,defaultValue:`"default"`,description:`muted приглушает вторичные значения.`},{name:`wrap`,type:`"normal" | "nowrap"`,defaultValue:`"normal"`,description:`Перенос по словам. nowrap держит ключи и действия в одну строку, у pin="end" он по умолчанию.`},{name:`pin`,type:`"start" | "end"`,description:`Закрепляет ячейку у края.`},{name:`numeric`,type:`boolean`,defaultValue:`false`,description:`Число: прижато вправо и набрано табличными цифрами, разряды встают друг под другом. Шрифт не меняет.`},{name:`mono`,type:`boolean`,defaultValue:`false`,description:`SF Mono с табличными цифрами для ID, дат, времени и длительностей. Счётчики и проценты остаются SF Pro.`},{name:`size`,type:`"default" | "sm"`,defaultValue:`"default"`,description:`sm — мета-колонка 11 px цвета --subtle. Вместе с mono даёт мета-ключ SF Mono 11.`}]},{name:`TableColgroup`,props:[{name:`children`,type:`TableCol`,description:`Обёртка над нативным colgroup.`}]},{name:`TableCol`,props:[{name:`width`,type:`number`,description:`Ширина в пикселях. Не сочетается с widthPercent.`},{name:`widthPercent`,type:`number`,description:`Ширина в процентах. Не сочетается с width.`},{name:`minWidth`,type:`number`,description:`Нижняя граница в пикселях, работает вместе с обоими.`}]}]}),related:(0,O.jsx)(w,{links:[{href:`/patterns/data-table-pattern`,label:`DataTablePattern`,description:`Таблица с шапкой, пустым состоянием и подвалом.`},{href:`/components/document-editor/layout#api-doctable`,label:`DocTable`,description:`Таблица для чтения внутри документа, когда порядок строк задаёт автор отчёта.`},{href:`/components/pagination`,label:`Pagination`,description:`Подвал таблицы с диапазоном записей.`},{href:`/recipes/severity`,label:`SeverityRecipe`,description:`Ступени SEV-1…SEV-4 с сигнальным цветом.`},{href:`/components/status-tag`,label:`StatusTag`,description:`Статус задачи значком и словом.`}]}),children:[(0,O.jsx)(b,{id:`sorting`,label:`Сортировка`,description:`Когда записи сравнивают по числу, например по задержке. TableHead с sortable рисует кнопку и значок направления.`,children:(0,O.jsx)(p,{fragment:!0,layout:`block`,code:`<TableHead sortable sortDirection={directionFor("latency")} onSortChange={() => toggle("latency")}>
  Задержка p99
</TableHead>`,children:(0,O.jsx)(T,{})})}),(0,O.jsxs)(b,{id:`columns`,label:`Ширины колонок`,description:`Когда у колонок разный вес: номер узкий, название широкое. TableColgroup и TableCol задают ширины без классов на каждой ячейке.`,children:[(0,O.jsx)(p,{layout:`block`,title:`Проценты`,code:`<Table>
  <TableColgroup>
    <TableCol widthPercent={14} />
    <TableCol />
    <TableCol widthPercent={14} />
  </TableColgroup>
  …
</Table>`,children:(0,O.jsxs)(u,{children:[(0,O.jsxs)(t,{children:[(0,O.jsx)(o,{widthPercent:14}),(0,O.jsx)(o,{}),(0,O.jsx)(o,{widthPercent:14})]}),(0,O.jsx)(f,{children:(0,O.jsxs)(c,{children:[(0,O.jsx)(s,{children:`ID`}),(0,O.jsx)(s,{children:`Задача`}),(0,O.jsx)(s,{children:`Срок`})]})}),(0,O.jsxs)(l,{children:[(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{mono:!0,children:`TASK-001`}),(0,O.jsx)(a,{children:`Сменить доступы к рабочей базе данных`}),(0,O.jsx)(a,{mono:!0,children:`24.04.2026`})]}),(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{mono:!0,children:`TASK-002`}),(0,O.jsx)(a,{children:`Разобрать всплеск промахов кеша CDN в eu-west-1`}),(0,O.jsx)(a,{mono:!0,children:`25.04.2026`})]})]})]})}),(0,O.jsx)(p,{layout:`block`,title:`Пиксели и minWidth`,code:`<TableColgroup>
  <TableCol width={40} />
  <TableCol widthPercent={40} minWidth={180} />
  <TableCol />
  <TableCol width={96} />
</TableColgroup>`,children:(0,O.jsxs)(u,{children:[(0,O.jsxs)(t,{children:[(0,O.jsx)(o,{width:40}),(0,O.jsx)(o,{widthPercent:40,minWidth:180}),(0,O.jsx)(o,{}),(0,O.jsx)(o,{width:96})]}),(0,O.jsx)(f,{children:(0,O.jsxs)(c,{children:[(0,O.jsx)(s,{numeric:!0,children:`№`}),(0,O.jsx)(s,{children:`Задача`}),(0,O.jsx)(s,{children:`Ответственный`}),(0,O.jsx)(s,{children:`Срок`})]})}),(0,O.jsxs)(l,{children:[(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{tone:`muted`,numeric:!0,children:`1`}),(0,O.jsx)(a,{children:`Добавить трассировку в регистрацию`}),(0,O.jsx)(a,{tone:`muted`,children:`Алиса`}),(0,O.jsx)(a,{mono:!0,children:`28.04.2026`})]}),(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{tone:`muted`,numeric:!0,children:`2`}),(0,O.jsxs)(a,{children:[`Описать разбор инцидента `,(0,O.jsx)(m,{children:`INC-4012`})]}),(0,O.jsx)(a,{tone:`muted`,children:`Дмитрий`}),(0,O.jsx)(a,{mono:!0,children:`26.04.2026`})]})]})]})})]}),(0,O.jsx)(b,{id:`current`,label:`Текущая строка и итог`,description:`Когда одна запись открыта рядом в панели или нужен итог: current отмечает строку заливкой выбора и aria-current, TableFooter и TableCaption замыкают таблицу.`,children:(0,O.jsx)(p,{layout:`block`,code:`<Table>
  <TableCaption>Сервисы за последний час</TableCaption>
  <TableHeader>…</TableHeader>
  <TableBody>
    <TableRow><TableCell>api-gateway</TableCell>…</TableRow>
    <TableRow current><TableCell>auth-service</TableCell>…</TableRow>
  </TableBody>
  <TableFooter>
    <TableRow><TableCell>Всего</TableCell><TableCell numeric>16 070</TableCell></TableRow>
  </TableFooter>
</Table>`,children:(0,O.jsxs)(u,{children:[(0,O.jsx)(i,{children:`Сервисы за последний час`}),(0,O.jsx)(f,{children:(0,O.jsxs)(c,{children:[(0,O.jsx)(s,{children:`Сервис`}),(0,O.jsx)(s,{numeric:!0,children:`Запросов в секунду`})]})}),(0,O.jsxs)(l,{children:[(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{children:`api-gateway`}),(0,O.jsx)(a,{numeric:!0,children:`12 450`})]}),(0,O.jsxs)(c,{current:!0,children:[(0,O.jsx)(a,{children:`auth-service`}),(0,O.jsx)(a,{numeric:!0,children:`3 200`})]}),(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{children:`search-indexer`}),(0,O.jsx)(a,{numeric:!0,children:`420`})]})]}),(0,O.jsx)(r,{children:(0,O.jsxs)(c,{children:[(0,O.jsx)(a,{children:`Всего`}),(0,O.jsx)(a,{numeric:!0,children:`16 070`})]})})]})})}),(0,O.jsx)(b,{id:`scenarios`,label:`Сценарии данных`,description:`Переключай сценарии, чтобы проверить длинные названия, пустое состояние, загрузку и ошибку.`,children:(0,O.jsx)(p,{layout:`block`,children:(0,O.jsx)(D,{})})}),(0,O.jsx)(b,{id:`comparison`,label:`Матрица сравнения Comparison`,description:`Сравнение характеристик по колонкам вариантов с выделением рекомендуемой колонки.`,children:(0,O.jsx)(p,{layout:`block`,code:`<Comparison
  options={["Базовый", "Про", "Команда"]}
  featuredIndex={1}
  rows={[
    { feature: "SSO / SAML", values: [false, true, true] },
    { feature: "Хранилище", values: ["10 ГБ", "100 ГБ", "1 ТБ"] },
    { feature: "Поддержка SLA", values: [false, false, true] },
  ]}
/>`,children:(0,O.jsx)(n,{options:[`Базовый`,`Про`,`Команда`],featuredIndex:1,rows:[{feature:`SSO / SAML`,values:[!1,!0,!0]},{feature:`Хранилище`,values:[`10 ГБ`,`100 ГБ`,`1 ТБ`]},{feature:`Поддержка SLA`,values:[!1,!1,!0]}]})})}),(0,O.jsx)(b,{id:`data-table`,label:`DataTable, фильтры, сортировка и агрегация`,description:`Полная таблица данных с многоколоночной сортировкой (клик и Shift+клик), конструкторами фильтров AND/OR и сортировки, видимостью колонок, плотностью, выбором диапазоном Shift, CellRenderer, Sparkline, условным форматированием и подвалом агрегации по всей отфильтрованной выборке.`,children:(0,O.jsx)(p,{fragment:!0,layout:`block`,code:`<DataTable
  columns={metricColumns}
  rows={metricRows}
  getRowId={(row) => row.id}
  selectable
  showToolbar
  aggregateColumnId="latency"
  onExport={exportRows}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let footer = DsAggregationFooter::from_values("agg", &[DsCellValue::Number(10.0), DsCellValue::Number(20.0)]);
let spark = DsSparkline::new("trend", vec![12.0, 18.0, 15.0, 22.0]).kind(DsSparklineKind::Area);`,children:(0,O.jsx)(g,{})})}),(0,O.jsx)(b,{id:`table-columns`,label:`Закрепление, ресайз и перестановка колонок`,description:`ColumnPinning удерживает начальную и конечную колонки при горизонтальной прокрутке, ColumnResizer меняет ширину с защитой minWidth, а ColumnReorder синхронно переставляет заголовки и ячейки.`,children:(0,O.jsx)(p,{fragment:!0,layout:`block`,code:`<ColumnPinning columnId="a" side="start" onPinChange={setPin} />
<ColumnReorder columns={orderedColumns} onOrderChange={setColumnOrder} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let next_width = resize_column_width(140.0, 20.0, 80.0, 640.0);
let next_order = reorder_columns(&["a".into(), "b".into(), "c".into()], "c", "a");`,children:(0,O.jsx)(E,{})})}),(0,O.jsx)(b,{id:`table-rows`,label:`Раскрытие строк, строчное редактирование и группировка`,description:`RowExpansion раскрывает подробности по ключу строки без изменения соседей, InlineRowEdit начинает правку по двойному клику (Enter сохраняет, Escape отменяет), а RowGrouping сворачивает и раскрывает группы строк.`,children:(0,O.jsx)(p,{fragment:!0,layout:`block`,code:`<DataTable
  columns={rowColumns}
  rows={groupedRows}
  getRowId={(row) => row.id}
  groupBy={(row) => row.group}
  renderRowDetail={(rowId) => <span>Подробности {rowId}</span>}
  onCellEdit={saveCell}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let groups = group_table_rows(&items, |item| item.group.clone());
let edit = DsInlineRowEdit::new("cell-edit", "Узел A", true);`,children:(0,O.jsx)(v,{})})}),(0,O.jsx)(b,{id:`comparison-table`,label:`Таблица сравнения вариантов`,description:`ComparisonTable сопоставляет характеристики по строкам и варианты по колонкам, выделяя рекомендуемую колонку нейтральным слоем без теней.`,children:(0,O.jsx)(p,{fragment:!0,layout:`block`,code:`<ComparisonTable options={planOptions} features={planFeatures} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let cmp = DsComparisonTable::new(
    "plans",
    vec![DsComparisonOption::new("team", "Командный").recommended(true)],
    vec![DsComparisonFeature::new("sso", "Единый вход", ["Да"])],
);`,children:(0,O.jsx)(h,{})})})]})}export{k as default};