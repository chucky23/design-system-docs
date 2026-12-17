import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{s as r,u as i}from"./chunk-QFMPRPBF-DmZ5KIb1.js";import{No as a,Oa as o,Xa as s,Yo as c,ci as l,co as u,li as d,no as f,oo as p,ps as m,vo as h}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{zf as g}from"./chunk-CXMEKEBD-CYCBH3h7.js";import{a as _,o as ee,r as v,s as y,t as b}from"./chunk-CRMTNLGF-fC9kxf2t.js";import{Fn as x,Wa as S,Wi as C,_a as w,_i as T,_r as E,do as D,ei as O,et as k,fi as A,ii as j,lo as M,ua as N,uo as P,wa as F}from"./index-zicqrgCX.js";var I=e(t(),1),L=n(),R=`"primary" | "neutral" | "danger" | "ok" | "warn" | "err" | "info"`,z=`"solid" | "outline" | "soft" | "ghost" | "link"`,B=[[`primary`,`Главное действие экрана, одно на экран: «Создать задачу», «Сохранить»`],[`neutral`,`Остальные действия: настроить, отменить, экспортировать`],[`danger`,`Опасное действие: удаление и другое необратимое действие. Перед ним спроси подтверждение в AlertDialog`],[`err`,`Действие над ошибкой системы: «Остановить процесс», «Откатить выкладку». Не удаление; в тональном варианте использует мягкую красную заливку, как остальные статусы`],[`ok, warn, info`,`Действие над статусом системы: закрыть инцидент, эскалировать, начать расследование`]],V=[[`solid`,`Главное действие экрана или диалога. С tone="danger" — подтверждение «Удалить» в AlertDialog`],[`outline`,`Второе по важности действие рядом с главным`],[`soft`,`Действие с тоном рядом с другими действиями, не спорит с главным: «Удалить» в строке или меню, «Эскалировать»`],[`ghost`,`Действие в плотной строке, панели инструментов или отмена в подвале диалога`],[`link`,`Переход к справке или подробностям внутри текста`]],te=[[`xs`,`20 px`,`В строке таблицы и на карточке`],[`sm`,`24 px`,`По умолчанию: форма, панель инструментов, подвал`],[`md`,`28 px`,`Главное действие диалога и шапки страницы`]],H=`<Button>Сохранить</Button>
<Button tone="neutral" variant="outline">Настроить</Button>
<Button tone="neutral" variant="soft">Экспортировать</Button>
<Button tone="neutral" variant="ghost">Отменить</Button>
<Button tone="danger" variant="solid">Удалить</Button>
<Button variant="link">Открыть справку</Button>`,U=`use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant};

let save = DsButton::new("save")
    .label("Сохранить")
    .variant(DsButtonVariant::Solid)
    .tone(DsButtonTone::Primary);
let configure = DsButton::new("configure")
    .label("Настроить")
    .variant(DsButtonVariant::Outline);
let export = DsButton::new("export")
    .label("Экспортировать")
    .variant(DsButtonVariant::Soft);
let cancel = DsButton::new("cancel")
    .label("Отменить")
    .variant(DsButtonVariant::Ghost);
let delete = DsButton::new("delete")
    .label("Удалить")
    .variant(DsButtonVariant::Solid)
    .tone(DsButtonTone::Danger);`,W=`<Button size="xs" tone="neutral" variant="ghost">Назначить</Button>
<Button size="sm" tone="neutral" variant="outline">Отменить</Button>
<Button size="md">Создать задачу</Button>`,G=`use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant, DsSize};

let assign = DsButton::new("assign")
    .label("Назначить")
    .size(DsSize::Xs)
    .variant(DsButtonVariant::Ghost);
let cancel = DsButton::new("cancel")
    .label("Отменить")
    .size(DsSize::Sm)
    .variant(DsButtonVariant::Outline);
let create = DsButton::new("create")
    .label("Создать задачу")
    .size(DsSize::Md)
    .variant(DsButtonVariant::Solid)
    .tone(DsButtonTone::Primary);`,K=`import { CloseIcon, DownloadIcon, EditIcon, MoreIcon } from "@chucky23/design-system/icons"

<IconButton label="Свернуть строку" size="xs" variant="bare"><CloseIcon /></IconButton>
<IconButton label="Меню строки" size="xs" variant="outline"><MoreIcon /></IconButton>
<IconButton label="Скачать" size="sm" variant="outline"><DownloadIcon /></IconButton>
<IconButton label="Редактировать" size="md" variant="outline"><EditIcon /></IconButton>`,q=`use anikin_lab_gpui::components::IconName;
use anikin_lab_gpui::design_system::{DsButtonVariant, DsIconButton, DsSize};

let close = DsIconButton::new("close", IconName::Close)
    .size(DsSize::Xs)
    .variant(DsButtonVariant::Bare)
    .accessibility_label("Свернуть строку");
let settings = DsIconButton::new("settings", IconName::Settings)
    .size(DsSize::Xs)
    .variant(DsButtonVariant::Outline)
    .accessibility_label("Настройки строки");
let copy = DsIconButton::new("copy", IconName::Copy)
    .size(DsSize::Sm)
    .variant(DsButtonVariant::Outline)
    .accessibility_label("Скопировать");
let open = DsIconButton::new("open", IconName::ExternalLink)
    .size(DsSize::Md)
    .variant(DsButtonVariant::Outline)
    .accessibility_label("Открыть отдельно");`,J=`<Button>Создать задачу</Button>
<Button tone="neutral" variant="outline">Настроить</Button>
<Button tone="danger" variant="solid">Удалить задачу</Button>`,Y=`use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant};

let create = DsButton::new("create")
    .label("Создать задачу")
    .tone(DsButtonTone::Primary)
    .variant(DsButtonVariant::Solid);
let configure = DsButton::new("configure")
    .label("Настроить")
    .variant(DsButtonVariant::Outline);
let delete = DsButton::new("delete")
    .label("Удалить задачу")
    .tone(DsButtonTone::Danger)
    .variant(DsButtonVariant::Solid);`,X=`import { AddIcon, ForwardIcon, ShareIcon } from "@chucky23/design-system/icons"

<Button><AddIcon aria-hidden="true" />Создать задачу</Button>
<Button tone="neutral" variant="soft">Продолжить<ForwardIcon aria-hidden="true" /></Button>
<Button tone="neutral" variant="soft"><ShareIcon aria-hidden="true" />Отправить</Button>`,Z=`use anikin_lab_gpui::components::IconName;
use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant};

let create = DsButton::new("create")
    .icon(IconName::Plus)
    .label("Создать задачу")
    .tone(DsButtonTone::Primary)
    .variant(DsButtonVariant::Solid);
let next = DsButton::new("next")
    .label("Продолжить")
    .trailing_icon(IconName::ArrowRight)
    .variant(DsButtonVariant::Soft);
let share = DsButton::new("share")
    .icon(IconName::Share)
    .label("Отправить")
    .variant(DsButtonVariant::Soft);`,Q=`use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant};

let create = DsButton::new("create")
    .label("Создать запись")
    .shortcut("secondary-b")
    .tone(DsButtonTone::Primary)
    .variant(DsButtonVariant::Solid)
    .on_click(|_, _, _| {});`,ne=`import { useState } from "react"

function RefreshWithLongPress() {
  const [status, setStatus] = useState("Нажми или удерживай кнопку")
  return (
    <Button
      tone="neutral"
      variant="outline"
      title={status}
      onClick={() => setStatus("Короткое нажатие: обновляю текущий раздел")}
      onLongPress={() => setStatus("Удержание 500 мс: сбрасываю кэш и перезагружаю")}
      longPressDelay={500}
    >
      Обновить
    </Button>
  )
}`,re=`use std::time::Duration;
use anikin_lab_gpui::design_system::{DsButton, DsButtonVariant};

let refresh = DsButton::new("refresh")
    .label("Обновить")
    .variant(DsButtonVariant::Outline)
    .long_press_delay(Duration::from_millis(500))
    .on_click(|_, _, _| {})
    .on_long_press(|_, _| {});`,ie=`import { DeleteIcon, DownloadIcon, EditIcon, MoreIcon, WarningIcon } from "@chucky23/design-system/icons"

<IconButton label="Другие действия" size="sm"><MoreIcon /></IconButton>
<IconButton label="Скачать отчёт" size="sm" variant="outline"><DownloadIcon /></IconButton>
<IconButton label="Редактировать" size="sm" tone="primary" variant="soft"><EditIcon /></IconButton>
<IconButton label="Удалить" size="sm" tone="danger" variant="soft"><DeleteIcon /></IconButton>
<IconButton label="Показать предупреждения" size="sm" tone="warn" variant="soft"><WarningIcon /></IconButton>`,ae=`use anikin_lab_gpui::components::IconName;
use anikin_lab_gpui::design_system::{DsButtonTone, DsButtonVariant, DsIconButton, DsSize};

let settings = DsIconButton::new("settings", IconName::Settings)
    .size(DsSize::Sm)
    .variant(DsButtonVariant::Ghost)
    .accessibility_label("Настройки");
let copy = DsIconButton::new("copy", IconName::Copy)
    .size(DsSize::Sm)
    .variant(DsButtonVariant::Outline)
    .accessibility_label("Скопировать ссылку");
let share = DsIconButton::new("share", IconName::Share)
    .size(DsSize::Sm)
    .tone(DsButtonTone::Primary)
    .variant(DsButtonVariant::Soft)
    .accessibility_label("Поделиться");
let remove = DsIconButton::new("remove", IconName::CircleX)
    .size(DsSize::Sm)
    .tone(DsButtonTone::Danger)
    .variant(DsButtonVariant::Soft)
    .accessibility_label("Закрыть задачу");`,oe=`import { DeleteIcon } from "@chucky23/design-system/icons"

<Button disabled>Сохранить</Button>
<Button tone="neutral" variant="outline" disabled>Настроить</Button>
<Button loading>Сохраняю</Button>
<Button loading={{ delay: 300 }}>Отправляю</Button>
<IconButton
  label="Удалить статус"
  tone="danger"
  variant="soft"
  disabled
  disabledReason="Нельзя удалить последний статус в процессе"
>
  <DeleteIcon />
</IconButton>`,$=`use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant};

let disabled_primary = DsButton::new("save-disabled")
    .label("Сохранить")
    .tone(DsButtonTone::Primary)
    .variant(DsButtonVariant::Solid)
    .disabled(true);
let disabled_outline = DsButton::new("configure-disabled")
    .label("Настроить")
    .variant(DsButtonVariant::Outline)
    .disabled(true);
let loading_btn = DsButton::new("saving")
    .label("Сохраняю")
    .tone(DsButtonTone::Primary)
    .variant(DsButtonVariant::Solid)
    .loading(true);`,se=`import { useState } from "react"
import { SaveIcon } from "@chucky23/design-system/icons"

function SaveTaskActions({ onSave }: { onSave: () => Promise<void> }) {
  const [pending, setPending] = useState(false)
  const save = async () => {
    setPending(true)
    try {
      await onSave()
    } finally {
      setPending(false)
    }
  }
  return (
    <>
      <Button loading={pending} onClick={save}>Сохранить задачу</Button>
      <IconButton label="Сохранить срок" variant="soft" loading={pending} onClick={save}><SaveIcon /></IconButton>
    </>
  )
}`,ce=`import { Button } from "@chucky23/design-system/react"
import { ForwardIcon } from "@chucky23/design-system/icons"
import type { MouseEvent } from "react"
import { useHref, useNavigate } from "react-router"

function OpenTasksLink() {
  const navigate = useNavigate()
  const href = useHref("/apps/tasks")
  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    // Средняя кнопка и ⌘, Ctrl, Shift, Alt оставляют браузеру новую вкладку или окно.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate("/apps/tasks")
  }
  return <Button href={href} onClick={open} tone="neutral" variant="outline">Открыть задачи<ForwardIcon aria-hidden="true" /></Button>
}`,le=`import { Button, SheetContent, SheetFooter } from "@chucky23/design-system/react"

<SheetContent>
  {/* Содержимое боковой панели */}
  <SheetFooter>
    <Button fullWidth>Сохранить</Button>
    <Button tone="neutral" variant="outline" fullWidth>Отменить</Button>
  </SheetFooter>
</SheetContent>`,ue=`use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant};

let save = DsButton::new("save")
    .label("Сохранить")
    .tone(DsButtonTone::Primary)
    .variant(DsButtonVariant::Solid)
    .full_width(true);
let cancel = DsButton::new("cancel")
    .label("Отменить")
    .variant(DsButtonVariant::Outline)
    .full_width(true);`,de=[{name:`Button`,props:[{name:`tone`,type:R,defaultValue:`"primary"`,description:`Смысл действия. primary — у solid и soft, у outline, ghost и link по умолчанию neutral.`},{name:`variant`,type:z,defaultValue:`"solid"`,description:`Вес действия.`},{name:`size`,type:`"xs" | "sm" | "md"`,defaultValue:`"sm"`,description:`Высота 20, 24 или 28 px. Без явного значения следует DensityProvider.`},{name:`shortcut`,type:`string`,description:`Сочетание показывается после подписи; с onClick обычная кнопка также привязывает действие. У submit и без onClick это только подсказка.`},{name:`fullWidth`,type:`boolean`,defaultValue:`false`,description:`Ширина контейнера.`},{name:`loading`,type:`boolean | { delay?: number }`,defaultValue:`false`,description:`Скрывает содержимое с сохранением ширины кнопки, центрирует Spinner и блокирует повторное нажатие.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает действие. У главной кнопки primary solid переводит фон в нейтральный слой.`},{name:`onLongPress`,type:`() => void`,description:`Действие после удержания основным указателем. Удержание или отмена жеста не вызывают onClick. Только для кнопочной формы без href.`},{name:`longPressDelay`,type:`number`,defaultValue:`500`,description:`Порог удержания в миллисекундах для onLongPress. Уход за границу кнопки или смещение более 8 CSS px отменяют жест.`},{name:`href`,type:`string`,description:`Ссылочная форма для перехода на другой экран: кнопка рисуется ссылкой <a> того же вида. onClick вызывается до перехода, роутер может отменить его через preventDefault и перейти сам. Атрибуты кнопки и формы — type, form, name, value — ссылке запрещены типами.`},{name:`target`,type:`string`,description:`Окно перехода ссылочной формы, например _blank. Без href не действует.`},{name:`rel`,type:`string`,description:`Отношение ссылочной формы к целевой странице, например noopener. Без href не действует.`},{name:`className`,type:`string`,description:`Место кнопки на экране: отступы снаружи, ширина, место во flex и grid. Высоту, поля и цвет задают size, variant и tone. Остальные атрибуты <button> — type, form, aria-*, onClick — кнопка передаёт элементу.`},{name:`ref`,type:`Ref<HTMLButtonElement | HTMLAnchorElement>`,description:`Ссылка на элемент: фокус, измерение, якорь всплывающего окна. Без href — Ref<HTMLButtonElement> на <button>, с href — Ref<HTMLAnchorElement> на <a>.`}]},{name:`IconButton`,props:[{name:`label`,type:`string`,required:!0,description:`Доступное имя. Пустая строка вызывает ошибку.`},{name:`children`,type:`ReactNode`,required:!0,description:`Один значок из /icons без своего aria-label: имя кнопке даёт label.`},{name:`tone`,type:R,defaultValue:`"neutral"`,description:`Смысл действия.`},{name:`variant`,type:`${z} | "bare"`,defaultValue:`"ghost"`,description:`Вес действия. bare — без рамки и фона, для действия внутри элемента.`},{name:`size`,type:`"xs" | "sm" | "md"`,defaultValue:`"sm"`,description:`Квадрат 20, 24 или 28 px со значком 12, 14 или 16 px. Без явного значения следует DensityProvider.`},{name:`fullWidth`,type:`boolean`,defaultValue:`false`,description:`Растягивает кнопку-иконку по ширине контейнера.`},{name:`loading`,type:`boolean | { delay?: number }`,defaultValue:`false`,description:`Скрывает значок с сохранением квадратной геометрии, центрирует Spinner и блокирует нажатие.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает действие.`},{name:`disabledReason`,type:`ReactNode`,description:`Причина недоступности при disabled: оставляет кнопку в порядке фокуса через aria-disabled="true", блокирует клик и показывает Tooltip по наведению и с клавиатуры.`},{name:`aria-keyshortcuts`,type:`string`,description:`Объявляет сочетание клавиш для диктора. Видимую подсказку покажи в TooltipContent shortcut.`},{name:`className`,type:`string`,description:`Место в раскладке: внешние отступы, flex/grid. Геометрию и цвета задают size, variant и tone.`},{name:`ref`,type:`Ref<HTMLButtonElement>`,description:`Ссылка на элемент <button> для фокуса или якоря всплывающего окна.`}]}];function fe(){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(C,{id:`variants`,label:`Варианты`,description:`Вариант задаёт вес. Чем важнее действие, тем плотнее кнопка.`,children:(0,L.jsx)(w,{label:`Когда какой вариант`,columns:[{label:`variant`,kind:`name`,width:`18%`},{label:`Когда брать`,kind:`muted`}],rows:V})}),(0,L.jsxs)(C,{id:`sizes`,label:`Размеры`,description:`Размер берут по месту, а не по важности: важность задают тон и вариант.`,children:[(0,L.jsxs)(x,{code:W,gpuiCode:G,children:[(0,L.jsx)(l,{size:`xs`,tone:`neutral`,variant:`ghost`,children:`Назначить`}),(0,L.jsx)(l,{size:`sm`,tone:`neutral`,variant:`outline`,children:`Отменить`}),(0,L.jsx)(l,{size:`md`,children:`Создать задачу`})]}),(0,L.jsx)(w,{label:`Когда какой размер`,columns:[{label:`size`,kind:`name`,width:`18%`},{label:`Высота`,kind:`code`,width:`14%`},{label:`Где`,kind:`muted`}],rows:te}),(0,L.jsxs)(x,{title:`Размеры IconButton и вариант bare`,code:K,gpuiCode:q,children:[(0,L.jsx)(d,{label:`Свернуть строку`,size:`xs`,variant:`bare`,children:(0,L.jsx)(s,{})}),(0,L.jsx)(d,{label:`Меню строки`,size:`xs`,variant:`outline`,children:(0,L.jsx)(a,{})}),(0,L.jsx)(d,{label:`Скачать`,size:`sm`,variant:`outline`,children:(0,L.jsx)(p,{})}),(0,L.jsx)(d,{label:`Редактировать`,size:`md`,variant:`outline`,children:(0,L.jsx)(u,{})})]})]}),(0,L.jsxs)(C,{id:`tones`,label:`Тона`,description:`Тон говорит, что за действие. Одна главная кнопка primary на экран.`,children:[(0,L.jsx)(w,{label:`Когда какой тон`,columns:[{label:`tone`,kind:`name`,width:`18%`},{label:`Когда брать`,kind:`muted`}],rows:B}),(0,L.jsxs)(x,{title:`Главное, обычное и опасное действие`,code:J,gpuiCode:Y,children:[(0,L.jsx)(l,{children:`Создать задачу`}),(0,L.jsx)(l,{tone:`neutral`,variant:`outline`,children:`Настроить`}),(0,L.jsx)(l,{tone:`danger`,variant:`solid`,children:`Удалить задачу`})]}),(0,L.jsxs)(x,{title:`Действия над статусом системы`,code:`<Button tone="ok" variant="soft">Закрыть инцидент</Button>
<Button tone="warn" variant="soft">Эскалировать</Button>
<Button tone="err" variant="soft">Остановить процесс</Button>
<Button tone="info" variant="soft">Расследовать</Button>`,children:[(0,L.jsx)(l,{tone:`ok`,variant:`soft`,children:`Закрыть инцидент`}),(0,L.jsx)(l,{tone:`warn`,variant:`soft`,children:`Эскалировать`}),(0,L.jsx)(l,{tone:`err`,variant:`soft`,children:`Остановить процесс`}),(0,L.jsx)(l,{tone:`info`,variant:`soft`,children:`Расследовать`})]})]}),(0,L.jsx)(C,{id:`with-icon`,label:`Значок и подпись`,description:`Когда значок помогает быстрее найти действие: «Создать» с плюсом, «Продолжить» со стрелкой. Значок декоративен, имя даёт подпись.`,children:(0,L.jsxs)(x,{code:X,gpuiCode:Z,children:[(0,L.jsxs)(l,{children:[(0,L.jsx)(o,{"aria-hidden":`true`}),`Создать задачу`]}),(0,L.jsxs)(l,{tone:`neutral`,variant:`soft`,children:[`Продолжить`,(0,L.jsx)(h,{"aria-hidden":`true`})]}),(0,L.jsxs)(l,{tone:`neutral`,variant:`soft`,children:[(0,L.jsx)(c,{"aria-hidden":`true`}),`Отправить`]})]})})]})}function pe(e,t){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(C,{id:`shortcuts`,label:`Сочетания клавиш`,description:`Когда действием пользуются часто. Сочетание привязано к действию, если у обычной кнопки есть onClick. У submit и без onClick оно только показывается.`,children:[(0,L.jsx)(x,{title:`Действие по сочетанию`,layout:`stack`,code:`function create() {
  // Здесь приложение создаёт запись.
}

<Button shortcut="Meta+B" onClick={create}>Создать запись</Button>`,gpuiCode:Q,children:(0,L.jsx)(M,{})}),(0,L.jsx)(x,{title:`Отправка формы`,layout:`stack`,code:`<Button type="submit" shortcut="Meta+Enter">Сохранить</Button>`,children:(0,L.jsx)(D,{})}),(0,L.jsx)(x,{title:`Только подсказка`,layout:`stack`,code:`<Button tone="neutral" variant="soft" shortcut="Meta+I">Экспортировать</Button>`,children:(0,L.jsx)(P,{})})]}),(0,L.jsx)(C,{id:`long-press`,label:`Удержание кнопки`,description:`Короткое нажатие запускает основное действие через onClick, а удержание указателем 500 мс — дополнительную команду через onLongPress. Уход за границу кнопки или смещение более 8 px отменяют жест. С клавиатуры Enter и пробел всегда запускают обычное действие.`,children:(0,L.jsx)(x,{layout:`stack`,code:ne,gpuiCode:re,children:(0,L.jsxs)(N,{gap:`sm`,className:`items-center`,children:[(0,L.jsx)(l,{tone:`neutral`,variant:`outline`,onClick:()=>t(`Короткое нажатие: обновил текущий раздел.`),onLongPress:()=>t(`Удержание 500 мс: сбросил кэш и перезагрузил данные.`),longPressDelay:500,children:`Обновить`}),(0,L.jsx)(F,{as:`span`,tone:`muted`,children:e})]})})}),(0,L.jsx)(C,{id:`icon-button`,label:`IconButton`,description:`Когда места мало и значок понятен без слов: в строке таблицы, в панели инструментов. Подпись обязательна, она становится доступным именем.`,children:(0,L.jsxs)(x,{code:ie,gpuiCode:ae,children:[(0,L.jsx)(d,{label:`Другие действия`,size:`sm`,children:(0,L.jsx)(a,{})}),(0,L.jsx)(d,{label:`Скачать отчёт`,size:`sm`,variant:`outline`,children:(0,L.jsx)(p,{})}),(0,L.jsx)(d,{label:`Редактировать`,size:`sm`,tone:`primary`,variant:`soft`,children:(0,L.jsx)(u,{})}),(0,L.jsx)(d,{label:`Удалить`,size:`sm`,tone:`danger`,variant:`soft`,children:(0,L.jsx)(f,{})}),(0,L.jsx)(d,{label:`Показать предупреждения`,size:`sm`,tone:`warn`,variant:`soft`,children:(0,L.jsx)(m,{})})]})})]})}function me(e,t){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(C,{id:`states`,label:`Состояния`,description:`Когда действие сейчас недоступно или ждёт ответа сервера: loading сохраняет ширину и блокирует повторное нажатие, а disabledReason у IconButton объясняет причину в подсказке без потери фокуса.`,children:[(0,L.jsxs)(x,{code:oe,gpuiCode:$,children:[(0,L.jsx)(l,{"data-release-state":`button-disabled`,disabled:!0,children:`Сохранить`}),(0,L.jsx)(l,{tone:`neutral`,variant:`outline`,disabled:!0,children:`Настроить`}),(0,L.jsx)(l,{"data-release-state":`button-loading`,loading:!0,children:`Сохраняю`}),(0,L.jsx)(l,{loading:{delay:300},children:`Отправляю`}),(0,L.jsx)(d,{label:`Удалить статус`,tone:`danger`,variant:`soft`,disabled:!0,disabledReason:`Нельзя удалить последний статус в процессе`,children:(0,L.jsx)(f,{})})]}),(0,L.jsx)(x,{title:`Усечение длинной подписи в узком контейнере`,code:`<Button tone="neutral" variant="outline" className="max-w-48">
  Перенести задачу в архив текущего квартала и уведомить участников
</Button>`,children:(0,L.jsx)(l,{tone:`neutral`,variant:`outline`,className:`max-w-48`,children:`Перенести задачу в архив текущего квартала и уведомить участников`})})]}),(0,L.jsx)(C,{id:`retry`,label:`Ошибка и повтор`,description:`Когда запрос может не пройти: ошибка видна рядом, введённое остаётся в поле. Здесь первый запрос падает, второй проходит, фокус остаётся на кнопке.`,children:(0,L.jsx)(x,{code:se,children:(0,L.jsxs)(T,{gap:`lg`,children:[(0,L.jsx)(j,{}),(0,L.jsx)(j,{iconOnly:!0})]})})}),(0,L.jsxs)(C,{id:`link`,label:`Ссылка: href`,description:`Когда кнопка ведёт на другой экран, а не выполняет действие. С href кнопка рисуется ссылкой <a> того же вида без подчёркивания: её можно открыть в новой вкладке, диктор читает её как ссылку, а значок стрелки показывает переход. В приложении с роутером onClick отменяет обычный переход и вызывает navigate, а клик с модификатором оставляет браузеру.`,children:[(0,L.jsxs)(x,{code:`import { ForwardIcon } from "@chucky23/design-system/icons"

<Button href="/apps/tasks" tone="neutral" variant="outline">Открыть задачи<ForwardIcon aria-hidden="true" /></Button>
<Button href="/components/tag" tone="neutral" variant="ghost">Метки<ForwardIcon aria-hidden="true" /></Button>`,children:[(0,L.jsxs)(l,{href:`/apps/tasks`,tone:`neutral`,variant:`outline`,children:[`Открыть задачи`,(0,L.jsx)(h,{"aria-hidden":`true`})]}),(0,L.jsxs)(l,{href:`/components/tag`,tone:`neutral`,variant:`ghost`,children:[`Метки`,(0,L.jsx)(h,{"aria-hidden":`true`})]})]}),(0,L.jsx)(x,{title:`Переход через роутер`,code:ce,children:(0,L.jsxs)(l,{href:e,onClick:t,tone:`neutral`,variant:`outline`,children:[`Открыть задачи`,(0,L.jsx)(h,{"aria-hidden":`true`})]})})]}),(0,L.jsx)(C,{id:`full-width`,label:`На всю ширину`,description:`Только в узкой колонке, где кнопки стоят друг под другом: подвал боковой или выдвижной панели. В строке, диалоге, шапке и форме кнопка остаётся по ширине подписи.`,children:(0,L.jsx)(x,{layout:`block`,code:le,gpuiCode:ue,children:(0,L.jsxs)(b,{size:`sm`,className:`w-full max-w-64`,children:[(0,L.jsx)(ee,{children:(0,L.jsx)(y,{children:`Свойства карточки`})}),(0,L.jsx)(v,{children:(0,L.jsx)(g,{children:`Узкая боковая колонка: действия стоят друг под другом на всю ширину.`})}),(0,L.jsx)(_,{children:(0,L.jsxs)(N,{gap:`xs`,className:`w-full`,children:[(0,L.jsx)(l,{fullWidth:!0,children:`Сохранить`}),(0,L.jsx)(l,{tone:`neutral`,variant:`outline`,fullWidth:!0,children:`Отменить`})]})})]})})})]})}function he(){let e=i(),t=r(`/apps/tasks`),[n,a]=(0,I.useState)(`Короткое нажатие — обычное действие, удержание 500 мс — дополнительная команда.`);return(0,L.jsxs)(O,{kind:`component`,route:`/components/button`,description:`Запускает действие: сохранить, создать, отправить. Тон говорит, что за действие, вариант — насколько оно важно на экране. IconButton — то же действие без текста.`,usage:(0,L.jsx)(S,{use:[`Действие с подписью: сохранить, создать, отправить.`,`Главное действие экрана: одна бирюзовая кнопка на экран.`,`Действие без подписи: IconButton с обязательным label.`,`Переход на другой экран в форме кнопки: href рисует ссылку.`],avoid:[{text:`Режим, который остаётся включённым.`,instead:{href:`/components/toggle`,label:`Toggle`}},{text:`Пять и больше действий у одной сущности.`,instead:{href:`/components/dropdown-menu`,label:`DropdownMenu`}}]}),example:(0,L.jsxs)(x,{code:H,gpuiCode:U,children:[(0,L.jsx)(l,{"data-release-state":`button-hover`,children:`Сохранить`}),(0,L.jsx)(l,{"data-release-state":`button-focus`,tone:`neutral`,variant:`outline`,children:`Настроить`}),(0,L.jsx)(l,{tone:`neutral`,variant:`soft`,children:`Экспортировать`}),(0,L.jsx)(l,{tone:`neutral`,variant:`ghost`,children:`Отменить`}),(0,L.jsx)(l,{tone:`danger`,variant:`solid`,children:`Удалить`}),(0,L.jsx)(l,{variant:`link`,children:`Открыть справку`})]}),imports:(0,L.jsx)(E,{from:`@chucky23/design-system/react`,names:[`Button`,`IconButton`]}),api:(0,L.jsx)(k,{items:de}),related:(0,L.jsx)(A,{links:[{href:`/components/button-group`,label:`ButtonGroup`,description:`Стыкует кнопки, IconButton, Input, Select и текстовые сегменты.`},{href:`/components/toggle`,label:`Toggle`,description:`Кнопка с нажатым состоянием.`},{href:`/components/copy-button`,label:`CopyButton`,description:`Копирует текст и подтверждает значком.`},{href:`/components/dropdown-menu`,label:`DropdownMenu`,description:`Меню из кнопки с действиями.`},{href:`/screens/shell`,label:`Действия страницы`,description:`Главное действие экрана живёт в WorkspacePage.actions.`}]}),children:[fe(),pe(n,a),me(t,t=>{t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||(t.preventDefault(),e(`/apps/tasks`))})]})}export{he as default};