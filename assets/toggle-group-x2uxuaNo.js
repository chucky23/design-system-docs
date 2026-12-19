import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Oo as r,aa as i,ns as a,oa as o,za as s}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Yh as c}from"./chunk-C3GUITPO-D03fdxoB.js";import{Dt as l,Fn as u,Ki as d,Ln as f,et as p,mi as m,ni as h,qa as g,vr as _}from"./index-C9Nott8Z.js";var v=e(t(),1),y=n();function b(){let[e,t]=(0,v.useState)(`list`);return(0,y.jsxs)(h,{kind:`component`,route:`/components/toggle-group`,description:`Ряд сегментов: один режим из двух–пяти или несколько независимых признаков. Бери его для вида списка или масштаба графика.`,usage:(0,y.jsx)(g,{use:[`Один режим из двух–пяти: вид списка, масштаб графика.`,`Несколько независимых признаков форматирования в панели инструментов.`],avoid:[{text:`Переключение панелей с разным содержимым.`,instead:{href:`/components/tabs`,label:`Tabs`}},{text:`Значение поля формы.`,instead:{href:`/components/radio-group`,label:`RadioGroup`}},{text:`Один режим, который включается и выключается.`,instead:{href:`/components/toggle`,label:`Toggle`}}]}),example:(0,y.jsx)(u,{code:`import { useState } from "react"

function ViewSwitch() {
  const [view, setView] = useState("list")
  return (
    <ToggleGroup variant="outline" aria-label="Вид" value={[view]}
      onValueChange={(next) => next[0] && setView(next[0])}>
      <ToggleGroupItem value="list">Список</ToggleGroupItem>
      <ToggleGroupItem value="board">Доска</ToggleGroupItem>
      <ToggleGroupItem value="timeline">Лента</ToggleGroupItem>
    </ToggleGroup>
  )
}`,children:(0,y.jsxs)(i,{variant:`outline`,"aria-label":`Вид`,value:[e],onValueChange:e=>e[0]&&t(e[0]),children:[(0,y.jsx)(o,{value:`list`,children:`Список`}),(0,y.jsx)(o,{value:`board`,children:`Доска`}),(0,y.jsx)(o,{value:`timeline`,children:`Лента`})]})}),imports:(0,y.jsx)(_,{code:`import {
  RatingDisplay,
  ToggleGroup,
  ToggleGroupItem,
} from "@chucky23/design-system/react"
import { BoardIcon, ListIcon, TableIcon } from "@chucky23/design-system/icons"`}),api:(0,y.jsx)(p,{items:[{name:`ToggleGroup`,props:[{name:`value`,type:`string[]`,description:`Управляемый список нажатых значений, вместе с onValueChange.`},{name:`defaultValue`,type:`string[]`,description:`Начальные значения без управления.`},{name:`onValueChange`,type:`(value: string[]) => void`,description:`Получает полный новый список. В одиночном режиме снятие даёт пустой список.`},{name:`multiple`,type:`boolean`,defaultValue:`false`,description:`Можно нажать несколько сегментов.`},{name:`variant`,type:`"default" | "outline"`,defaultValue:`"default"`,description:`outline — рамка группы.`},{name:`size`,type:`"xs" | "sm" | "md" | "default" | "lg"`,defaultValue:`"default"`,description:`xs 20 px, sm и default 24 px, md и lg 28 px — явная высота совпадает с Button и Input.`},{name:`equalWidth`,type:`boolean`,defaultValue:`false`,description:`Делит ширину горизонтальной группы между сегментами поровну.`},{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Сегменты в строку или в столбец.`},{name:`spacing`,type:`number`,defaultValue:`0`,description:`Зазор между сегментами в шагах шкалы. 0 склеивает сегменты.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает все сегменты.`}]},{name:`ToggleGroupItem`,props:[{name:`value`,type:`string`,required:!0,description:`Значение сегмента.`},{name:`count`,type:`ReactNode`,description:`Необязательный числовой счётчик или значение параметра (SF Pro с табличными цифрами).`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает один сегмент.`}]}]}),related:(0,y.jsx)(m,{links:[{href:`/components/toggle`,label:`Toggle`,description:`Одна кнопка с нажатым состоянием.`},{href:`/components/radio-group`,label:`RadioGroup`,description:`Один вариант столбцом с подписями.`},{href:`/components/select`,label:`Select`,description:`Длинный список вариантов.`},{href:`/components/tabs`,label:`Tabs`,description:`Переключение содержимого панели.`}]}),children:[(0,y.jsx)(d,{id:`multiple`,label:`Несколько значений`,description:`Когда признаки независимы и включаются вместе, например быстрые фильтры списка задач.`,children:(0,y.jsx)(u,{code:`<ToggleGroup multiple variant="outline" aria-label="Фильтры" defaultValue={["open"]}>
  <ToggleGroupItem value="open">Открытые</ToggleGroupItem>
  <ToggleGroupItem value="mine">Мои</ToggleGroupItem>
  <ToggleGroupItem value="urgent">Срочные</ToggleGroupItem>
</ToggleGroup>`,children:(0,y.jsxs)(i,{multiple:!0,variant:`outline`,"aria-label":`Фильтры`,defaultValue:[`open`],children:[(0,y.jsx)(o,{value:`open`,children:`Открытые`}),(0,y.jsx)(o,{value:`mine`,children:`Мои`}),(0,y.jsx)(o,{value:`urgent`,children:`Срочные`})]})})}),(0,y.jsx)(d,{id:`icons`,label:`Значки`,description:`Когда места мало и значки понятны без слов. Сегмент только со значком получает aria-label.`,children:(0,y.jsx)(u,{code:`<ToggleGroup variant="outline" aria-label="Вид" defaultValue={["list"]}>
  <ToggleGroupItem value="list" aria-label="Список"><ListIcon aria-hidden="true" /></ToggleGroupItem>
  <ToggleGroupItem value="board" aria-label="Доска"><BoardIcon aria-hidden="true" /></ToggleGroupItem>
</ToggleGroup>`,children:(0,y.jsxs)(i,{variant:`outline`,"aria-label":`Вид значками`,defaultValue:[`list`],children:[(0,y.jsx)(o,{value:`list`,"aria-label":`Список`,children:(0,y.jsx)(r,{"aria-hidden":`true`})}),(0,y.jsx)(o,{value:`board`,"aria-label":`Доска`,children:(0,y.jsx)(s,{"aria-hidden":`true`})})]})})}),(0,y.jsx)(d,{id:`icons-and-counters`,label:`Значки, подписи и счётчики`,description:`Внутри сегмента можно сочетать значок с подписью (как в ThemeSelector) и числовой счётчик через проп count (как в DensitySelector на SettingsControls или фильтрах со счётчиками).`,children:(0,y.jsxs)(u,{layout:`stack`,code:`<ToggleGroup variant="outline" aria-label="Представление со значками" defaultValue={["list"]}>
  <ToggleGroupItem value="list"><ListIcon aria-hidden="true" />Список</ToggleGroupItem>
  <ToggleGroupItem value="board"><BoardIcon aria-hidden="true" />Доска</ToggleGroupItem>
  <ToggleGroupItem value="table"><TableIcon aria-hidden="true" />Таблица</ToggleGroupItem>
</ToggleGroup>
<ToggleGroup variant="outline" aria-label="Плотность контролов" defaultValue={["default"]}>
  <ToggleGroupItem value="compact" count={20}>Плотная</ToggleGroupItem>
  <ToggleGroupItem value="default" count={24}>Обычная</ToggleGroupItem>
  <ToggleGroupItem value="comfortable" count={28}>Свободная</ToggleGroupItem>
</ToggleGroup>
<ToggleGroup variant="outline" aria-label="Фильтры со счётчиками" defaultValue={["list"]}>
  <ToggleGroupItem value="list" count={14}><ListIcon aria-hidden="true" />Список</ToggleGroupItem>
  <ToggleGroupItem value="board" count={6}><BoardIcon aria-hidden="true" />Доска</ToggleGroupItem>
  <ToggleGroupItem value="table" count={4}><TableIcon aria-hidden="true" />Таблица</ToggleGroupItem>
</ToggleGroup>`,children:[(0,y.jsxs)(i,{variant:`outline`,"aria-label":`Представление со значками`,defaultValue:[`list`],children:[(0,y.jsxs)(o,{value:`list`,children:[(0,y.jsx)(r,{"aria-hidden":`true`}),`Список`]}),(0,y.jsxs)(o,{value:`board`,children:[(0,y.jsx)(s,{"aria-hidden":`true`}),`Доска`]}),(0,y.jsxs)(o,{value:`table`,children:[(0,y.jsx)(a,{"aria-hidden":`true`}),`Таблица`]})]}),(0,y.jsxs)(i,{variant:`outline`,"aria-label":`Плотность контролов`,defaultValue:[`default`],children:[(0,y.jsx)(o,{value:`compact`,count:20,children:`Плотная`}),(0,y.jsx)(o,{value:`default`,count:24,children:`Обычная`}),(0,y.jsx)(o,{value:`comfortable`,count:28,children:`Свободная`})]}),(0,y.jsxs)(i,{variant:`outline`,"aria-label":`Фильтры со счётчиками`,defaultValue:[`list`],children:[(0,y.jsxs)(o,{value:`list`,count:14,children:[(0,y.jsx)(r,{"aria-hidden":`true`}),`Список`]}),(0,y.jsxs)(o,{value:`board`,count:6,children:[(0,y.jsx)(s,{"aria-hidden":`true`}),`Доска`]}),(0,y.jsxs)(o,{value:`table`,count:4,children:[(0,y.jsx)(a,{"aria-hidden":`true`}),`Таблица`]})]})]})}),(0,y.jsx)(d,{id:`variants`,label:`Вид и размер`,description:`Без рамки — над графиком, где рамок и так много. Малая (20 px) — в карточке, стандартная (24 px) — в панели, крупная (28 px) — в шапке страницы.`,children:(0,y.jsxs)(u,{layout:`stack`,code:`<ToggleGroup size="xs" aria-label="Масштаб графика" defaultValue={["day"]}>
  <ToggleGroupItem value="day">День</ToggleGroupItem>
  <ToggleGroupItem value="week">Неделя</ToggleGroupItem>
</ToggleGroup>
<ToggleGroup size="sm" variant="outline" aria-label="Период в карточке" defaultValue={["7d"]}>
  <ToggleGroupItem value="7d">7 дней</ToggleGroupItem>
  <ToggleGroupItem value="30d">30 дней</ToggleGroupItem>
</ToggleGroup>
<ToggleGroup size="md" variant="outline" aria-label="Вид страницы" defaultValue={["list"]}>
  <ToggleGroupItem value="list">Список</ToggleGroupItem>
  <ToggleGroupItem value="board">Доска</ToggleGroupItem>
</ToggleGroup>`,children:[(0,y.jsxs)(i,{size:`xs`,"aria-label":`Масштаб графика`,defaultValue:[`day`],children:[(0,y.jsx)(o,{value:`day`,children:`День`}),(0,y.jsx)(o,{value:`week`,children:`Неделя`})]}),(0,y.jsxs)(i,{size:`sm`,variant:`outline`,"aria-label":`Период в карточке`,defaultValue:[`7d`],children:[(0,y.jsx)(o,{value:`7d`,children:`7 дней`}),(0,y.jsx)(o,{value:`30d`,children:`30 дней`})]}),(0,y.jsxs)(i,{size:`md`,variant:`outline`,"aria-label":`Вид страницы`,defaultValue:[`list`],children:[(0,y.jsx)(o,{value:`list`,children:`Список`}),(0,y.jsx)(o,{value:`board`,children:`Доска`})]})]})}),(0,y.jsx)(d,{id:`disabled`,label:`Отключённая группа`,description:`Когда выбор сейчас недоступен, но текущее значение важно видеть.`,children:(0,y.jsx)(u,{code:`<ToggleGroup disabled variant="outline" aria-label="Период" defaultValue={["week"]}>
  <ToggleGroupItem value="day">День</ToggleGroupItem>
  <ToggleGroupItem value="week">Неделя</ToggleGroupItem>
</ToggleGroup>`,children:(0,y.jsxs)(i,{disabled:!0,variant:`outline`,"aria-label":`Период`,defaultValue:[`week`],children:[(0,y.jsx)(o,{value:`day`,children:`День`}),(0,y.jsx)(o,{value:`week`,children:`Неделя`})]})})}),(0,y.jsx)(d,{id:`chips`,label:`Чипы выбора, фильтры и оценка (ChoiceChips, FilterChips, Rating)`,description:`ChoiceChips задаёт одиночный выбор, FilterChips поддерживает множественные фильтры с галочкой и клавиатурной навигацией, а Rating даёт предпросмотр при наведении и очистку повторным нажатием.`,children:(0,y.jsx)(u,{layout:`block`,code:`import { ChoiceChips, FilterChips, Rating } from "@chucky23/design-system/react"

<>
  <ChoiceChips aria-label="Вариант" defaultValue="A" options={[{ value: "A", label: "A" }, { value: "B", label: "B" }]} />
  <FilterChips aria-label="Фильтры" defaultValue={["A"]} options={[{ value: "A", label: "A" }, { value: "B", label: "B" }]} />
  <Rating aria-label="Оценка" defaultValue={3} />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsChipOption, DsChoiceChips, DsFilterChips, DsRating};

let choice = DsChoiceChips::new("sort").option(DsChipOption::new("A", "A")).value("A");
let filters = DsFilterChips::new("filters").option(DsChipOption::new("A", "A"));
let rating = DsRating::new("score").max(5).value(3).allow_clear(true);`,children:(0,y.jsx)(l,{})})}),(0,y.jsx)(d,{id:`rating-display`,label:`Отображение рейтинга RatingDisplay`,description:`Статичное дробное отображение звёздного рейтинга только для чтения с доступным именем (без конфликта с интерактивным Rating).`,children:(0,y.jsxs)(u,{code:`<RatingDisplay value={4.3} max={5} count={128} />
<RatingDisplay value={3.5} size="lg" />
<RatingDisplay value={5} size="sm" showValue={false} />`,children:[(0,y.jsx)(f,{caption:`4.3 / 5`,children:(0,y.jsx)(c,{value:4.3,max:5,count:128})}),(0,y.jsx)(f,{caption:`Крупный 3.5`,children:(0,y.jsx)(c,{value:3.5,size:`lg`})}),(0,y.jsx)(f,{caption:`Компактный 5`,children:(0,y.jsx)(c,{value:5,size:`sm`,showValue:!1})})]})})]})}export{b as default};