import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{ci as r}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{dv as i,ev as a,fv as o,lv as s,uv as c}from"./chunk-C3GUITPO-D03fdxoB.js";import{r as l,t as u}from"./chunk-2LWONE6V-BJz0UONJ.js";import{Fn as d,Ki as f,aa as p,et as m,fa as h,ia as g,mi as _,ni as v,qa as y,ra as b,vr as x}from"./index-C2krkJy9.js";var S=e(t(),1),C=n();function w(){let[e,t]=(0,S.useState)(!0);return(0,C.jsxs)(v,{kind:`component`,route:`/components/skeleton`,description:`Заглушка на месте содержимого с известной формой, пока оно грузится: строки списка, карточка, абзац.`,usage:(0,C.jsx)(y,{use:[`Заглушка на месте содержимого, форма которого известна: строки списка, карточка, абзац.`],avoid:[{text:`Ожидание без известной формы.`,instead:{href:`/components/spinner`,label:`Spinner`}},{text:`Состояния загрузки в типе экрана: они передаются данными.`,instead:{href:`/screens`,label:`Как устроен экран`}}]}),example:(0,C.jsx)(d,{layout:`stack`,code:`<Skeleton className="h-5 w-40" />
<Skeleton className="h-4 w-full" />
<Skeleton className="h-4 w-3/4" />`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::px;

let heading = DsSkeleton::new("sk-title")
    .shape(DsSkeletonShape::Text)
    .width(px(160.0))
    .height(px(20.0));
let line = DsSkeleton::new("sk-line")
    .shape(DsSkeletonShape::Text)
    .width(px(240.0));
let avatar = DsSkeleton::new("sk-avatar")
    .shape(DsSkeletonShape::Circle)
    .size(px(32.0));`,children:(0,C.jsx)(p,{})}),imports:(0,C.jsx)(x,{from:`@chucky23/design-system/react`,names:[`Skeleton`,`SkeletonText`,`SkeletonAvatar`,`SkeletonCard`,`SkeletonTable`,`Shimmer`,`Card`,`CardAction`,`CardContent`,`CardFooter`,`CardHeader`,`Table`,`TableBody`,`TableCell`,`TableRow`]}),api:(0,C.jsx)(m,{items:[{name:`Skeleton`,props:[{name:`className`,type:`string`,description:`Ширина, высота и радиус. Фон bg-muted и aria-hidden заданы компонентом.`}]},{name:`SkeletonText / SkeletonAvatar / SkeletonCard / SkeletonTable`,props:[{name:`lines`,type:`number`,defaultValue:`3`,description:`Число текстовых строк в SkeletonText и SkeletonCard.`},{name:`size`,type:`"sm" | "md" | "lg"`,defaultValue:`"md"`,description:`Диаметр круглой заглушки SkeletonAvatar.`},{name:`rows / columns`,type:`number`,defaultValue:`4 / 3`,description:`Размер табличной заглушки SkeletonTable.`}]},{name:`Shimmer`,props:[{name:`loading`,type:`boolean`,defaultValue:`true`,description:`Пока true, показывает заглушку со световой полосой; при false сменяется children.`}]}]}),related:(0,C.jsx)(_,{links:[{href:`/components/spinner`,label:`Spinner`,description:`Загрузка без известной формы.`},{href:`/components/card`,label:`Card`,description:`Контейнер карточки.`},{href:`/components/table`,label:`Table`,description:`Таблица, чьи строки заменяет заглушка.`}]}),children:[(0,C.jsx)(f,{id:`card`,label:`Карточка`,description:`Когда грузится карточка: заглушка повторяет её структуру, заголовок, метку, строку и действия.`,children:(0,C.jsx)(d,{layout:`stack`,code:`<Card>
  <CardHeader>
    <Skeleton className="h-5 w-32" />
    <CardAction><Skeleton className="h-5 w-14" /></CardAction>
  </CardHeader>
  <CardContent><Skeleton className="h-4 w-full" /></CardContent>
  <CardFooter className="gap-2">
    <Skeleton className="h-6 w-20" />
    <Skeleton className="h-6 w-20" />
  </CardFooter>
</Card>`,children:(0,C.jsx)(b,{})})}),(0,C.jsx)(f,{id:`table`,label:`Строки таблицы`,description:`Когда грузится таблица: строки держат ширины колонок, и таблица не прыгает после загрузки.`,children:(0,C.jsx)(d,{layout:`block`,code:`<Table aria-label="Загрузка задач">
  <TableBody>
    {[1, 2, 3].map((row) => (
      <TableRow key={row}>
        <TableCell><Skeleton className="h-4 w-16" /></TableCell>
        <TableCell><Skeleton className="h-4 w-48" /></TableCell>
        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`,children:(0,C.jsx)(g,{})})}),(0,C.jsx)(f,{id:`compositions`,label:`Готовые заглушки`,description:`SkeletonText, SkeletonAvatar, SkeletonCard и SkeletonTable собирают типовые формы без ручного подбора размеров.`,children:(0,C.jsx)(d,{layout:`stack`,code:`<SkeletonAvatar size="md" />
<SkeletonText lines={3} />
<SkeletonCard lines={2} />
<SkeletonTable rows={3} columns={3} />`,children:(0,C.jsxs)(h,{gap:`md`,children:[(0,C.jsx)(s,{size:`md`}),(0,C.jsx)(o,{lines:3}),(0,C.jsx)(c,{lines:2}),(0,C.jsx)(i,{rows:3,columns:3})]})})}),(0,C.jsx)(f,{id:`shimmer`,label:`Световая полоса Shimmer`,description:`Shimmer показывает световую полосу поверх заглушки и сменяет её содержимым после загрузки. При уменьшенном движении полоса статична.`,children:(0,C.jsx)(d,{layout:`stack`,code:`<Shimmer loading>
  <Card><CardContent>Данные загружены</CardContent></Card>
</Shimmer>`,children:(0,C.jsxs)(h,{gap:`sm`,children:[(0,C.jsx)(r,{size:`xs`,tone:`neutral`,variant:`outline`,onClick:()=>t(e=>!e),children:e?`Показать загруженный контент`:`Вернуть загрузку`}),(0,C.jsx)(a,{loading:e,children:(0,C.jsx)(u,{children:(0,C.jsx)(l,{children:`Сводка инцидентов загружена`})})})]})})})]})}export{w as default};