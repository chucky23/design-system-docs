import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{hh as r}from"./chunk-C3GUITPO-D03fdxoB.js";import{S as i}from"./chunk-YEKASGQ5-BeuzkRAc.js";import{$t as a,Fn as o,Ki as s,_s as c,et as l,gs as u,ka as d,mi as f,ni as p,qa as m,vr as h}from"./index-C9Nott8Z.js";var g=e(t(),1),_=n();function v(){let[e,t]=(0,g.useState)(),[n,v]=(0,g.useState)(),[y,b]=(0,g.useState)(),[x,S]=(0,g.useState)(new Date(2026,10,15)),[C,w]=(0,g.useState)({from:new Date(2026,10,10),to:new Date(2026,10,18)}),[T,E]=(0,g.useState)();return(0,_.jsxs)(p,{kind:`component`,route:`/components/date-picker`,description:`Поле даты и периода: кнопка с контуром Input открывает календарь во всплывающем окне. DatePicker выбирает дату или диапазон через mode='range', а DateRangePicker открывает двухмесячный календарь периода.`,usage:(0,_.jsx)(m,{use:[`Поле даты в форме или строке свойства.`,`Выбор периода отчёта или спринта через DateRangePicker или DatePicker mode="range".`],avoid:[{text:`Сетка месяца, которая видна постоянно.`,instead:{href:`/components/calendar`,label:`Calendar`}},{text:`Дата, которую только показывают: её пишут обычным текстом SF Pro с tabular-nums.`}]}),example:(0,_.jsx)(o,{layout:`stack`,code:`import { useState } from "react"

function TaskDue() {
  const [date, setDate] = useState<Date | undefined>()
  return <DatePicker value={date} onChange={setDate} ariaLabel="Срок" />
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let picker = DsDatePicker::new("task-due", 2026, 11)
    .placeholder("Выбрать дату")
    .selection(DsCalendarSelection::Single(DsCalendarDate::new(2026, 11, 15)))
    .on_select(|selection, _window, _cx| {
        let _ = selection;
    });`,children:(0,_.jsx)(u,{value:e,onChange:t,ariaLabel:`Срок`})}),imports:(0,_.jsx)(h,{code:`import { DatePicker, DateRangePicker, DateTimePicker, type DateRange } from "@chucky23/design-system/extended/date-picker"
import { PropertyField, TimePicker, type TimeValue } from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes"`}),api:(0,_.jsx)(l,{items:[{name:`DatePicker`,props:[{name:`mode`,type:`"single" | "range"`,defaultValue:`"single"`,description:`Режим выбора: одна дата или диапазон (делегирует DateRangePicker).`},{name:`value`,type:`Date | DateRange`,description:`Выбранная дата или диапазон в зависимости от mode.`},{name:`onChange`,type:`(value: Date | DateRange | undefined) => void`,description:`Вызывается при выборе даты или диапазона.`},{name:`placeholder`,type:`string`,defaultValue:`"Выбрать дату"`,description:`Текст кнопки без выбранного значения.`},{name:`ariaLabel`,type:`string`,description:`Доступное имя кнопки.`},{name:`formatDate`,type:`(date: Date) => string`,defaultValue:`длинная дата ru-RU`,description:`Формат даты на кнопке (для mode="single").`},{name:`captionLayout`,type:`"label" | "dropdown"`,defaultValue:`"label"`,description:`Шапка календаря: подпись месяца или списки месяца и года.`},{name:`fullWidth`,type:`boolean`,defaultValue:`false`,description:`Растянуть поле на ширину контейнера. По умолчанию шириной ожидаемого значения, 10rem. Только в узкой колонке формы.`},{name:`variant`,type:`"outline" | "inline"`,defaultValue:`"outline"`,description:`inline — дата в строке свойства, без рамки.`},{name:`id`,type:`string`,description:`id поля: по нему FieldRecipe htmlFor и Label htmlFor называют поле.`},{name:`name`,type:`string`,description:`Имя в данных формы: дата ГГГГ-ММ-ДД или период ГГГГ-ММ-ДД/ГГГГ-ММ-ДД.`},{name:`size`,type:`"sm" | "default" | "md"`,defaultValue:`"default"`,description:`Высота поля по шкале Input: 20, 24 или 28 px.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Поле недоступно: календарь не открывается, значение не уходит в форму.`},{name:`readOnly`,type:`boolean`,defaultValue:`false`,description:`Только чтение: значение видно и выделяется, календарь не открывается.`},{name:`required`,type:`boolean`,description:`Обязательное поле: data-required. Проверку выполняет форма при отправке.`},{name:`invalid`,type:`boolean`,description:`Ошибка поля: рамка ошибки и aria-invalid. FieldRecipe error ставит её сам.`},{name:`allowClear`,type:`boolean`,description:`Показывает кнопку очистки внизу календаря.`},{name:`clearLabel`,type:`string`,defaultValue:`"Очистить"`,description:`Подпись кнопки очистки.`},{name:`locale`,type:`Locale`,defaultValue:`ru`,description:"Локаль календаря react-day-picker (`react-day-picker/locale`): месяцы, дни недели, стрелки и формат даты в поле. Подписи `placeholder`, `clearLabel` и `dialogLabel` задай на языке приложения."},{name:`dialogLabel`,type:`string`,defaultValue:`"Выбор даты"`,description:`Имя всплывающего окна календаря для скринридера.`},{name:`minDate`,type:`Date`,description:`Минимальная допустимая дата.`},{name:`maxDate`,type:`Date`,description:`Максимальная допустимая дата.`}]},{name:`DateRangePicker`,props:[{name:`value`,type:`DateRange`,description:`Выбранный период ({ from?: Date; to?: Date }).`},{name:`onChange`,type:`(range: DateRange | undefined) => void`,description:`Вызывается при выборе начала и конца периода или при очистке.`},{name:`placeholder`,type:`string`,defaultValue:`"Выбрать период"`,description:`Текст кнопки, пока период не выбран.`},{name:`formatRange`,type:`(range: DateRange) => string`,description:`Форматирование периода в строке поля (по умолчанию краткий формат ru-RU).`},{name:`numberOfMonths`,type:`number`,defaultValue:`2`,description:`Число одновременно видимых месяцев в календаре.`},{name:`captionLayout`,type:`"label" | "dropdown"`,defaultValue:`"label"`,description:`Шапка календаря: подпись месяца или списки месяца и года.`},{name:`variant`,type:`"outline" | "inline"`,defaultValue:`"outline"`,description:`inline — период в строке свойства, без рамки.`},{name:`size`,type:`"sm" | "default" | "md"`,defaultValue:`"default"`,description:`Высота поля по шкале Input: 20, 24 или 28 px.`},{name:`fullWidth`,type:`boolean`,defaultValue:`false`,description:`Растянуть поле на ширину контейнера (по умолчанию 15rem).`},{name:`allowClear`,type:`boolean`,defaultValue:`true`,description:`Кнопка очистки в подвале календаря и очистка клавишами Backspace / Delete на триггере.`},{name:`clearLabel`,type:`string`,defaultValue:`"Очистить"`,description:`Подпись кнопки очистки.`},{name:`locale`,type:`Locale`,defaultValue:`ru`,description:"Локаль календаря react-day-picker (`react-day-picker/locale`): месяцы, дни недели, стрелки и формат даты в поле. Подписи `placeholder`, `clearLabel` и `dialogLabel` задай на языке приложения."},{name:`dialogLabel`,type:`string`,defaultValue:`"Выбор периода"`,description:`Имя всплывающего окна календаря для скринридера.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Поле недоступно.`},{name:`readOnly`,type:`boolean`,defaultValue:`false`,description:`Только чтение.`}]},{name:`DateTimePicker`,props:[{name:`value`,type:`Date`,description:`Единая модель даты и времени.`},{name:`defaultValue`,type:`Date`,description:`Начальное значение в неуправляемом режиме.`},{name:`onChange`,type:`(date: Date | undefined) => void`,description:`Вызывается при изменении дня, часов или минут.`},{name:`minDate`,type:`Date`,description:`Минимальная допустимая дата и время.`},{name:`maxDate`,type:`Date`,description:`Максимальная допустимая дата и время.`},{name:`timeStep`,type:`number`,defaultValue:`15`,description:`Шаг минут для выбора времени.`},{name:`disabledTimeRanges`,type:`readonly TimeRange[]`,description:`Отключённые интервалы времени внутри дня.`},{name:`allowClear`,type:`boolean`,defaultValue:`false`,description:`Показывает кнопку очистки.`}]},{name:`TimePicker`,props:[{name:`value`,type:`TimeValue`,description:`Выбранное время ({ hours, minutes }).`},{name:`defaultValue`,type:`TimeValue`,description:`Начальное время в неуправляемом режиме.`},{name:`onChange`,type:`(value: TimeValue | undefined) => void`,description:`Вызывается при выборе или очистке времени.`},{name:`step`,type:`number`,defaultValue:`15`,description:`Шаг минут (1..60) для списка и стрелок.`},{name:`minTime`,type:`TimeValue`,description:`Минимальное доступное время.`},{name:`maxTime`,type:`TimeValue`,description:`Максимальное доступное время.`},{name:`disabledRanges`,type:`readonly TimeRange[]`,description:`Отключённые интервалы времени.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает поле и список.`}]}]}),related:(0,_.jsx)(f,{links:[{href:`/components/calendar`,label:`Calendar`,description:`Сетка месяца без окна.`},{href:`/components/popover`,label:`Popover`,description:`Окно календаря.`},{href:`/components/detail-panel`,label:`DetailPanel`,description:`Панель свойств, где дата стоит в строке.`}]}),children:[(0,_.jsx)(s,{id:`field`,label:`В форме`,description:`Подпись FieldRecipe называет поле, ошибка стоит под ним и красит рамку, значение уходит в данные формы по name.`,children:(0,_.jsx)(o,{fragment:!0,layout:`stack`,code:`<FieldRecipe label="Срок" htmlFor="due" hint="День сдачи задачи" error={errors.due}>
  <DatePicker id="due" name="due" required value={date} onChange={setDate} />
</FieldRecipe>`,children:(0,_.jsx)(i,{label:`Срок`,htmlFor:`date-picker-due`,hint:`День сдачи задачи`,error:n?void 0:`Выбери срок`,children:(0,_.jsx)(u,{id:`date-picker-due`,name:`due`,required:!0,allowClear:!0,value:n,onChange:v})})})}),(0,_.jsx)(s,{id:`states`,label:`Высота и состояния`,description:`Высоты 20, 24 и 28 px и состояния поля те же, что у Input: недоступное гаснет, только чтение показывает значение без вида редактируемого поля.`,children:(0,_.jsxs)(o,{fragment:!0,layout:`stack`,code:`<DatePicker size="sm" ariaLabel="Срок" />
<DatePicker ariaLabel="Срок" />
<DatePicker size="md" ariaLabel="Срок" />
<DatePicker disabled value={deadline} ariaLabel="Срок, недоступно" />
<DatePicker readOnly value={deadline} ariaLabel="Срок, только чтение" />`,children:[(0,_.jsx)(u,{size:`sm`,ariaLabel:`Срок, 20 px`}),(0,_.jsx)(u,{ariaLabel:`Срок, 24 px`}),(0,_.jsx)(u,{size:`md`,ariaLabel:`Срок, 28 px`}),(0,_.jsx)(u,{disabled:!0,value:x,ariaLabel:`Срок, недоступно`}),(0,_.jsx)(u,{readOnly:!0,value:x,ariaLabel:`Срок, только чтение`})]})}),(0,_.jsx)(s,{id:`dropdown`,label:`Месяц и год списком`,description:`Когда дата может быть далеко: месяц и год выбираются списком, без листания.`,children:(0,_.jsx)(o,{fragment:!0,layout:`stack`,code:`<DatePicker value={date} onChange={setDate} captionLayout="dropdown" ariaLabel="Дата рождения" />`,children:(0,_.jsx)(u,{value:y,onChange:b,captionLayout:`dropdown`,ariaLabel:`Дата рождения`})})}),(0,_.jsx)(s,{id:`inline`,label:`В строке свойства`,description:`Когда дата стоит среди свойств задачи и её правят на месте: рамки нет, наведение показывает стрелку.`,children:(0,_.jsx)(o,{fragment:!0,code:`<PropertyField label="Срок">
  <DatePicker variant="inline" value={deadline} onChange={setDeadline} />
</PropertyField>`,children:(0,_.jsx)(r,{label:`Срок`,children:(0,_.jsx)(u,{variant:`inline`,value:x,onChange:S,ariaLabel:`Срок`})})})}),(0,_.jsx)(s,{id:`range`,label:`Выбор диапазона (DateRangePicker и mode="range")`,description:`Для периодов отчёта, спринтов и фильтров журнала. По умолчанию показывает два месяца рядом, сводку периода и кнопку очистки; Backspace или Delete на триггере тоже очищают период.`,children:(0,_.jsxs)(o,{layout:`stack`,resizablePreview:!0,code:`import { useState } from "react"

function ReportPeriod() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 10, 10),
    to: new Date(2026, 10, 18),
  })
  const [modeRange, setModeRange] = useState<DateRange | undefined>()
  return (
    <>
      <DateRangePicker value={range} onChange={setRange} ariaLabel="Период отчёта" />
      <DatePicker mode="range" value={modeRange} onChange={setModeRange} ariaLabel="Период спринта" />
    </>
  )
}`,children:[(0,_.jsx)(c,{value:C,onChange:w,ariaLabel:`Период отчёта`}),(0,_.jsx)(u,{mode:`range`,value:T,onChange:E,ariaLabel:`Период спринта`})]})}),(0,_.jsx)(s,{id:`format`,label:`Свой формат`,description:`Когда рядом даты уже записаны коротко: formatDate задаёт вид, placeholder — текст без даты.`,children:(0,_.jsx)(o,{fragment:!0,layout:`stack`,code:`<DatePicker value={date} onChange={setDate} placeholder="Без срока" formatDate={(d) => d.toLocaleDateString("ru-RU")} />`,children:(0,_.jsx)(u,{value:e,onChange:t,placeholder:`Без срока`,ariaLabel:`Срок кратко`,formatDate:e=>e.toLocaleDateString(`ru-RU`)})})}),(0,_.jsx)(s,{id:`time-picker`,label:`Выбор времени (TimePicker)`,description:`Выбор часов и минут с настраиваемым шагом step, клавиатурным списком, отключёнными интервалами disabledRanges и возвратом фокуса на триггер. Для чистой работы с моделью времени доступны formatTimeValue, parseTimeValue, timeToMinutes, minutesToTime, isTimeDisabled, getSteppedTimeSlots и stepTimeValue.`,children:(0,_.jsx)(o,{layout:`stack`,code:`import { useState } from "react"

function SlotTime() {
  const [time, setTime] = useState<TimeValue | undefined>({ hours: 11, minutes: 30 })
  return (
    <TimePicker
      ariaLabel="Время слота"
      step={15}
      minTime={{ hours: 9, minutes: 0 }}
      maxTime={{ hours: 18, minutes: 0 }}
      value={time}
      onChange={setTime}
    />
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let picker = DsTimePicker::new("slot-time")
    .step(15)
    .value(DsTime::new(11, 30))
    .min_time(DsTime::new(9, 0).unwrap())
    .max_time(DsTime::new(18, 0).unwrap());`,children:(0,_.jsx)(d,{})})}),(0,_.jsx)(s,{id:`date-time-picker`,label:`Дата и время (DateTimePicker)`,description:`Единая модель даты и времени: календарь и панель часов/минут разделяют общие границы minDate и maxDate.`,children:(0,_.jsx)(o,{layout:`stack`,code:`import { useState } from "react"

function MeetingDateTime() {
  const [meeting, setMeeting] = useState<Date | undefined>(new Date(2026, 4, 15, 10, 30))
  return (
    <DateTimePicker
      ariaLabel="Дата и время встречи"
      value={meeting}
      onChange={setMeeting}
      timeStep={15}
    />
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let picker = DsDateTimePicker::new("meeting", 2026, 5)
    .step(15)
    .value(Some(DsDateTime::new(
        DsCalendarDate::new(2026, 5, 15).unwrap(),
        DsTime::new(10, 30).unwrap(),
    )));`,children:(0,_.jsx)(a,{})})})]})}export{v as default};