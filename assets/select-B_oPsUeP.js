import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Jt as r}from"./chunk-PLRC2EL5-XIkJLSHd.js";import{FC as i,NC as a}from"./chunk-UP4CH7QZ-BacsBNYL.js";import{S as o}from"./chunk-UEMIR3JD-bSlWk0vp.js";import{$ as s,An as c,Cr as l,Er as u,Gr as d,Pa as f,Ra as p,Ri as m,Vi as h,Yr as g,da as _,fr as v,ft as y,oi as b,ot as x,tt as S}from"./index-DKOE653Z.js";var C=e(t(),1),w=n(),T=[{value:`sev1`,label:`SEV-1 Критичный`},{value:`sev2`,label:`SEV-2 Высокий`},{value:`sev3`,label:`SEV-3 Средний`},{value:`sev4`,label:`SEV-4 Низкий`,disabled:!0}],E=[{label:`Эксплуатация`,options:[{value:`on-call`,label:`Дежурный инженер`},{value:`incident`,label:`Руководитель инцидента`}]},{label:`Продукт`,options:[{value:`support`,label:`Руководитель поддержки`},{value:`pm`,label:`Менеджер продукта`,disabled:!0}]}],D=[{value:`anna`,label:`Анна Королёва`,initials:`АК`,searchText:`Анна Королёва anna`},{value:`boris`,label:`Борис Лебедев`,initials:`БЛ`,searchText:`Борис Лебедев boris`},{value:`vera`,label:`Вера Миронова`,initials:`ВМ`,searchText:`Вера Миронова vera`},{value:`agent`,label:`Агент ревью`,initials:`АР`,searchText:`Агент ревью review-agent`}].map(({initials:e,...t})=>({...t,icon:(0,w.jsx)(a,{size:`sm`,children:(0,w.jsx)(i,{children:e})})})),O=[`ошибка`,`интерфейс`,`релиз`,`документы`,`дизайн`].map(e=>({value:e,label:e})),k=[{value:`draft`,label:`Черновик`,description:`Виден только автору`},{value:`review`,label:`На проверке`,description:`Ждёт решения проверяющего`},{value:`published`,label:`Опубликован`,description:`Виден всей команде`}],A=[`P0`,`P1`,`P2`,`P3`].map(e=>({value:e,label:e}));function j(){let[e,t]=(0,C.useState)(`sev2`),[n,i]=(0,C.useState)([`anna`,`agent`]),[a,j]=(0,C.useState)([`релиз`]),[M,N]=(0,C.useState)([`релиз`,`документы`]);return(0,w.jsxs)(g,{kind:`component`,route:`/components/select`,description:`Выбор значения из списка: одного или нескольких, с поиском и группами. Бери его от шести вариантов, для двух–пяти подходят RadioGroup и ToggleGroup.`,usage:(0,w.jsx)(p,{use:[`Одно значение из шести и больше вариантов.`,`Несколько значений из списка: mode="multiple".`,`Длинный список с поиском: searchable.`],avoid:[{text:`Два–пять вариантов, которые стоит видеть сразу.`,instead:{href:`/components/radio-group`,label:`RadioGroup`}},{text:`Переключение вида или режима.`,instead:{href:`/components/toggle-group`,label:`ToggleGroup`}},{text:`Список действий, а не значений.`,instead:{href:`/components/dropdown-menu`,label:`DropdownMenu`}}]}),example:(0,w.jsx)(c,{layout:`stack`,code:`import { useState } from "react"

const severity = [
  { value: "sev1", label: "SEV-1 Критичный" },
  { value: "sev2", label: "SEV-2 Высокий" },
  { value: "sev3", label: "SEV-3 Средний" },
  { value: "sev4", label: "SEV-4 Низкий", disabled: true },
]

function SeverityField() {
  const [level, setLevel] = useState("sev2")
  return (
    <FieldRecipe label="Серьёзность" htmlFor="severity">
      <Select id="severity" value={level} onValueChange={setLevel} placeholder="Серьёзность" options={severity} />
    </FieldRecipe>
  )
}`,children:(0,w.jsx)(o,{label:`Серьёзность`,htmlFor:`select-severity`,children:(0,w.jsx)(r,{id:`select-severity`,"data-select-example":`controlled`,value:e,onValueChange:t,placeholder:`Серьёзность`,options:T})})}),imports:(0,w.jsx)(v,{code:`import { Avatar, AvatarFallback, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, useTypeahead, createTypeaheadMatcher } from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes/field"`}),api:(0,w.jsx)(s,{items:[{name:`Select`,props:[{name:`options`,type:`ReadonlyArray<SelectOption | SelectOptionGroup>`,description:`Варианты и группы: value, label, disabled, description, tone, icon, searchText.`},{name:`value`,type:`string | null | string[]`,description:`Управляемое значение, вместе с onValueChange.`},{name:`defaultValue`,type:`string | string[]`,description:`Начальное значение без управления.`},{name:`onValueChange`,type:`(value: string) => void`,description:`Выбор варианта. В режиме multiple получает полный список значений.`},{name:`mode`,type:`"single" | "multiple"`,defaultValue:`"single"`,description:`multiple — значения чипами Tag, список остаётся открытым.`},{name:`searchable`,type:`boolean`,defaultValue:`false`,description:`Поиск по подписи или searchText.`},{name:`createLabel`,type:`(value: string) => string`,description:`В режиме multiple включает поиск и задаёт подпись пункта добавления нового значения.`},{name:`searchPlaceholder`,type:`string`,description:`Подсказка пустого поиска при открытом списке. В inline-варианте стоит над вариантами.`},{name:`variant`,type:`"outline" | "inline"`,defaultValue:`"outline"`,description:`inline — значение в строке свойства, без рамки.`},{name:`size`,type:`"sm" | "default" | "md"`,defaultValue:`"default"`,description:`Высота 20, 24 или 28 px.`},{name:`signal`,type:`"neutral" | "ok" | "warn" | "err" | "info"`,description:`Сигнальная рамка.`},{name:`invalid`,type:`boolean`,description:`Ошибка поля, приоритетнее aria-invalid триггера.`},{name:`placeholder`,type:`ReactNode`,description:`Текст до выбора.`},{name:`selectedLabel`,type:`ReactNode`,description:`Содержимое выбранного значения в одиночном режиме.`},{name:`removeLabel`,type:`(label: string) => string`,defaultValue:`«Убрать <подпись>»`,description:`Только multiple: имя кнопки снятия чипа.`},{name:`loading`,type:`boolean`,description:`Индикатор загрузки вариантов.`},{name:`emptyContent`,type:`ReactNode`,description:`Текст пустого списка.`},{name:`placement`,type:`"bottomLeft" | "bottomRight"`,description:`Сторона раскрытия списка.`},{name:`open`,type:`boolean`,description:`Управляемое раскрытие, вместе с onOpenChange.`},{name:`ariaLabel`,type:`string`,description:`Имя поля без видимой подписи.`},{name:`ariaLabelledBy`,type:`string`,description:`id видимой подписи.`},{name:`ariaDescribedBy`,type:`string`,description:`id подсказки и ошибки.`},{name:`ariaRequired`,type:`boolean`,description:`Обязательное поле.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает поле.`}]}]}),related:(0,w.jsx)(b,{links:[{href:`/components/radio-group`,label:`RadioGroup`,description:`Два–пять вариантов столбцом.`},{href:`/components/toggle-group`,label:`ToggleGroup`,description:`Короткий выбор в одну строку.`},{href:`/components/tag`,label:`Tag`,description:`Чипы выбранных значений.`},{href:`/patterns/status-select`,label:`StatusSelectPattern`,description:`Смена статуса с асинхронной семантикой.`}]}),children:[(0,w.jsx)(m,{id:`states`,label:`Состояния`,description:`Когда значение уже выбрано, поле недоступно или выбор обязателен.`,children:(0,w.jsxs)(c,{fragment:!0,layout:`stack`,code:`<Select defaultValue="sev2" options={severity} ariaLabel="Серьёзность" />
<Select disabled placeholder="Задаёт дежурный" options={severity} ariaLabel="Серьёзность, задаёт дежурный" />
<Select invalid signal="err" placeholder="Выбери серьёзность" options={severity} ariaLabel="Серьёзность, обязательное поле" />`,children:[(0,w.jsx)(r,{"data-select-example":`default-value`,defaultValue:`sev2`,options:T,ariaLabel:`Серьёзность`}),(0,w.jsx)(r,{"data-select-example":`disabled-root`,disabled:!0,placeholder:`Задаёт дежурный`,options:T,ariaLabel:`Серьёзность, задаёт дежурный`}),(0,w.jsx)(r,{invalid:!0,signal:`err`,placeholder:`Выбери серьёзность`,options:T,ariaLabel:`Серьёзность, обязательное поле`})]})}),(0,w.jsx)(m,{id:`sizes`,label:`Размеры`,description:`Размер берут по месту: 20 px в строке таблицы, 24 px в форме, 28 px в шапке страницы рядом с крупными кнопками.`,children:(0,w.jsxs)(c,{fragment:!0,layout:`stack`,code:`<Select size="sm" defaultValue="P1" options={priorities} ariaLabel="Приоритет в строке таблицы" />
<Select defaultValue="sev2" options={severity} ariaLabel="Серьёзность в форме" />
<Select size="md" defaultValue="on-call" options={owners} ariaLabel="Ответственный в шапке страницы" />`,children:[(0,w.jsx)(r,{size:`sm`,defaultValue:`P1`,options:A,ariaLabel:`Приоритет в строке таблицы`}),(0,w.jsx)(r,{defaultValue:`sev2`,options:T,ariaLabel:`Серьёзность в форме`}),(0,w.jsx)(r,{size:`md`,defaultValue:`on-call`,options:E,ariaLabel:`Ответственный в шапке страницы`})]})}),(0,w.jsxs)(m,{id:`groups`,label:`Группы и пояснения`,description:`Когда вариантов много или их смысл неочевиден: группы делят список, description поясняет вариант.`,children:[(0,w.jsx)(c,{title:`Группы`,layout:`stack`,code:`<Select placeholder="Ответственный" ariaLabel="Ответственный" options={[
  { label: "Эксплуатация", options: [{ value: "on-call", label: "Дежурный инженер" }] },
  { label: "Продукт", options: [{ value: "pm", label: "Менеджер продукта", disabled: true }] },
]} />`,children:(0,w.jsx)(r,{placeholder:`Ответственный`,ariaLabel:`Ответственный`,options:E})}),(0,w.jsx)(c,{title:`Пояснение варианта`,layout:`stack`,code:`<Select placeholder="Статус документа" ariaLabel="Статус документа" options={[
  { value: "draft", label: "Черновик", description: "Виден только автору" },
]} />`,children:(0,w.jsx)(r,{placeholder:`Статус документа`,ariaLabel:`Статус документа`,options:k})})]}),(0,w.jsx)(m,{id:`multiple`,label:`Множественный выбор`,description:`Когда у задачи несколько проверяющих или меток. Значение — массив, Backspace в пустом поиске снимает последний чип.`,children:(0,w.jsxs)(c,{layout:`stack`,code:`import { useState } from "react"

const reviewers = [
  { value: "anna", label: "Анна Королёва", icon: <Avatar size="sm"><AvatarFallback>АК</AvatarFallback></Avatar> },
  { value: "agent", label: "Агент ревью", searchText: "Агент ревью review-agent" },
]
const labels = ["ошибка", "интерфейс", "релиз"].map((label) => ({ value: label, label }))

function ReviewFields() {
  const [team, setTeam] = useState(["anna", "agent"])
  return (
    <>
      <Select mode="multiple" searchable value={team} onValueChange={setTeam}
        placeholder="Выбери проверяющих" ariaLabel="Проверяющие" options={reviewers} />
      <Select mode="multiple" size="sm" searchable defaultValue={["ошибка", "интерфейс"]}
        placeholder="Без меток" ariaLabel="Метки" options={labels} />
    </>
  )
}`,children:[(0,w.jsx)(r,{mode:`multiple`,searchable:!0,value:n,onValueChange:i,placeholder:`Выбери проверяющих`,ariaLabel:`Проверяющие`,options:D}),(0,w.jsx)(r,{mode:`multiple`,size:`sm`,searchable:!0,defaultValue:[`ошибка`,`интерфейс`],placeholder:`Без меток`,ariaLabel:`Метки`,options:O})]})}),(0,w.jsx)(m,{id:`create-values`,label:`Создание значений`,description:`С createLabel новый запрос появляется последним пунктом списка. Выбери этот пункт, чтобы добавить значение без пробелов по краям. Точное совпадение с подписью, значением опции или выбранным значением проверяется без учёта регистра.`,children:(0,w.jsx)(c,{layout:`stack`,code:`import { useState } from "react"
import { Select } from "@chucky23/design-system/react"

function EditableLabels() {
  const [value, setValue] = useState(["релиз"])
  const [available, setAvailable] = useState(["релиз", "документы"])

  return (
    <Select
      mode="multiple"
      variant="inline"
      size="sm"
      ariaLabel="Метки задачи"
      placeholder="Без меток"
      searchPlaceholder="Найди или добавь метку"
      createLabel={(name) => \`Добавить «\${name}»\`}
      options={available.map((name) => ({ value: name, label: name }))}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        setAvailable((current) => [...new Set([...current, ...next])])
      }}
    />
  )
}`,children:(0,w.jsx)(r,{mode:`multiple`,variant:`inline`,size:`sm`,ariaLabel:`Метки задачи`,placeholder:`Без меток`,searchPlaceholder:`Найди или добавь метку`,createLabel:e=>`Добавить «${e}»`,options:M.map(e=>({value:e,label:e})),value:a,onValueChange:e=>{j(e),N(t=>[...new Set([...t,...e])])}})})}),(0,w.jsx)(m,{id:`inline`,label:`В строке свойства`,description:`Когда значение стоит среди свойств задачи и его правят на месте: рамки нет, наведение показывает стрелку. В mode="multiple" кнопки снятия чипов скрыты в покое и появляются при наведении или фокусе.`,children:(0,w.jsxs)(c,{fragment:!0,layout:`stack`,code:`<Select variant="inline" defaultValue="sev2" options={severity} ariaLabel="Серьёзность" />
<Select variant="inline" mode="multiple" defaultValue={["релиз", "документы"]} options={labels} ariaLabel="Метки" />`,children:[(0,w.jsx)(r,{variant:`inline`,defaultValue:`sev2`,options:T,ariaLabel:`Серьёзность`}),(0,w.jsx)(r,{variant:`inline`,mode:`multiple`,defaultValue:[`релиз`,`документы`],options:O,ariaLabel:`Метки`})]})}),(0,w.jsx)(m,{id:`typeahead`,label:`Навигация по префиксу: TypeAhead`,description:`Ввод букв перемещает курсор к ближайшему доступному пункту списка, пропускает отключённые строки, сбрасывает буфер по таймауту и безопасно работает на пустом списке.`,children:(0,w.jsx)(c,{layout:`block`,code:`import { useState } from "react"
import { FocusRing, useTypeahead } from "@chucky23/design-system/react"

const items = [
  { id: "watermelon", label: "Арбуз" },
  { id: "banana", label: "Банан" },
  { id: "cowberry", label: "Брусника", disabled: true },
  { id: "elderberry", label: "Бузина" },
]

function FruitList() {
  const [active, setActive] = useState(0)
  const { onKeyDown } = useTypeahead(items, {
    activeIndex: active,
    onMatch: (index) => setActive(index),
  })
  return <FocusRing role="listbox" tabIndex={0} onKeyDown={onKeyDown} />
}`,gpuiCode:`use std::time::Instant;
use anikin_lab_gpui::prelude::{DsTypeahead, DsTypeaheadItem};

let items = vec![
    DsTypeaheadItem::new("watermelon", "Арбуз"),
    DsTypeaheadItem::new("banana", "Банан"),
    DsTypeaheadItem::new("cowberry", "Брусника").disabled(true),
    DsTypeaheadItem::new("elderberry", "Бузина"),
];
let mut ta = DsTypeahead::new();
let _next = ta.push_key("б", Instant::now(), &items, Some(0));`,children:(0,w.jsx)(f,{})})}),(0,w.jsx)(m,{id:`scenarios`,label:`Сценарии данных`,description:`Переключай сценарии, чтобы проверить длинные названия, пустой список, загрузку и ошибку.`,children:(0,w.jsx)(c,{layout:`block`,children:(0,w.jsx)(h,{})})}),(0,w.jsx)(m,{id:`parts`,label:`Составные части`,description:`Пригодится, если правишь старый код: составной API остался для него. В новом коде используй options.`,children:(0,w.jsx)(_,{label:`Составные части Select`,columns:[{label:`Часть`,kind:`name`},{label:`Назначение`,kind:`muted`}],rows:[[`SelectTrigger`,`Поле выбора, передаёт aria-describedby, aria-required, aria-invalid.`],[`SelectValue`,`Выбранное значение или placeholder в триггере.`],[`SelectContent`,`Раскрытый список.`],[`SelectGroup`,`Группа пунктов.`],[`SelectLabel`,`Заголовок группы.`],[`SelectItem`,`Пункт списка со значением value.`],[`SelectSeparator`,`Разделитель между пунктами.`],[`SelectScrollUpButton`,`Кнопка прокрутки списка вверх.`],[`SelectScrollDownButton`,`Кнопка прокрутки списка вниз.`]]})}),(0,w.jsx)(m,{id:`native-select`,label:`Нативный выбор (NativeSelect)`,description:`Браузерный HTML select с оформлением Anikin Lab для случаев, когда требуется системное меню ОС в веб-среде. В GPUI-ce системное popup-меню недоступно (blocked), используется DsCombobox.`,children:(0,w.jsx)(c,{layout:`block`,code:`import { NativeSelect } from "@chucky23/design-system/react"

<NativeSelect
  aria-label="Среда"
  options={[
    { value: "A", label: "Среда A" },
    { value: "B", label: "Среда B" },
  ]}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::DS_NATIVE_SELECT_LIMIT;

// GPUI-ce: системное меню заблокировано (blocked), используйте DsCombobox.
assert_eq!(DS_NATIVE_SELECT_LIMIT.replacement, "DsCombobox");`,children:(0,w.jsx)(d,{})})}),(0,w.jsx)(m,{id:`listbox`,label:`Встроенный список (ListBox)`,description:`Список выбора без выпадающего окна и поиска: одиночный и множественный режимы, стрелки, Home/End, Space/Enter и видимое выделение --selected.`,children:(0,w.jsx)(c,{layout:`block`,code:`import { ListBox } from "@chucky23/design-system/react"

<ListBox
  aria-label="Вариант"
  defaultValue={["one"]}
  options={[
    { value: "one", label: "Первый" },
    { value: "three", label: "Третий" },
  ]}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsListBox, DsListBoxMode, DsListBoxOption};

let list = DsListBox::new("priority")
  .mode(DsListBoxMode::Single)
  .option(DsListBoxOption::new("one", "Первый"))
  .option(DsListBoxOption::new("three", "Третий"))
  .selected("one");`,children:(0,w.jsx)(l,{})})}),(0,w.jsx)(m,{id:`autocomplete`,label:`Автодополнение со свободным вводом (Autocomplete)`,description:`Допускает как выбор варианта из отфильтрованного каталога, так и фиксацию произвольного текста вне списка по Enter. Escape закрывает список, сохраняя фокус в поле.`,children:(0,w.jsx)(c,{layout:`block`,code:`import { Autocomplete } from "@chucky23/design-system/react"

<Autocomplete
  aria-label="Тег"
  options={[
    { value: "A", label: "A" },
    { value: "B", label: "B" },
  ]}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsCombobox, DsComboboxOption};

let auto = DsCombobox::free("tag")
  .option(DsComboboxOption::new("A", "A"))
  .option(DsComboboxOption::new("B", "B"));`,children:(0,w.jsx)(x,{className:`min-h-56 pb-32`,children:(0,w.jsx)(S,{})})})}),(0,w.jsx)(m,{id:`cascader`,label:`Каскадный выбор, перенос и дерево (CascadeSelect, Cascader, TransferList, TreeSelect)`,description:`Иерархические и двухсписочные контролы выбора: зависимые колонки CascadeSelect и Cascader со стрелками Left/Right и фиксацией листа по Enter, строгое разбиение множества в TransferList и выпадающее дерево TreeSelect с возвратом фокуса.`,children:(0,w.jsx)(c,{layout:`block`,code:`import { CascadeSelect, Cascader, TransferList, TreeSelect } from "@chucky23/design-system/react"

function ExtendedSelectors() {
  return (
    <>
      <CascadeSelect
        nodes={[{ value: "europe", label: "Европа", children: [{ value: "france", label: "Франция" }] }]}
      />
      <Cascader
        nodes={[{ value: "europe", label: "Европа", children: [{ value: "france", label: "Франция" }] }]}
      />
      <TransferList
        items={[
          { value: "A", label: "Элемент A" },
          { value: "B", label: "Элемент B" },
          { value: "C", label: "Элемент C" },
        ]}
      />
      <TreeSelect
        nodes={[{ value: "eng", label: "Инженерия", children: [{ value: "ui", label: "Интерфейсы" }] }]}
      />
    </>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{
  DsCascadeNode, DsCascadeSelect, DsTransferItem, DsTransferList, DsTreeSelect, DsTreeSelectNode,
};

let cascade = DsCascadeSelect::new("region")
  .nodes([DsCascadeNode::new("europe", "Европа").children([DsCascadeNode::new("france", "Франция")])]);
let transfer = DsTransferList::new("roles").items([DsTransferItem::new("A", "Элемент A")]);
let tree = DsTreeSelect::new("dept")
  .nodes([DsTreeSelectNode::new("eng", "Инженерия").children([DsTreeSelectNode::new("ui", "Интерфейсы")])]);`,children:(0,w.jsx)(x,{className:`min-h-72 pb-44`,children:(0,w.jsx)(y,{})})})}),(0,w.jsx)(m,{id:`locale-selects`,label:`Справочники локалей (LanguageSelect, CountrySelect, CurrencySelect)`,description:`Поисковые селекторы по стандартам ISO 639-1 (языки с поиском по самоназванию и коду), ISO 3166-1 alpha-2 (страны с неизменным кодом при смене языка подписей) и активным валютам ISO 4217 без драгоценных металлов и выведенных кодов.`,children:(0,w.jsx)(c,{layout:`block`,code:`import { CountrySelect, CurrencySelect, LanguageSelect } from "@chucky23/design-system/react"

function LocaleFields() {
  return (
    <>
      <LanguageSelect defaultValue="de" />
      <CountrySelect defaultValue="JP" labelLanguage="ru" />
      <CurrencySelect defaultValue="USD" />
    </>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{DsCountrySelect, DsCurrencySelect, DsLanguageSelect};

let lang = DsLanguageSelect::new("lang").value("de");
let country = DsCountrySelect::new("country").value("JP");
let currency = DsCurrencySelect::new("currency").value("USD");`,children:(0,w.jsx)(u,{})})})]})}export{j as default};