import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Bp as t,Hp as n,Lp as r,Rp as i,Up as a,Vp as o,Wp as s,zp as c}from"./chunk-C3GUITPO-D03fdxoB.js";import{Fn as l,Ki as u,Vs as d,et as f,ii as p,mi as m,ni as h,qa as g,vr as _}from"./index-C9Nott8Z.js";var v=e();function y(){return(0,v.jsxs)(h,{kind:`component`,route:`/components/pagination`,description:`Подвал длинной таблицы или списка: диапазон записей слева, кнопки предыдущей и следующей страницы справа. Номер страницы хранит приложение.`,usage:(0,v.jsx)(g,{use:[`Подвал длинной таблицы или списка, который грузится по страницам.`],avoid:[{text:`Список, который помещается целиком или грузится при прокрутке.`},{text:`Переход между шагами формы.`,instead:{href:`/components/button`,label:`Button`}}]}),example:(0,v.jsx)(l,{fragment:!0,layout:`block`,code:`<Pagination ariaLabel="Страницы реестра">
  <span role="status">
    <PaginationStatus from={from} to={to} total={200} />
  </span>
  <PaginationControls>
    <PaginationPrev disabled={page === 1} onClick={() => setPage((current) => current - 1)} />
    <PaginationPage page={page} pageCount={14} />
    <PaginationNext disabled={page === 14} onClick={() => setPage((current) => current + 1)} />
  </PaginationControls>
</Pagination>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let pager = DsPagination::new("registry-pages", 1, 14)
    .with_items_summary(200, 15)
    .sibling_count(1)
    .on_page_change(|next_page, _window, _cx| {
        let _ = next_page;
    });`,children:(0,v.jsx)(p,{})}),imports:(0,v.jsx)(_,{from:`@chucky23/design-system/react`,names:[`Pagination`,`PaginationStatus`,`PaginationSummary`,`PaginationControls`,`PaginationFirst`,`PaginationPrev`,`PaginationPage`,`PaginationNext`,`PaginationLast`]}),api:(0,v.jsx)(f,{items:[{name:`Pagination`,props:[{name:`ariaLabel`,type:`string`,defaultValue:`"Страницы"`,description:`Имя навигации для скринридера.`},{name:`messages`,type:`Partial<PaginationMessages>`,description:`Строки всех частей: label, status, previous, next, previousLabel, nextLabel. По умолчанию русские: «1–15 из 200», «Назад», «Вперёд». Непереданные остаются русскими.`}]},{name:`PaginationStatus`,props:[{name:`from`,type:`number`,required:!0,description:`Номер первой записи страницы, с единицы.`},{name:`to`,type:`number`,required:!0,description:`Номер последней записи страницы.`},{name:`total`,type:`number`,required:!0,description:`Всего записей.`}]},{name:`PaginationSummary`,props:[{name:`children`,type:`ReactNode`,description:`Сводка рядом со статусом: счётчики по состояниям.`}]},{name:`PaginationControls`,props:[{name:`children`,type:`ReactNode`,description:`Группа кнопок: PaginationFirst, PaginationPrev, PaginationPage, PaginationNext, PaginationLast.`}]},{name:`PaginationFirst`,props:[{name:`onClick`,type:`() => void`,description:`Переход на первую страницу.`},{name:`disabled`,type:`boolean`,description:`Отключает кнопку на первой странице.`},{name:`ariaLabel`,type:`string`,defaultValue:`"Первая страница"`,description:`Имя кнопки.`}]},{name:`PaginationPrev`,props:[{name:`onClick`,type:`() => void`,description:`Переход на предыдущую страницу.`},{name:`disabled`,type:`boolean`,description:`Отключает кнопку на первой странице.`},{name:`ariaLabel`,type:`string`,defaultValue:`"Предыдущая страница"`,description:`Имя кнопки.`}]},{name:`PaginationPage`,props:[{name:`page`,type:`number`,required:!0,description:`Текущая страница, с единицы.`},{name:`pageCount`,type:`number`,required:!0,description:`Всего страниц.`}]},{name:`PaginationNext`,props:[{name:`onClick`,type:`() => void`,description:`Переход на следующую страницу.`},{name:`disabled`,type:`boolean`,description:`Отключает кнопку на последней странице.`},{name:`ariaLabel`,type:`string`,defaultValue:`"Следующая страница"`,description:`Имя кнопки.`}]},{name:`PaginationLast`,props:[{name:`onClick`,type:`() => void`,description:`Переход на последнюю страницу.`},{name:`disabled`,type:`boolean`,description:`Отключает кнопку на последней странице.`},{name:`ariaLabel`,type:`string`,defaultValue:`"Последняя страница"`,description:`Имя кнопки.`}]}]}),related:(0,v.jsx)(m,{links:[{href:`/patterns/data-table-pattern`,label:`DataTablePattern`,description:`Таблица с подвалом: Pagination кладут в слот footer.`},{href:`/components/table`,label:`Table`,description:`Строки, которые разбиты на страницы.`}]}),children:[(0,v.jsx)(u,{id:`single-page`,label:`Одна страница и крайние границы`,description:`Когда все записи поместились на одну страницу: подвал остаётся, все кнопки переходов отключены.`,children:(0,v.jsx)(l,{layout:`block`,code:`<Pagination ariaLabel="Страницы задач">
  <PaginationStatus from={1} to={6} total={6} />
  <PaginationControls>
    <PaginationFirst disabled />
    <PaginationPrev disabled />
    <PaginationPage page={1} pageCount={1} />
    <PaginationNext disabled />
    <PaginationLast disabled />
  </PaginationControls>
</Pagination>`,children:(0,v.jsxs)(r,{ariaLabel:`Страницы задач`,children:[(0,v.jsx)(s,{from:1,to:6,total:6}),(0,v.jsxs)(i,{children:[(0,v.jsx)(c,{disabled:!0}),(0,v.jsx)(a,{disabled:!0}),(0,v.jsx)(n,{page:1,pageCount:1}),(0,v.jsx)(o,{disabled:!0}),(0,v.jsx)(t,{disabled:!0})]})]})})}),(0,v.jsx)(u,{id:`summary`,label:`Сводка`,description:`Когда читателю важна разбивка записей по статусам: PaginationSummary ставит счётчики между диапазоном и кнопками.`,children:(0,v.jsx)(l,{layout:`block`,code:`import { useState } from "react"
import { layoutClassName } from "@chucky23/design-system"
import {
  Pagination,
  PaginationControls,
  PaginationNext,
  PaginationPage,
  PaginationPrev,
  PaginationStatus,
  PaginationSummary,
  StatusTag,
} from "@chucky23/design-system/react"

function SprintPagination() {
  const total = 34
  const size = 15
  const pageCount = Math.ceil(total / size)
  const [page, setPage] = useState(1)
  const from = (page - 1) * size + 1
  const to = Math.min(page * size, total)

  return (
    <Pagination ariaLabel="Страницы спринта" className={layoutClassName("flex-wrap gap-y-2")}>
      <span role="status">
        <PaginationStatus from={from} to={to} total={total} />
      </span>
      <PaginationSummary className={layoutClassName("flex-wrap")}>
        <StatusTag status="closed" label="Готово 18" />
        <StatusTag status="progress" label="В работе 7" />
      </PaginationSummary>
      <PaginationControls className={layoutClassName("ms-auto shrink-0")}>
        <PaginationPrev disabled={page === 1} onClick={() => setPage((current) => current - 1)} />
        <PaginationPage page={page} pageCount={pageCount} />
        <PaginationNext disabled={page === pageCount} onClick={() => setPage((current) => current + 1)} />
      </PaginationControls>
    </Pagination>
  )
}`,children:(0,v.jsx)(p,{summary:(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(d,{status:`closed`,label:`Готово 18`}),(0,v.jsx)(d,{status:`progress`,label:`В работе 7`})]})})})})]})}export{y as default};