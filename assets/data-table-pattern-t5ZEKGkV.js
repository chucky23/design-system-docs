import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Lo as t,bn as n,ei as r,gn as i,vn as a,yn as o}from"./chunk-PLRC2EL5-CfZMxvo5.js";import{Qv as s,Xv as c,ay as l,cp as u,cy as d,ey as f,fp as p,hp as m,lp as h,mp as g,oy as _,pp as v}from"./chunk-L4LWME77-BYBq4GyF.js";import{i as y,o as b,r as x,s as S,t as C}from"./chunk-CRMTNLGF-fC9kxf2t.js";import{$ as w,Ao as T,As as E,Ia as D,Ii as O,On as k,fa as A,ii as j,qr as M,ur as N,za as P,zo as F}from"./index-j55N72K5.js";var I=e(),L=[{id:`TM-101`,title:`Подключить конечную точку метрик`,status:`closed`,label:`Готово`},{id:`TM-102`,title:`Передать фильтры в реестр`,status:`progress`,label:`В работе`},{id:`TM-103`,title:`Покрыть тестами KpiGrid`,status:`blocked`,label:`Заблокирована`},{id:`TM-104`,title:`Обновить журнал изменений`,status:`open`,label:`Открыта`}],R=`<Table>
  <TableHeader>
    <TableRow><TableHead>Ключ</TableHead><TableHead>Задача</TableHead><TableHead>Статус</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    {rows.map((t) => (
      <TableRow key={t.id}>
        <TableCell mono wrap="nowrap">{t.id}</TableCell>
        <TableCell>{t.title}</TableCell>
        <TableCell><StatusTag status={t.status} label={t.label} /></TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`;function z(){return(0,I.jsxs)(M,{kind:`component`,route:`/patterns/data-table-pattern`,description:`Самостоятельная таблица с заголовком, пустым состоянием и подвалом для раздела документа или обзора. В реестр её не кладут: там таблица идёт прямо в children, а поиск, счётчик и состояния уже есть у типа экрана.`,example:(0,I.jsx)(k,{layout:`block`,code:`<DataTablePattern header={<SectionHeaderRecipe title="Задачи спринта 24" />}>
  <Card>
    <CardContent>
      ${R.split(`
`).join(`
      `)}
    </CardContent>
  </Card>
</DataTablePattern>`,children:(0,I.jsx)(F,{header:(0,I.jsx)(T,{title:`Задачи спринта 24`}),children:(0,I.jsx)(C,{children:(0,I.jsx)(x,{children:(0,I.jsxs)(c,{children:[(0,I.jsx)(_,{children:(0,I.jsxs)(d,{children:[(0,I.jsx)(l,{children:`Ключ`}),(0,I.jsx)(l,{children:`Задача`}),(0,I.jsx)(l,{children:`Статус`})]})}),(0,I.jsx)(s,{children:L.map(e=>(0,I.jsxs)(d,{children:[(0,I.jsx)(f,{mono:!0,wrap:`nowrap`,children:e.id}),(0,I.jsx)(f,{children:e.title}),(0,I.jsx)(f,{children:(0,I.jsx)(E,{status:e.status,label:e.label})})]},e.id))})]})})})})}),imports:(0,I.jsx)(N,{code:`import {
  Button, Card, CardContent, CardDescription, CardHeader, CardTitle,
  EmptyState, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle,
  Pagination, PaginationControls, PaginationNext, PaginationPage, PaginationPrev, PaginationStatus,
  StatusTag, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, VirtualTable,
} from "@chucky23/design-system/react"
import { TreeIcon } from "@chucky23/design-system/icons"
import { DataTablePattern } from "@chucky23/design-system/patterns/data-table-pattern"
import { SectionHeaderRecipe } from "@chucky23/design-system/recipes/section-header"`}),usage:(0,I.jsx)(D,{placement:[{screen:{href:`/screens/document`,label:`Документ`},slot:`sections[].content`},{screen:{href:`/screens/overview`,label:`Обзор`},slot:`sections[].content`}],use:[`Таблица подзадач в разделе документа эпика.`,`Последние сборки или задачи спринта в разделе обзора со своим подвалом.`,`Таблица в отчёте, которой нужны заголовок и пустое состояние, а типа экрана рядом нет.`],avoid:[{text:`Главный список экрана с поиском, фильтрами и счётчиком: передай Table прямо в children реестра.`,instead:{href:`/screens/registry`,label:`Реестр`}},{text:`Каркас таблицы внутри реестра повторяет его панель и состояния.`,instead:{href:`/screens/anti-patterns`,label:`Чего избегать`}},{text:`Короткий список без колонок.`,instead:{href:`/recipes/entity-row`,label:`EntityRowRecipe`}}]}),api:(0,I.jsx)(w,{items:[{name:`DataTablePattern`,props:[{name:`header`,type:`ReactNode`,description:`Заголовок над таблицей, обычно SectionHeaderRecipe.`},{name:`table`,type:`ReactNode`,description:`Таблица. Её можно передать и как children.`},{name:`emptyState`,type:`ReactNode`,description:`Пустое состояние после таблицы. Когда его показать, решает твой код.`},{name:`footer`,type:`ReactNode`,description:`Подвал под таблицей, обычно Pagination.`},{name:`rowAccentEnabled`,type:`boolean`,defaultValue:`false`,deprecated:`значок и слово в ячейке`,description:`Полосу слева у строки больше не рисует: цветных полос в системе нет. Статус строки показывает StatusTag в ячейке.`},{name:`children`,type:`ReactNode`,description:`Содержимое между таблицей и пустым состоянием.`},{name:`id`,type:`string`,description:`Якорь для ссылки на таблицу с другой части страницы.`}]}]}),related:(0,I.jsx)(j,{links:[{href:`/components/table`,label:`Table`,description:`Таблица внутри каркаса.`},{href:`/components/pagination`,label:`Pagination`,description:`Подвал с постраничной навигацией.`},{href:`/screens/registry`,label:`Реестр`,description:`Тип экрана для главного списка: Table кладётся прямо в children.`},{href:`/screens/anti-patterns`,label:`Чего избегать`,description:`Почему каркас таблицы не кладут в реестр.`}]}),children:[(0,I.jsx)(O,{id:`footer`,label:`Подвал с постраничной навигацией`,description:`Когда записей больше, чем помещается в раздел: подвал показывает страницу и общее число.`,children:(0,I.jsx)(k,{layout:`block`,code:`<DataTablePattern
  table={<Table>…</Table>}
  footer={
    <Pagination ariaLabel="Страницы таблицы">
      <PaginationStatus from={1} to={4} total={8} />
      <PaginationControls>
        <PaginationPrev disabled />
        <PaginationPage page={1} pageCount={2} />
        <PaginationNext />
      </PaginationControls>
    </Pagination>
  }
/>`,children:(0,I.jsx)(F,{table:(0,I.jsx)(C,{children:(0,I.jsx)(x,{children:(0,I.jsxs)(c,{children:[(0,I.jsx)(_,{children:(0,I.jsxs)(d,{children:[(0,I.jsx)(l,{children:`Ключ`}),(0,I.jsx)(l,{children:`Задача`})]})}),(0,I.jsx)(s,{children:L.slice(0,3).map(e=>(0,I.jsxs)(d,{children:[(0,I.jsx)(f,{mono:!0,wrap:`nowrap`,children:e.id}),(0,I.jsx)(f,{children:e.title})]},e.id))})]})})}),footer:(0,I.jsxs)(u,{ariaLabel:`Страницы таблицы`,children:[(0,I.jsx)(m,{from:1,to:3,total:8}),(0,I.jsxs)(h,{children:[(0,I.jsx)(g,{disabled:!0}),(0,I.jsx)(v,{page:1,pageCount:3}),(0,I.jsx)(p,{})]})]})})})}),(0,I.jsx)(O,{id:`empty`,label:`Пустое состояние`,description:`Когда записей ещё нет: пустое состояние объясняет, что делать, и стоит на месте таблицы.`,children:(0,I.jsx)(k,{layout:`block`,code:`<DataTablePattern
  header={<SectionHeaderRecipe title="Подзадачи" />}
  emptyState={
    <EmptyState>
      <EmptyStateIcon><TreeIcon /></EmptyStateIcon>
      <EmptyStateTitle>Подзадач нет</EmptyStateTitle>
      <EmptyStateDescription>Разбей эпик на задачи, чтобы следить за ходом работы.</EmptyStateDescription>
      <Button>Создать подзадачу</Button>
    </EmptyState>
  }
/>`,children:(0,I.jsx)(F,{header:(0,I.jsx)(T,{title:`Подзадачи`}),emptyState:(0,I.jsxs)(i,{children:[(0,I.jsx)(o,{children:(0,I.jsx)(t,{})}),(0,I.jsx)(n,{children:`Подзадач нет`}),(0,I.jsx)(a,{children:`Разбей эпик на задачи, чтобы следить за ходом работы.`}),(0,I.jsx)(r,{children:`Создать подзадачу`})]})})})}),(0,I.jsx)(O,{id:`row-status`,label:`Статус строки`,description:`Когда статус строки нужно найти глазами в длинной таблице: значок и слово StatusTag в своей колонке. Цветной полосы слева у строки нет.`,children:(0,I.jsx)(k,{fragment:!0,layout:`block`,code:`<DataTablePattern>
  <Card>
    <CardHeader><CardTitle>Статусы</CardTitle><CardDescription>Статус — значок и слово в своей колонке.</CardDescription></CardHeader>
    <CardContent>
      <Table>
        <TableBody>
          {rows.map((t) => (
            <TableRow key={t.id}>
              <TableCell mono wrap="nowrap">{t.id}</TableCell>
              <TableCell>{t.title}</TableCell>
              <TableCell><StatusTag status={t.status} label={t.label} /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </CardContent>
  </Card>
</DataTablePattern>`,children:(0,I.jsx)(F,{children:(0,I.jsxs)(C,{children:[(0,I.jsxs)(b,{children:[(0,I.jsx)(S,{children:`Статусы`}),(0,I.jsx)(y,{children:`Статус — значок и слово в своей колонке.`})]}),(0,I.jsx)(x,{children:(0,I.jsx)(c,{children:(0,I.jsx)(s,{children:L.map(e=>(0,I.jsxs)(d,{children:[(0,I.jsx)(f,{mono:!0,wrap:`nowrap`,children:e.id}),(0,I.jsx)(f,{children:e.title}),(0,I.jsx)(f,{children:(0,I.jsx)(E,{status:e.status,label:e.label})})]},e.id))})})})]})})})}),(0,I.jsx)(O,{id:`virtual-table`,label:`Виртуализированная таблица на 100 000 строк`,description:`VirtualTable строит только видимое окно строк с фиксированными заголовками и сохраняет выбранную строку по стабильному ID при переходах в начало, середину и конец массива из 100 000 записей.`,children:(0,I.jsx)(k,{fragment:!0,layout:`block`,code:`<VirtualTable
  columns={virtualColumns}
  rowCount={100_000}
  getRow={readRow}
  getRowId={(index) => \`row-\${index}\`}
  rowHeight={32}
  height={256}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let vt = DsVirtualTable::new(
    "logs-100k",
    vec!["ID".into(), "Запись".into()],
    100_000,
    |i| format!("row-{i}"),
    |i| vec![format!("row-{i}"), format!("Запись #{i}")],
)
.scroll_to_index(50_000);`,children:(0,I.jsx)(P,{})})}),(0,I.jsx)(O,{id:`specialized-matrices`,label:`Специализированные матрицы`,description:`DataGrid (фокус по ячейкам, Shift-диапазон, редактирование и буфер TSV), Spreadsheet (адресация A1, формулы SUM/AVERAGE/MIN/MAX/COUNT без eval, merge, freeze и fill handle), TreeTable, PivotTable и HeatmapTable.`,children:(0,I.jsx)(k,{layout:`block`,title:`DataGrid, Spreadsheet, TreeTable, PivotTable и HeatmapTable`,children:(0,I.jsx)(A,{})})})]})}export{z as default};