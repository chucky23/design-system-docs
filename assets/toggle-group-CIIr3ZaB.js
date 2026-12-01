import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ii as r,Li as i,ga as a,ro as o}from"./chunk-PZGEDZXQ-q0OQ8wnO.js";import{Sh as s}from"./chunk-AOYWLETM-D1gMLydD.js";import{$ as c,An as l,Et as u,Fa as d,Fi as f,Kr as p,On as m,lr as h,ri as g}from"./index-Dfj1zuQd.js";var _=e(t(),1),v=n();function y(){let[e,t]=(0,_.useState)(`list`);return(0,v.jsxs)(p,{kind:`component`,route:`/components/toggle-group`,description:`Ряд сегментов: один режим из двух–пяти или несколько независимых признаков. Бери его для вида списка или масштаба графика.`,usage:(0,v.jsx)(d,{use:[`Один режим из двух–пяти: вид списка, масштаб графика.`,`Несколько независимых признаков форматирования в панели инструментов.`],avoid:[{text:`Переключение панелей с разным содержимым.`,instead:{href:`/components/tabs`,label:`Tabs`}},{text:`Значение поля формы.`,instead:{href:`/components/radio-group`,label:`RadioGroup`}},{text:`Один режим, который включается и выключается.`,instead:{href:`/components/toggle`,label:`Toggle`}}]}),example:(0,v.jsx)(m,{code:`import { useState } from "react"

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
}`,children:(0,v.jsxs)(r,{variant:`outline`,"aria-label":`Вид`,value:[e],onValueChange:e=>e[0]&&t(e[0]),children:[(0,v.jsx)(i,{value:`list`,children:`Список`}),(0,v.jsx)(i,{value:`board`,children:`Доска`}),(0,v.jsx)(i,{value:`timeline`,children:`Лента`})]})}),imports:(0,v.jsx)(h,{code:`import {
  RatingDisplay,
  ToggleGroup,
  ToggleGroupItem,
} from "@chucky23/design-system/react"
import { BoardIcon, ListIcon } from "@chucky23/design-system/icons"`}),api:(0,v.jsx)(c,{items:[{name:`ToggleGroup`,props:[{name:`value`,type:`string[]`,description:`Управляемый список нажатых значений, вместе с onValueChange.`},{name:`defaultValue`,type:`string[]`,description:`Начальные значения без управления.`},{name:`onValueChange`,type:`(value: string[]) => void`,description:`Получает полный новый список. В одиночном режиме снятие даёт пустой список.`},{name:`multiple`,type:`boolean`,defaultValue:`false`,description:`Можно нажать несколько сегментов.`},{name:`variant`,type:`"default" | "outline"`,defaultValue:`"default"`,description:`outline — рамка группы.`},{name:`size`,type:`"xs" | "sm" | "md" | "default" | "lg"`,defaultValue:`"default"`,description:`xs 20 px, sm и default 24 px, md и lg 28 px — явная высота совпадает с Button и Input.`},{name:`equalWidth`,type:`boolean`,defaultValue:`false`,description:`Делит ширину горизонтальной группы между сегментами поровну.`},{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Сегменты в строку или в столбец.`},{name:`spacing`,type:`number`,defaultValue:`0`,description:`Зазор между сегментами в шагах шкалы. 0 склеивает сегменты.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает все сегменты.`}]},{name:`ToggleGroupItem`,props:[{name:`value`,type:`string`,required:!0,description:`Значение сегмента.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает один сегмент.`}]}]}),related:(0,v.jsx)(g,{links:[{href:`/components/toggle`,label:`Toggle`,description:`Одна кнопка с нажатым состоянием.`},{href:`/components/radio-group`,label:`RadioGroup`,description:`Один вариант столбцом с подписями.`},{href:`/components/select`,label:`Select`,description:`Длинный список вариантов.`},{href:`/components/tabs`,label:`Tabs`,description:`Переключение содержимого панели.`}]}),children:[(0,v.jsx)(f,{id:`multiple`,label:`Несколько значений`,description:`Когда признаки независимы и включаются вместе, например быстрые фильтры списка задач.`,children:(0,v.jsx)(m,{code:`<ToggleGroup multiple variant="outline" aria-label="Фильтры" defaultValue={["open"]}>
  <ToggleGroupItem value="open">Открытые</ToggleGroupItem>
  <ToggleGroupItem value="mine">Мои</ToggleGroupItem>
  <ToggleGroupItem value="urgent">Срочные</ToggleGroupItem>
</ToggleGroup>`,children:(0,v.jsxs)(r,{multiple:!0,variant:`outline`,"aria-label":`Фильтры`,defaultValue:[`open`],children:[(0,v.jsx)(i,{value:`open`,children:`Открытые`}),(0,v.jsx)(i,{value:`mine`,children:`Мои`}),(0,v.jsx)(i,{value:`urgent`,children:`Срочные`})]})})}),(0,v.jsx)(f,{id:`icons`,label:`Значки`,description:`Когда места мало и значки понятны без слов. Сегмент только со значком получает aria-label.`,children:(0,v.jsx)(m,{code:`<ToggleGroup variant="outline" aria-label="Вид" defaultValue={["list"]}>
  <ToggleGroupItem value="list" aria-label="Список"><ListIcon aria-hidden="true" /></ToggleGroupItem>
  <ToggleGroupItem value="board" aria-label="Доска"><BoardIcon aria-hidden="true" /></ToggleGroupItem>
</ToggleGroup>`,children:(0,v.jsxs)(r,{variant:`outline`,"aria-label":`Вид значками`,defaultValue:[`list`],children:[(0,v.jsx)(i,{value:`list`,"aria-label":`Список`,children:(0,v.jsx)(o,{"aria-hidden":`true`})}),(0,v.jsx)(i,{value:`board`,"aria-label":`Доска`,children:(0,v.jsx)(a,{"aria-hidden":`true`})})]})})}),(0,v.jsx)(f,{id:`variants`,label:`Вид и размер`,description:`Без рамки — над графиком, где рамок и так много. Малая (20 px) — в карточке, стандартная (24 px) — в панели, крупная (28 px) — в шапке страницы.`,children:(0,v.jsxs)(m,{layout:`stack`,code:`<ToggleGroup size="xs" aria-label="Масштаб графика" defaultValue={["day"]}>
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
</ToggleGroup>`,children:[(0,v.jsxs)(r,{size:`xs`,"aria-label":`Масштаб графика`,defaultValue:[`day`],children:[(0,v.jsx)(i,{value:`day`,children:`День`}),(0,v.jsx)(i,{value:`week`,children:`Неделя`})]}),(0,v.jsxs)(r,{size:`sm`,variant:`outline`,"aria-label":`Период в карточке`,defaultValue:[`7d`],children:[(0,v.jsx)(i,{value:`7d`,children:`7 дней`}),(0,v.jsx)(i,{value:`30d`,children:`30 дней`})]}),(0,v.jsxs)(r,{size:`md`,variant:`outline`,"aria-label":`Вид страницы`,defaultValue:[`list`],children:[(0,v.jsx)(i,{value:`list`,children:`Список`}),(0,v.jsx)(i,{value:`board`,children:`Доска`})]})]})}),(0,v.jsx)(f,{id:`disabled`,label:`Отключённая группа`,description:`Когда выбор сейчас недоступен, но текущее значение важно видеть.`,children:(0,v.jsx)(m,{code:`<ToggleGroup disabled variant="outline" aria-label="Период" defaultValue={["week"]}>
  <ToggleGroupItem value="day">День</ToggleGroupItem>
  <ToggleGroupItem value="week">Неделя</ToggleGroupItem>
</ToggleGroup>`,children:(0,v.jsxs)(r,{disabled:!0,variant:`outline`,"aria-label":`Период`,defaultValue:[`week`],children:[(0,v.jsx)(i,{value:`day`,children:`День`}),(0,v.jsx)(i,{value:`week`,children:`Неделя`})]})})}),(0,v.jsx)(f,{id:`chips`,label:`Чипы выбора, фильтры и оценка (ChoiceChips, FilterChips, Rating)`,description:`ChoiceChips задаёт одиночный выбор, FilterChips поддерживает множественные фильтры с галочкой и клавиатурной навигацией, а Rating даёт предпросмотр при наведении и очистку повторным нажатием.`,children:(0,v.jsx)(m,{layout:`block`,code:`import { ChoiceChips, FilterChips, Rating } from "@chucky23/design-system/react"

<>
  <ChoiceChips aria-label="Вариант" defaultValue="A" options={[{ value: "A", label: "A" }, { value: "B", label: "B" }]} />
  <FilterChips aria-label="Фильтры" defaultValue={["A"]} options={[{ value: "A", label: "A" }, { value: "B", label: "B" }]} />
  <Rating aria-label="Оценка" defaultValue={3} />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsChipOption, DsChoiceChips, DsFilterChips, DsRating};

let choice = DsChoiceChips::new("sort").option(DsChipOption::new("A", "A")).value("A");
let filters = DsFilterChips::new("filters").option(DsChipOption::new("A", "A"));
let rating = DsRating::new("score").max(5).value(3).allow_clear(true);`,children:(0,v.jsx)(u,{})})}),(0,v.jsx)(f,{id:`rating-display`,label:`Отображение рейтинга RatingDisplay`,description:`Статичное дробное отображение звёздного рейтинга только для чтения с доступным именем (без конфликта с интерактивным Rating).`,children:(0,v.jsxs)(m,{code:`<RatingDisplay value={4.3} max={5} count={128} />
<RatingDisplay value={3.5} size="lg" />
<RatingDisplay value={5} size="sm" showValue={false} />`,children:[(0,v.jsx)(l,{caption:`4.3 / 5`,children:(0,v.jsx)(s,{value:4.3,max:5,count:128})}),(0,v.jsx)(l,{caption:`Крупный 3.5`,children:(0,v.jsx)(s,{value:3.5,size:`lg`})}),(0,v.jsx)(l,{caption:`Компактный 5`,children:(0,v.jsx)(s,{value:5,size:`sm`,showValue:!1})})]})})]})}export{y as default};