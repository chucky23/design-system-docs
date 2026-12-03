import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ia as r,Wo as i,ei as a,ti as o}from"./chunk-PLRC2EL5-D6OI09nE.js";import{L_ as s,_g as c,fC as l,ku as u,o as d,vg as f,xx as p,z as m}from"./chunk-3Y56BUBG-DYM-tzLZ.js";import{A as h,Ii as g,On as _,Xa as v,ga as y,ii as b,la as x,li as S,na as C,ot as w,qr as T,vr as E}from"./index-BMvIVgUb.js";var D=e(t(),1),O=n(),k=[[(0,O.jsx)(v,{children:`Tab`},`tab`),`Везде`,`Обходит доступные действия. Shift+Tab идёт назад`],[(0,O.jsx)(v,{children:`Space`},`space`),`Checkbox`,`Меняет значение`],[(0,O.jsx)(v,{children:`↑ ↓`},`arrows`),`RadioGroup`,`Выбирает вариант`],[(0,O.jsx)(v,{children:`Esc`},`esc`),`Dialog, Sheet, Drawer`,`Закрывает окно и возвращает фокус к кнопке, которая его открыла`],[(0,O.jsx)(v,{children:`Tab`},`tab2`),`Редактор`,`Выпускает фокус к действиям`]],A=[[`Поле`,`Одна видимая подпись. Ошибка и инструкция связаны с полем через aria-describedby, placeholder только дополняет подпись`],[`Окно`,`Dialog, Sheet и Drawer удерживают фокус. Области прокрутки доступны с клавиатуры`],[`Черновик`,`Переход при несохранённой правке требует решения: «Остаться» сохраняет текст, «Отбросить» выполняет переход`],[`Контраст`,`Текстовые цвета держат WCAG AA 4,5:1 на всех слоях и поверх наведения и выбора в обеих темах`],[`Цель указателя`,`Не меньше 24×24 px с учётом зазора до соседних целей`],[`Движение`,(0,O.jsx)(E,{href:`/foundations/motion`,children:`prefers-reduced-motion отключает переходы`},`motion`)]],j=[[`Chromium`,`Проверяется автоматическими сценариями`],[`Playwright WebKit`,`Проверяется автоматическими сценариями. Это не подтверждает Safari, его поддержка не заявлена`],[`Скринридеры`,`Поддержка не заявлена: axe и тесты имён не заменяют настоящее объявление`]];function M(){let[e,t]=(0,D.useState)(0),[n,v]=(0,D.useState)(0),E=l(),[M,N]=(0,D.useState)(``),[P,F]=(0,D.useState)(0),[I,L]=(0,D.useState)(!1),[R,z]=(0,D.useState)(`bold`),[B,V]=(0,D.useState)(null),H=e=>{E.announce(e),N(e),F(e=>e+1)};return(0,O.jsxs)(T,{kind:`guide`,route:`/foundations/accessibility`,description:`Что система гарантирует с клавиатуры и в контрасте и какая поддержка браузеров и скринридеров заявлена.`,related:(0,O.jsx)(b,{links:[{href:`/components/button`,label:`Button и IconButton`,description:`Кнопки с видимой и скрытой подписью.`},{href:`/components/focus-scope`,label:`FocusScope`,description:`Замыкание обхода Tab внутри немодальной области.`},{href:`/foundations/radius`,label:`Скругления и рамки`,description:`Кольцо фокуса.`},{href:`/integrations/milkdown`,label:`Milkdown`,description:`Адаптер редактора, который отпускает Tab.`}]}),children:[(0,O.jsx)(g,{id:`visually-hidden`,label:`Скрытая подпись: VisuallyHidden`,description:`Оставляет текст в дереве доступности без видимых пикселей и места в раскладке. В Button со значком сохраняет компактный вид icon-only и убирает дублирование имени значка. Для отдельной кнопки-иконки с явным aria-label используй IconButton.`,children:(0,O.jsx)(_,{code:`import { Button, IconButton, VisuallyHidden } from "@chucky23/design-system/react"
import { CopyIcon } from "@chucky23/design-system/icons"

<Button tone="neutral" variant="ghost">
  <CopyIcon aria-hidden="true" />
  <VisuallyHidden>Скопировать адрес</VisuallyHidden>
</Button>
<IconButton label="Сохранить">
  <CopyIcon />
</IconButton>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::{div, ParentElement as _};

// Отдельный скрытый узел AccessKit (по умолчанию Role::Label) без видимых пикселей:
let label = DsVisuallyHidden::new("copy-address-label", "Скопировать адрес");

// Кнопка со значком и скрытой подписью без всплывающей подсказки при наведении:
let button = DsIconButton::new("copy-address", IconName::ExternalLink)
    .accessibility_label("Скопировать адрес")
    .show_tooltip(false);

let _row = div().child(button).child(label);`,children:(0,O.jsxs)(S,{align:`center`,children:[(0,O.jsxs)(a,{tone:`neutral`,variant:`ghost`,onClick:()=>t(e=>e+1),children:[(0,O.jsx)(r,{"aria-hidden":`true`}),(0,O.jsx)(p,{children:`Скопировать адрес`})]}),(0,O.jsx)(o,{label:`Сохранить`,variant:`outline`,onClick:()=>v(e=>e+1),children:(0,O.jsx)(r,{})}),e>0&&(0,O.jsxs)(y,{as:`span`,tone:`muted`,role:`status`,children:[`Адрес скопирован (`,e,`)`]}),n>0&&(0,O.jsxs)(y,{as:`span`,tone:`muted`,children:[`Сохранено (`,n,`)`]})]})})}),(0,O.jsx)(g,{id:`accessible-icon`,label:`Смысловой и декоративный значок: AccessibleIcon`,description:`Смысловой значок получает role=img и доступное имя из label, а вложенный SVG скрывается. Без label значок полностью исключён из дерева доступности.`,children:(0,O.jsx)(_,{code:`import { AccessibleIcon } from "@chucky23/design-system/react"
import { CopyIcon, WarningIcon } from "@chucky23/design-system/icons"

<AccessibleIcon label="Предупреждение"><WarningIcon /></AccessibleIcon>
<AccessibleIcon><CopyIcon /></AccessibleIcon>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsAccessibleIcon, IconName};

let meaningful = DsAccessibleIcon::meaningful("warn-icon", IconName::CircleX, "Предупреждение");
let decorative = DsAccessibleIcon::decorative("copy-icon", IconName::ExternalLink);`,children:(0,O.jsxs)(S,{align:`center`,gap:`lg`,children:[(0,O.jsxs)(S,{align:`center`,gap:`sm`,children:[(0,O.jsx)(d,{label:`Предупреждение`,children:(0,O.jsx)(i,{})}),(0,O.jsx)(y,{as:`span`,tone:`muted`,children:`Смысловой значок`})]}),(0,O.jsxs)(S,{align:`center`,gap:`sm`,children:[(0,O.jsx)(d,{children:(0,O.jsx)(r,{})}),(0,O.jsx)(y,{as:`span`,tone:`muted`,children:`Декоративный значок`})]})]})})}),(0,O.jsx)(g,{id:`live-region`,label:`Живые объявления: LiveRegion и Announcer`,description:`Последовательно обновляет статус в дереве доступности и поддерживает повтор одинаковых сообщений. В GPUI узел публикует AccessKit Role::Status / Role::Alert с флагом Live.`,children:(0,O.jsx)(_,{fragment:!0,code:`import { Announcer, Button, LiveRegion, useAnnouncer } from "@chucky23/design-system/react"

const announcer = useAnnouncer()

<Button tone="neutral" variant="outline" onClick={() => announcer.announce("Сохранено A")}>
  Сохранено A
</Button>
<Button tone="neutral" variant="outline" onClick={() => announcer.announce("Сохранено B")}>
  Сохранено B
</Button>
<LiveRegion politeness={announcer.politeness}>{announcer.message}</LiveRegion>
<Announcer message={announcer.message} />`,gpuiCode:`use anikin_lab_gpui::prelude::{DsAnnouncer, DsLivePoliteness, DsLiveRegion};

let mut announcer = DsAnnouncer::new("save-live");
announcer.announce("Сохранено A");
announcer.announce("Сохранено B");
let _hidden_region = announcer.render_region();
let _urgent = DsLiveRegion::new("alert-live", "Ошибка синхронизации")
    .politeness(DsLivePoliteness::Assertive);`,children:(0,O.jsxs)(C,{gap:`sm`,children:[(0,O.jsxs)(S,{align:`center`,children:[(0,O.jsx)(a,{tone:`neutral`,variant:`outline`,onClick:()=>H(`Сохранено A`),children:`Объявить «Сохранено A»`}),(0,O.jsx)(a,{tone:`neutral`,variant:`outline`,onClick:()=>H(`Сохранено B`),children:`Объявить «Сохранено B»`}),(0,O.jsx)(y,{as:`span`,tone:`muted`,children:E.message?`Последнее объявление: ${E.message}`:`Нажми кнопку, чтобы обновить живую область.`})]}),(0,O.jsx)(u,{"data-testid":`docs-live-region`,politeness:E.politeness,children:E.message}),(0,O.jsx)(m,{"data-testid":`docs-announcer`,message:M,announceKey:P})]})})}),(0,O.jsx)(g,{id:`skip-link`,label:`Пропуск навигации: SkipLink`,description:`В покое скрыт и не занимает места, появляется поверх области при клавиатурном фокусе и переводит фокус мимо навигации прямо в целевой контейнер.`,children:(0,O.jsx)(_,{code:`import { SkipLink } from "@chucky23/design-system/react"

<SkipLink href="#main-demo">Перейти к содержимому</SkipLink>
<nav>…</nav>
<main id="main-demo" tabIndex={-1}>Основное содержимое</main>`,gpuiCode:`use anikin_lab_gpui::prelude::DsSkipLink;
use gpui::{div, App, InteractiveElement as _, ParentElement as _};

fn build_skip(cx: &mut App) -> impl gpui::IntoElement {
    let main_focus = cx.focus_handle();
    div()
        .child(DsSkipLink::new("skip-to-main", "Перейти к содержимому", &main_focus))
        .child(div().id("main").track_focus(&main_focus).child("Основное содержимое"))
}`,children:(0,O.jsx)(w,{surface:`card`,padding:`md`,className:`relative`,children:(0,O.jsxs)(C,{gap:`sm`,children:[(0,O.jsx)(s,{href:`#skip-demo-target`,children:`Перейти к основному содержимому примера`}),(0,O.jsxs)(S,{align:`center`,children:[(0,O.jsx)(a,{tone:`neutral`,variant:`ghost`,children:`Пункт навигации 1`}),(0,O.jsx)(a,{tone:`neutral`,variant:`ghost`,children:`Пункт навигации 2`})]}),(0,O.jsx)(w,{id:`skip-demo-target`,surface:`background`,padding:`sm`,tabIndex:-1,onFocus:()=>L(!0),children:(0,O.jsx)(y,{tone:I?`strong`:`muted`,children:I?`Фокус перенесён прямо в целевую область.`:`Нажми Tab до ссылки пропуска и Enter, чтобы перепрыгнуть навигацию.`})})]})})})}),(0,O.jsx)(g,{id:`roving-focus`,label:`Клавиатурная навигация группы: RovingFocus`,description:`Общая группа roving tabindex: одна остановка Tab на весь ряд или колонку, стрелки вдоль оси, Home/End и автоматический пропуск отключённых элементов.`,children:(0,O.jsx)(_,{code:`import { RovingFocus, RovingFocusItem } from "@chucky23/design-system/react"

<RovingFocus aria-label="Форматирование">
  <RovingFocusItem itemId="bold">Жирный</RovingFocusItem>
  <RovingFocusItem itemId="italic" disabled>Курсив</RovingFocusItem>
  <RovingFocusItem itemId="code">Код</RovingFocusItem>
</RovingFocus>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsRovingFocus, DsRovingFocusItem, DsRovingFocusOrientation};

let toolbar = DsRovingFocus::new("tools", DsRovingFocusOrientation::Horizontal, |_key, _, _| {})
    .accessibility_label("Форматирование")
    .item(DsRovingFocusItem::new("bold", "Жирный"))
    .item(DsRovingFocusItem::new("italic", "Курсив").disabled(true))
    .item(DsRovingFocusItem::new("code", "Код"));`,children:(0,O.jsxs)(C,{gap:`sm`,children:[(0,O.jsxs)(c,{"aria-label":`Форматирование`,activeId:R,onActiveIdChange:z,children:[(0,O.jsx)(f,{itemId:`bold`,onClick:()=>V(`Жирный`),children:`Жирный`}),(0,O.jsx)(f,{itemId:`italic`,disabled:!0,onClick:()=>V(`Курсив`),children:`Курсив`}),(0,O.jsx)(f,{itemId:`code`,onClick:()=>V(`Код`),children:`Код`}),(0,O.jsx)(f,{itemId:`link`,onClick:()=>V(`Ссылка`),children:`Ссылка`})]}),(0,O.jsxs)(y,{tone:`muted`,children:[`Остановка Tab: `,R,B?` · Активировано: ${B}`:``]})]})})}),(0,O.jsx)(g,{id:`keyboard`,label:`Клавиатура`,description:`Сверься с таблицей, когда проверяешь экран без мыши.`,children:(0,O.jsx)(x,{label:`Клавиши`,columns:[{label:`Клавиша`,width:`14%`},{label:`Где`,width:`26%`},{label:`Что делает`,kind:`muted`}],rows:k})}),(0,O.jsx)(g,{id:`contract`,label:`Что держит пакет`,description:`Это пакет делает сам. Твоя часть — подписи, порядок фокуса и тексты на экране.`,children:(0,O.jsx)(x,{label:`Контракт доступности`,columns:[{label:`Что`,width:`22%`},{label:`Правило`,kind:`muted`}],rows:A})}),(0,O.jsx)(g,{id:`providers`,label:`Провайдеры темы, контраста и движения`,description:`AnikinLabProvider / ThemeProvider распространяет тему в открытые меню и диалоги. HighContrastMode (хук useHighContrast) связывает настройку с prefers-contrast: more и усиливает текст, рамки и фокусное кольцо на всех слоях. ReducedMotionProvider (хук useReducedMotion) объединяет CSS и JS-анимации.`,children:(0,O.jsx)(_,{layout:`block`,title:`Синхронное переключение темы, повышенного контраста и сокращённого движения`,children:(0,O.jsx)(h,{})})}),(0,O.jsx)(g,{id:`support`,label:`Поддержка`,description:`Заявлено только то, что подтверждено.`,children:(0,O.jsx)(x,{label:`Поддержка браузеров и скринридеров`,columns:[{label:`Среда`,width:`28%`},{label:`Состояние`,kind:`muted`}],rows:j})})]})}export{M as default};