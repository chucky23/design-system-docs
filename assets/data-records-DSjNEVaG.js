import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Gn as r}from"./chunk-PZGEDZXQ-CRNDQzG1.js";import{Um as i,Wm as a,Wv as o,aa as s,eu as c,yl as l}from"./chunk-PFQMYMZI-DLteYh4V.js";import{Dn as u,Gr as d,Pa as f,Pi as p,Q as m,cr as h,ea as g,ma as _,ni as v}from"./index-DgBZnAAY.js";var y=e(t(),1),b=n(),x=`<DescriptionList
  layout="columns"
  columns={2}
  items={[
    { term: "Пакет", value: "@chucky23/design-system" },
    { term: "Версия", value: "12.3.0" },
    { term: "Платформа", value: "Tauri v2 · GPUI" },
    { term: "Лицензия", value: "MIT" },
  ]}
/>`,S=`<KeyValueList
  items={[
    { term: "Статус", value: "Активен" },
    { term: "Владелец", value: "Анна Ковалёва" },
  ]}
/>
<InfoRow term="Сборка" value="1482" />`,C=`<PropertyGrid>
  <PropertyGroup
    title="Геометрия"
    rows={[
      { id: "width", name: "Ширина", editor: <Input value="320" aria-label="Ширина" /> },
      { id: "snap", name: "Привязка к сетке", editor: <Switch checked /> },
    ]}
  />
</PropertyGrid>`,w=`use anikin_lab_gpui::prelude::{
    DsDescriptionItem, DsDescriptionList, DsInfoRow, DsKeyValueList,
    DsPropertyGrid, DsPropertyGroup, DsPropertyRow,
};

let dl = DsDescriptionList::new("dl", vec![DsDescriptionItem::new("Версия", "12.3.0").mono(true)]);
let pg = DsPropertyGrid::new("pg").group(DsPropertyGroup::new(
    "geom",
    "Геометрия",
    vec![DsPropertyRow::new("w", "Ширина", "320 px").mono(true)],
));`;function T(){let[e,t]=(0,y.useState)(`320`),[n,T]=(0,y.useState)(!0);return(0,b.jsxs)(d,{kind:`component`,route:`/components/data-records`,description:`Структурированные пары «подпись — значение» и таблицы свойств: InfoRow, DescriptionList (horizontal, stacked, columns), KeyValueList и инспектор PropertyGrid / PropertyGroup со сворачиваемыми группами.`,usage:(0,b.jsx)(f,{use:[`InfoRow — одиночная семантическая пара dt/dd в горизонтальной или вертикальной раскладке.`,`DescriptionList — список характеристик с переключением раскладки horizontal, stacked и многоколоночной сетки columns.`,`KeyValueList — компактный плотный список метаданных для боковых инспекторов и карточек.`,`PropertyGrid и PropertyGroup — инспектор редактируемых свойств с группировкой и сворачиванием секций.`],avoid:[{text:`Многострочный реестр однородных записей с сортировкой и колонками`,instead:{label:`Table`,href:`/components/table`}},{text:`Полноценная форма создания сущности с валидацией и отправкой`,instead:{label:`Form`,href:`/components/form-structure`}}]}),example:(0,b.jsx)(u,{code:x,layout:`block`,children:(0,b.jsx)(s,{layout:`columns`,columns:2,items:[{term:`Пакет`,value:`@chucky23/design-system`},{term:`Версия`,value:`12.3.0`},{term:`Платформа`,value:`Tauri v2 · GPUI`},{term:`Лицензия`,value:`MIT`}]})}),imports:(0,b.jsx)(h,{from:`@chucky23/design-system/react`,names:[`InfoRow`,`DescriptionList`,`KeyValueList`,`PropertyGroup`,`PropertyGrid`,`Input`,`Switch`]}),api:(0,b.jsx)(m,{items:[{name:`InfoRow`,props:[{name:`term`,type:`React.ReactNode`,required:!0,description:`Подпись параметра.`},{name:`value`,type:`React.ReactNode`,required:!0,description:`Значение параметра.`},{name:`layout`,type:`"horizontal" | "stacked"`,defaultValue:`"horizontal"`,description:`Горизонтальная или вертикальная раскладка строки.`}]},{name:`DescriptionList`,props:[{name:`items`,type:`readonly DescriptionItem[]`,description:`Список пар «подпись — значение» (альтернативно можно передать дочерние InfoRow).`},{name:`layout`,type:`"horizontal" | "stacked" | "columns"`,defaultValue:`"horizontal"`,description:`Режим раскладки элементов списка.`},{name:`columns`,type:`1 | 2 | 3`,defaultValue:`2`,description:`Количество колонок в режиме columns.`}]},{name:`KeyValueList`,props:[{name:`items`,type:`readonly DescriptionItem[]`,description:`Компактные пары «ключ — значение» (альтернативно дочерние InfoRow).`}]},{name:`PropertyGroup`,props:[{name:`title`,type:`string`,required:!0,description:`Заголовок группы свойств.`},{name:`rows`,type:`readonly PropertyGridRow[]`,description:`Строки свойств с интерактивными редакторами.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`true`,description:`Исходное состояние раскрытия группы.`}]},{name:`PropertyGrid`,props:[{name:`children`,type:`React.ReactNode`,required:!0,description:`Секции PropertyGroup внутри общей рамки инспектора.`}]}]}),related:(0,b.jsx)(v,{links:[{href:`/components/table`,label:`Table`,description:`Табличный реестр записей.`},{href:`/components/data-metrics`,label:`Statistic / KpiCard`,description:`Показатели и карточки KPI.`},{href:`/components/detail-panel`,label:`DetailPanel`,description:`Боковая панель деталей и инспектора.`}]}),children:[(0,b.jsx)(p,{id:`description-list`,label:`Список характеристик (DescriptionList) и строка (InfoRow)`,description:`Семантическая разметка dl/dt/dd с поддержкой горизонтального, стекового и многоколоночного расположения.`,children:(0,b.jsx)(u,{code:S,layout:`block`,children:(0,b.jsxs)(g,{gap:`sm`,children:[(0,b.jsx)(c,{items:[{term:`Статус`,value:`Активен`},{term:`Владелец`,value:`Анна Ковалёва`},{term:`Ветка`,value:`main`}]}),(0,b.jsx)(l,{term:`Последняя сборка`,value:`1482`,layout:`stacked`})]})})}),(0,b.jsx)(p,{id:`property-grid`,label:`Таблица свойств (PropertyGrid и PropertyGroup)`,description:`Сворачиваемые группы с привязкой к управляемым редакторам (Input, Switch, Select).`,children:(0,b.jsx)(u,{code:C,layout:`block`,children:(0,b.jsxs)(g,{gap:`sm`,children:[(0,b.jsxs)(i,{children:[(0,b.jsx)(a,{title:`Геометрия`,rows:[{id:`width`,name:`Ширина (px)`,editor:(0,b.jsx)(r,{value:e,onChange:e=>t(e.target.value),"aria-label":`Ширина`})},{id:`snap`,name:`Привязка к сетке`,editor:(0,b.jsx)(o,{checked:n,onCheckedChange:T,"aria-label":`Привязка к сетке`})}]}),(0,b.jsx)(a,{title:`Метаданные`,defaultOpen:!1,rows:[{id:`id`,name:`Идентификатор`,editor:(0,b.jsx)(_,{children:`node-7`})}]})]}),(0,b.jsxs)(_,{tone:`muted`,"data-testid":`property-grid-status`,children:[`Ширина: `,e,` px · Сетка: `,n?`вкл`:`выкл`]})]})})}),(0,b.jsx)(p,{id:`gpui`,label:`Использование в GPUI`,description:`В нативном крейте доступны DsInfoRow, DsDescriptionList, DsKeyValueList, DsPropertyGroup и DsPropertyGrid.`,children:(0,b.jsx)(u,{code:w,codeLanguage:`rust`,layout:`block`,defaultCodeOpen:!0,children:(0,b.jsx)(_,{tone:`muted`,children:`Все строки используют единые токены рамок без теней и моноширинный вывод для технических значений.`})})})]})}export{T as default};