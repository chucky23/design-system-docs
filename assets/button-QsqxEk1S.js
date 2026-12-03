import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{s as t,u as n}from"./chunk-QFMPRPBF-DmZ5KIb1.js";import{Ha as r,Ra as i,Wa as a,Wo as o,ei as s,eo as c,ko as l,mo as u,ti as d,ua as f}from"./chunk-PLRC2EL5-D6OI09nE.js";import{cf as p}from"./chunk-3Y56BUBG-DYM-tzLZ.js";import{a as m,o as h,r as g,s as _,t as v}from"./chunk-CRMTNLGF-fC9kxf2t.js";import{$ as y,Ia as b,Ii as x,On as S,Zr as C,ii as w,la as T,li as E,na as D,no as O,qr as k,ro as A,to as j,ur as M}from"./index-BMvIVgUb.js";var N=e(),P=`"primary" | "neutral" | "danger" | "ok" | "warn" | "err" | "info"`,F=[[`primary`,`Главное действие экрана, одно на экран: «Создать задачу», «Сохранить»`],[`neutral`,`Остальные действия: настроить, отменить, экспортировать`],[`danger`,`Опасное действие: удаление и другое необратимое действие. Перед ним спроси подтверждение в AlertDialog`],[`err`,`Действие над ошибкой системы: «Остановить процесс», «Откатить выкладку». Не удаление; в тональном варианте использует мягкую красную заливку, как остальные статусы`],[`ok, warn, info`,`Действие над статусом системы: закрыть инцидент, эскалировать, начать расследование`]],I=[[`solid`,`Главное действие экрана или диалога. С tone="danger" — подтверждение «Удалить» в AlertDialog`],[`outline`,`Второе по важности действие рядом с главным`],[`soft`,`Действие с тоном рядом с другими действиями, не спорит с главным: «Удалить» в строке или меню, «Эскалировать»`],[`ghost`,`Действие в плотной строке, панели инструментов или отмена в подвале диалога`],[`link`,`Переход к справке или подробностям внутри текста`]],L=[[`xs`,`20 px`,`В строке таблицы и на карточке`],[`sm`,`24 px`,`По умолчанию: форма, панель инструментов, подвал`],[`md`,`28 px`,`Главное действие диалога и шапки страницы`]],R=`"solid" | "outline" | "soft" | "ghost" | "link"`,z=`import { Button } from "@chucky23/design-system/react"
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
}`;function B(){let e=n(),B=t(`/apps/tasks`);return(0,N.jsxs)(k,{kind:`component`,route:`/components/button`,description:`Запускает действие: сохранить, создать, отправить. Тон говорит, что за действие, вариант — насколько оно важно на экране. IconButton — то же действие без текста.`,usage:(0,N.jsx)(b,{use:[`Действие с подписью: сохранить, создать, отправить.`,`Главное действие экрана: одна бирюзовая кнопка на экран.`,`Действие без подписи: IconButton с обязательным label.`,`Переход на другой экран в форме кнопки: href рисует ссылку.`],avoid:[{text:`Режим, который остаётся включённым.`,instead:{href:`/components/toggle`,label:`Toggle`}},{text:`Пять и больше действий у одной сущности.`,instead:{href:`/components/dropdown-menu`,label:`DropdownMenu`}}]}),example:(0,N.jsxs)(S,{code:`<Button>Сохранить</Button>
<Button tone="neutral" variant="outline">Настроить</Button>
<Button tone="neutral" variant="soft">Экспортировать</Button>
<Button tone="neutral" variant="ghost">Отменить</Button>
<Button tone="danger" variant="solid">Удалить</Button>
<Button variant="link">Открыть справку</Button>`,gpuiCode:`use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant};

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
    .tone(DsButtonTone::Danger);`,children:[(0,N.jsx)(s,{"data-release-state":`button-hover`,children:`Сохранить`}),(0,N.jsx)(s,{"data-release-state":`button-focus`,tone:`neutral`,variant:`outline`,children:`Настроить`}),(0,N.jsx)(s,{tone:`neutral`,variant:`soft`,children:`Экспортировать`}),(0,N.jsx)(s,{tone:`neutral`,variant:`ghost`,children:`Отменить`}),(0,N.jsx)(s,{tone:`danger`,variant:`solid`,children:`Удалить`}),(0,N.jsx)(s,{variant:`link`,children:`Открыть справку`})]}),imports:(0,N.jsx)(M,{from:`@chucky23/design-system/react`,names:[`Button`,`IconButton`]}),api:(0,N.jsx)(y,{items:[{name:`Button`,props:[{name:`tone`,type:P,defaultValue:`"primary"`,description:`Смысл действия. primary — у solid и soft, у outline, ghost и link по умолчанию neutral.`},{name:`variant`,type:R,defaultValue:`"solid"`,description:`Вес действия.`},{name:`size`,type:`"xs" | "sm" | "md"`,defaultValue:`"sm"`,description:`Высота 20, 24 или 28 px.`},{name:`shortcut`,type:`string`,description:`Сочетание показывается после подписи; с onClick обычная кнопка также привязывает действие. У submit и без onClick это только подсказка.`},{name:`fullWidth`,type:`boolean`,defaultValue:`false`,description:`Ширина контейнера.`},{name:`loading`,type:`boolean | { delay?: number }`,defaultValue:`false`,description:`Spinner перед подписью и блокировка нажатия.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Отключает действие.`},{name:`href`,type:`string`,description:`Ссылочная форма для перехода на другой экран: кнопка рисуется ссылкой <a> того же вида. onClick вызывается до перехода, роутер может отменить его через preventDefault и перейти сам. Атрибуты кнопки и формы — type, form, name, value — ссылке запрещены типами.`},{name:`target`,type:`string`,description:`Окно перехода ссылочной формы, например _blank. Без href не действует.`},{name:`rel`,type:`string`,description:`Отношение ссылочной формы к целевой странице, например noopener. Без href не действует.`},{name:`className`,type:`string`,description:`Место кнопки на экране: отступы снаружи, ширина, место во flex и grid. Высоту, поля и цвет задают size, variant и tone. Остальные атрибуты <button> — type, form, aria-*, onClick — кнопка передаёт элементу.`},{name:`ref`,type:`Ref<HTMLButtonElement | HTMLAnchorElement>`,description:`Ссылка на элемент: фокус, измерение, якорь всплывающего окна. Без href — Ref<HTMLButtonElement> на <button>, с href — Ref<HTMLAnchorElement> на <a>.`}]},{name:`IconButton`,props:[{name:`label`,type:`string`,required:!0,description:`Доступное имя. Пустая строка вызывает ошибку.`},{name:`children`,type:`ReactNode`,required:!0,description:`Один значок из /icons без своего aria-label: имя кнопке даёт label.`},{name:`tone`,type:P,defaultValue:`"neutral"`,description:`Смысл действия.`},{name:`variant`,type:`${R} | "bare"`,defaultValue:`"ghost"`,description:`Вес действия. bare — без рамки и фона, для действия внутри элемента.`},{name:`size`,type:`"xs" | "sm" | "md"`,defaultValue:`"sm"`,description:`Квадрат 20, 24 или 28 px.`},{name:`loading`,type:`boolean | { delay?: number }`,defaultValue:`false`,description:`Spinner вместо значка и блокировка нажатия.`}]}]}),related:(0,N.jsx)(w,{links:[{href:`/components/toggle`,label:`Toggle`,description:`Кнопка с нажатым состоянием.`},{href:`/components/copy-button`,label:`CopyButton`,description:`Копирует текст и подтверждает значком.`},{href:`/components/dropdown-menu`,label:`DropdownMenu`,description:`Меню из кнопки с действиями.`},{href:`/screens/shell`,label:`Действия страницы`,description:`Главное действие экрана живёт в WorkspacePage.actions.`}]}),children:[(0,N.jsx)(x,{id:`variants`,label:`Варианты`,description:`Вариант задаёт вес. Чем важнее действие, тем плотнее кнопка.`,children:(0,N.jsx)(T,{label:`Когда какой вариант`,columns:[{label:`variant`,kind:`name`,width:`18%`},{label:`Когда брать`,kind:`muted`}],rows:I})}),(0,N.jsxs)(x,{id:`sizes`,label:`Размеры`,description:`Размер берут по месту, а не по важности: важность задают тон и вариант.`,children:[(0,N.jsxs)(S,{code:`<Button size="xs" tone="neutral" variant="ghost">Назначить</Button>
<Button size="sm" tone="neutral" variant="outline">Отменить</Button>
<Button size="md">Создать задачу</Button>`,gpuiCode:`use anikin_lab_gpui::design_system::{DsButton, DsButtonTone, DsButtonVariant, DsSize};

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
    .tone(DsButtonTone::Primary);`,children:[(0,N.jsx)(s,{size:`xs`,tone:`neutral`,variant:`ghost`,children:`Назначить`}),(0,N.jsx)(s,{size:`sm`,tone:`neutral`,variant:`outline`,children:`Отменить`}),(0,N.jsx)(s,{size:`md`,children:`Создать задачу`})]}),(0,N.jsx)(T,{label:`Когда какой размер`,columns:[{label:`size`,kind:`name`,width:`18%`},{label:`Высота`,kind:`code`,width:`14%`},{label:`Где`,kind:`muted`}],rows:L})]}),(0,N.jsxs)(x,{id:`tones`,label:`Тона`,description:`Тон говорит, что за действие. Одна главная кнопка primary на экран.`,children:[(0,N.jsx)(T,{label:`Когда какой тон`,columns:[{label:`tone`,kind:`name`,width:`18%`},{label:`Когда брать`,kind:`muted`}],rows:F}),(0,N.jsxs)(S,{title:`Главное, обычное и опасное действие`,code:`<Button>Создать задачу</Button>
<Button tone="neutral" variant="outline">Настроить</Button>
<Button tone="danger" variant="solid">Удалить задачу</Button>`,children:[(0,N.jsx)(s,{children:`Создать задачу`}),(0,N.jsx)(s,{tone:`neutral`,variant:`outline`,children:`Настроить`}),(0,N.jsx)(s,{tone:`danger`,variant:`solid`,children:`Удалить задачу`})]}),(0,N.jsxs)(S,{title:`Действия над статусом системы`,code:`<Button tone="ok" variant="soft">Закрыть инцидент</Button>
<Button tone="warn" variant="soft">Эскалировать</Button>
<Button tone="err" variant="soft">Остановить процесс</Button>
<Button tone="info" variant="soft">Расследовать</Button>`,children:[(0,N.jsx)(s,{tone:`ok`,variant:`soft`,children:`Закрыть инцидент`}),(0,N.jsx)(s,{tone:`warn`,variant:`soft`,children:`Эскалировать`}),(0,N.jsx)(s,{tone:`err`,variant:`soft`,children:`Остановить процесс`}),(0,N.jsx)(s,{tone:`info`,variant:`soft`,children:`Расследовать`})]})]}),(0,N.jsx)(x,{id:`with-icon`,label:`Значок и подпись`,description:`Когда значок помогает быстрее найти действие: «Создать» с плюсом, «Продолжить» со стрелкой. Значок декоративен, имя даёт подпись.`,children:(0,N.jsxs)(S,{code:`import { AddIcon, ForwardIcon, ShareIcon } from "@chucky23/design-system/icons"

<Button><AddIcon aria-hidden="true" />Создать задачу</Button>
<Button tone="neutral" variant="soft">Продолжить<ForwardIcon aria-hidden="true" /></Button>
<Button tone="neutral" variant="soft"><ShareIcon aria-hidden="true" />Отправить</Button>`,children:[(0,N.jsxs)(s,{children:[(0,N.jsx)(f,{"aria-hidden":`true`}),`Создать задачу`]}),(0,N.jsxs)(s,{tone:`neutral`,variant:`soft`,children:[`Продолжить`,(0,N.jsx)(c,{"aria-hidden":`true`})]}),(0,N.jsxs)(s,{tone:`neutral`,variant:`soft`,children:[(0,N.jsx)(l,{"aria-hidden":`true`}),`Отправить`]})]})}),(0,N.jsxs)(x,{id:`shortcuts`,label:`Сочетания клавиш`,description:`Когда действием пользуются часто. Сочетание привязано к действию, если у обычной кнопки есть onClick. У submit и без onClick оно только показывается.`,children:[(0,N.jsx)(S,{title:`Действие по сочетанию`,layout:`stack`,code:`function create() {
  // Здесь приложение создаёт запись.
}

<Button shortcut="Meta+B" onClick={create}>Создать запись</Button>`,children:(0,N.jsx)(j,{})}),(0,N.jsx)(S,{title:`Отправка формы`,layout:`stack`,code:`<Button type="submit" shortcut="Meta+Enter">Сохранить</Button>`,children:(0,N.jsx)(A,{})}),(0,N.jsx)(S,{title:`Только подсказка`,layout:`stack`,code:`<Button tone="neutral" variant="soft" shortcut="Meta+I">Экспортировать</Button>`,children:(0,N.jsx)(O,{})})]}),(0,N.jsx)(x,{id:`icon-button`,label:`IconButton`,description:`Когда места мало и значок понятен без слов: в строке таблицы, в панели инструментов. Подпись обязательна, она становится доступным именем.`,children:(0,N.jsxs)(S,{code:`import { DeleteIcon, DownloadIcon, EditIcon, MoreIcon, WarningIcon } from "@chucky23/design-system/icons"

<IconButton label="Другие действия" size="sm"><MoreIcon /></IconButton>
<IconButton label="Скачать отчёт" size="sm" variant="outline"><DownloadIcon /></IconButton>
<IconButton label="Редактировать" size="sm" tone="primary" variant="soft"><EditIcon /></IconButton>
<IconButton label="Удалить" size="sm" tone="danger" variant="soft"><DeleteIcon /></IconButton>
<IconButton label="Показать предупреждения" size="sm" tone="warn" variant="soft"><WarningIcon /></IconButton>`,gpuiCode:`use anikin_lab_gpui::components::IconName;
use anikin_lab_gpui::design_system::{DsButtonTone, DsButtonVariant, DsIconButton, DsSize};

let settings = DsIconButton::new("settings", IconName::Settings)
    .size(DsSize::Sm)
    .variant(DsButtonVariant::Ghost)
    .accessibility_label("Настройки");
let add = DsIconButton::new("add", IconName::Plus)
    .size(DsSize::Sm)
    .tone(DsButtonTone::Primary)
    .variant(DsButtonVariant::Soft)
    .accessibility_label("Добавить");
let close = DsIconButton::new("close", IconName::Close)
    .size(DsSize::Sm)
    .tone(DsButtonTone::Danger)
    .variant(DsButtonVariant::Soft)
    .accessibility_label("Удалить");`,children:[(0,N.jsx)(d,{label:`Другие действия`,size:`sm`,children:(0,N.jsx)(u,{})}),(0,N.jsx)(d,{label:`Скачать отчёт`,size:`sm`,variant:`outline`,children:(0,N.jsx)(r,{})}),(0,N.jsx)(d,{label:`Редактировать`,size:`sm`,tone:`primary`,variant:`soft`,children:(0,N.jsx)(a,{})}),(0,N.jsx)(d,{label:`Удалить`,size:`sm`,tone:`danger`,variant:`soft`,children:(0,N.jsx)(i,{})}),(0,N.jsx)(d,{label:`Показать предупреждения`,size:`sm`,tone:`warn`,variant:`soft`,children:(0,N.jsx)(o,{})})]})}),(0,N.jsx)(x,{id:`states`,label:`Состояния`,description:`Когда действие сейчас недоступно или ждёт ответа сервера: loading блокирует повторное нажатие.`,children:(0,N.jsxs)(S,{code:`<Button disabled>Сохранить</Button>
<Button tone="neutral" variant="outline" disabled>Настроить</Button>
<Button loading>Сохраняю</Button>
<Button loading={{ delay: 300 }}>Отправляю</Button>`,children:[(0,N.jsx)(s,{"data-release-state":`button-disabled`,disabled:!0,children:`Сохранить`}),(0,N.jsx)(s,{tone:`neutral`,variant:`outline`,disabled:!0,children:`Настроить`}),(0,N.jsx)(s,{"data-release-state":`button-loading`,loading:!0,children:`Сохраняю`}),(0,N.jsx)(s,{loading:{delay:300},children:`Отправляю`})]})}),(0,N.jsx)(x,{id:`retry`,label:`Ошибка и повтор`,description:`Когда запрос может не пройти: ошибка видна рядом, введённое остаётся в поле. Здесь первый запрос падает, второй проходит, фокус остаётся на кнопке.`,children:(0,N.jsx)(S,{code:`import { useState } from "react"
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
}`,children:(0,N.jsxs)(E,{gap:`lg`,children:[(0,N.jsx)(C,{}),(0,N.jsx)(C,{iconOnly:!0})]})})}),(0,N.jsxs)(x,{id:`link`,label:`Ссылка: href`,description:`Когда кнопка ведёт на другой экран, а не выполняет действие. С href кнопка рисуется ссылкой <a> того же вида без подчёркивания: её можно открыть в новой вкладке, диктор читает её как ссылку, а значок стрелки показывает переход. В приложении с роутером onClick отменяет обычный переход и вызывает navigate, а клик с модификатором оставляет браузеру.`,children:[(0,N.jsxs)(S,{code:`import { ForwardIcon } from "@chucky23/design-system/icons"

<Button href="/apps/tasks" tone="neutral" variant="outline">Открыть задачи<ForwardIcon aria-hidden="true" /></Button>
<Button href="/components/tag" tone="neutral" variant="ghost">Метки<ForwardIcon aria-hidden="true" /></Button>`,children:[(0,N.jsxs)(s,{href:`/apps/tasks`,tone:`neutral`,variant:`outline`,children:[`Открыть задачи`,(0,N.jsx)(c,{"aria-hidden":`true`})]}),(0,N.jsxs)(s,{href:`/components/tag`,tone:`neutral`,variant:`ghost`,children:[`Метки`,(0,N.jsx)(c,{"aria-hidden":`true`})]})]}),(0,N.jsx)(S,{title:`Переход через роутер`,code:z,children:(0,N.jsxs)(s,{href:B,onClick:t=>{t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||(t.preventDefault(),e(`/apps/tasks`))},tone:`neutral`,variant:`outline`,children:[`Открыть задачи`,(0,N.jsx)(c,{"aria-hidden":`true`})]})})]}),(0,N.jsx)(x,{id:`full-width`,label:`На всю ширину`,description:`Только в узкой колонке, где кнопки стоят друг под другом: подвал боковой или выдвижной панели. В строке, диалоге, шапке и форме кнопка остаётся по ширине подписи.`,children:(0,N.jsx)(S,{layout:`block`,code:`import { Button, SheetContent, SheetFooter } from "@chucky23/design-system/react"

<SheetContent>
  …
  <SheetFooter>
    <Button fullWidth>Сохранить</Button>
    <Button tone="neutral" variant="outline" fullWidth>Отменить</Button>
  </SheetFooter>
</SheetContent>`,children:(0,N.jsxs)(v,{size:`sm`,className:`w-full max-w-64`,children:[(0,N.jsx)(h,{children:(0,N.jsx)(_,{children:`Свойства карточки`})}),(0,N.jsx)(g,{children:(0,N.jsx)(p,{children:`Узкая боковая колонка: действия стоят друг под другом на всю ширину.`})}),(0,N.jsx)(m,{children:(0,N.jsxs)(D,{gap:`xs`,className:`w-full`,children:[(0,N.jsx)(s,{fullWidth:!0,children:`Сохранить`}),(0,N.jsx)(s,{tone:`neutral`,variant:`outline`,fullWidth:!0,children:`Отменить`})]})})]})})})]})}export{B as default};