import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ca as r,Si as i,ci as a,xi as o}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{rv as s,sl as c}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as l,Fn as u,Ki as d,bi as f,et as p,fa as m,mi as h,ni as g,qa as _,vr as v,wr as y,ya as b,yi as x}from"./index-C9Nott8Z.js";var S=e(t(),1),C=n(),w=[`Meta+Enter`,`Shift+Meta+Enter`,`Control+Tab`,`Alt+ArrowUp`,`Escape`,`Backspace`,`Space`,`S`];function T(){let[e,t]=(0,S.useState)(`Нажми кнопку или сочетание внутри области.`);return(0,C.jsxs)(g,{kind:`component`,route:`/components/key-hint`,description:`Показывает клавиши рядом с действием или в справке. По умолчанию использует обозначения macOS.`,usage:(0,C.jsx)(_,{use:[`Сочетание клавиш рядом с действием, которое приложение уже привязало.`,`Сочетание в тексте справки или в подвале палитры.`],avoid:[{text:`Кнопка с сочетанием: проп shortcut сам показывает подсказку и привязывает действие.`,instead:{href:`/components/button`,label:`Button`}},{text:`Привязка клавиши: KeyHint её не слушает, нужен useShortcut.`}]}),example:(0,C.jsxs)(u,{code:`<KeyHint keys="Meta+K" />
<KeyHint keys="Shift+Meta+Enter" variant="outline" />
<KeyHint keys="Meta+K Control+K" variant="outline" />
<KeyHint keys="Secondary+K Secondary+S" platform="other" sequence />`,children:[(0,C.jsx)(o,{keys:`Meta+K`}),(0,C.jsx)(o,{keys:`Shift+Meta+Enter`,variant:`outline`}),(0,C.jsx)(o,{keys:`Meta+K Control+K`,variant:`outline`}),(0,C.jsx)(o,{keys:`Secondary+K Secondary+S`,platform:`other`,sequence:!0})]}),imports:(0,C.jsx)(v,{from:`@chucky23/design-system/react`,names:[`KeyHint`,`KeyHintMessagesProvider`,`formatKeyShortcut`,`useShortcut`,`useShortcuts`,`useKeyChord`,`usePendingShortcut`,`ShortcutScope`,`parseShortcut`,`HotkeyInput`,`ShortcutRecorder`,`Button`,`Textarea`]}),api:(0,C.jsx)(p,{items:[{name:`KeyHint`,props:[{name:`keys`,type:`string`,required:!0,description:`Сочетание в формате aria-keyshortcuts. Для отображения Secondary означает Command на macOS и Control при platform="other".`},{name:`platform`,type:`"macos" | "other"`,defaultValue:`"macos"`,description:`При "other" модификаторы отображаются словами, например Ctrl+S.`},{name:`sequence`,type:`boolean`,defaultValue:`false`,description:`Сочетания через пробел показываются как шаги последовательности. По умолчанию они показываются как альтернативы.`},{name:`variant`,type:`"plain" | "outline"`,defaultValue:`"plain"`,description:`plain без рамки, outline с рамкой 1 px и высотой 16 px.`},{name:`messages`,type:`KeyHintMessagesInput`,description:`Слова для скринридера поверх KeyHintMessagesProvider.`}]},{name:`KeyHintMessagesProvider`,props:[{name:`messages`,type:`{ modifiers?, keys?, or?, then? }`,required:!0,description:`Названия модификаторов и клавиш, слова «или» и «затем» на языке приложения. Ставится один раз в корне.`}]},{name:`formatKeyShortcut(keys, options)`,props:[{name:`keys`,type:`string`,required:!0,description:`Клавиши для отображения строкой, например ⇧⌘↵.`},{name:`options`,type:`{ platform?, sequence? }`,description:`Те же параметры отображения, что у KeyHint.`}]},{name:`useShortcut(shortcut, handler, options)`,props:[{name:`shortcut`,type:`string | undefined`,required:!0,description:`Сочетание в формате aria-keyshortcuts.`},{name:`handler`,type:`(event: KeyboardEvent) => void`,required:!0,description:`Действие по сочетанию.`},{name:`options.allowInInput`,type:`boolean`,defaultValue:`false`,description:`Срабатывать, пока фокус в поле ввода.`},{name:`options.priority`,type:`number`,defaultValue:`0`,description:`Порядок при конфликте: главная кнопка экрана 1.`},{name:`options.enabled`,type:`boolean`,defaultValue:`true`,description:`Временно выключает сочетание.`},{name:`options.element`,type:`RefObject<HTMLElement | null>`,description:`Элемент действия: по нему реестр понимает, видно ли действие и в какой области оно стоит.`}]},{name:`useKeyChord(sequence, handler, options)`,props:[{name:`sequence`,type:`string | undefined`,required:!0,description:`Последовательность шагов через пробел, например Meta+K Meta+S.`},{name:`handler`,type:`(event: KeyboardEvent) => void`,required:!0,description:`Вызывается один раз после завершения всей последовательности.`},{name:`options.timeoutMs`,type:`number`,defaultValue:`1500`,description:`Время ожидания следующего нажатия аккорда (мс).`},{name:`options.element`,type:`RefObject<HTMLElement | null>`,description:`Элемент внутри ShortcutScope для привязки аккорда к области.`}]},{name:`usePendingShortcut(options)`,props:[{name:`options.element`,type:`RefObject<HTMLElement | null>`,description:`Возвращает активный незавершённый префикс аккорда в текущей ShortcutScope либо null.`}]},{name:`useShortcuts(bindings)`,props:[{name:`bindings`,type:`{ shortcut, handler, allowInInput? }[]`,required:!0,description:`Несколько сочетаний одним вызовом.`}]},{name:`ShortcutScope`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Область: форма внутри перехватывает сочетание, пока фокус в ней.`}]},{name:`parseShortcut(shortcut)`,props:[{name:`shortcut`,type:`string`,required:!0,description:`Разбирает запись aria-keyshortcuts в список нормализованных сочетаний.`}]},{name:`HotkeyInput / ShortcutRecorder`,props:[{name:`value / defaultValue`,type:`string | null`,description:`Записанное сочетание в формате aria-keyshortcuts или null.`},{name:`onChange`,type:`(shortcut: string | null) => void`,description:`Вызывается один раз при записи или очистке сочетания.`},{name:`label`,type:`string`,defaultValue:`"Сочетание клавиш"`,description:`Доступное имя рекордера. Во время записи команды приложения не срабатывают, Escape сохраняет значение, Delete очищает.`}]}]}),related:(0,C.jsx)(h,{links:[{href:`/components/button`,label:`Button`,description:`Проп shortcut показывает сочетание после подписи.`},{href:`/components/tooltip`,label:`Tooltip`,description:`TooltipContent shortcut выводит сочетание в подсказке.`},{href:`/components/dropdown-menu`,label:`DropdownMenu`,description:`Сочетание справа в пункте меню.`},{href:`/components/command`,label:`Command`,description:`Сочетания справа в пунктах палитры.`}]}),children:[(0,C.jsx)(d,{id:`format`,label:`Запись сочетания`,description:`Сверься с таблицей, когда пишешь keys: модификаторы выводятся в порядке ⌃⌥⇧⌘ независимо от записи, одиночная буква становится заглавной.`,children:(0,C.jsx)(b,{label:`Запись и результат`,columns:[{label:`keys`,kind:`name`},{label:`KeyHint`},{label:`formatKeyShortcut`,kind:`code`}],rows:w.map(e=>[e,(0,C.jsx)(o,{keys:e,variant:`outline`},e),i(e)])})}),(0,C.jsx)(d,{id:`button`,label:`Сочетание в кнопке`,description:`Когда сочетание запускает кнопку: Button со shortcut и onClick показывает подсказку и регистрирует сочетание сам.`,children:(0,C.jsx)(u,{fragment:!0,code:`<ShortcutScope>
  <Button shortcut="Meta+Enter" onClick={send}>Отправить</Button>
  <Button tone="neutral" variant="ghost" shortcut="Escape" onClick={cancel}>Отменить</Button>
</ShortcutScope>`,children:(0,C.jsx)(r,{children:(0,C.jsxs)(m,{gap:`sm`,className:`items-center`,children:[(0,C.jsxs)(x,{gap:`sm`,align:`center`,children:[(0,C.jsx)(a,{shortcut:`Meta+Enter`,onClick:()=>t(`Выполнено: «Отправить» (⌘↵)`),children:`Отправить`}),(0,C.jsx)(a,{tone:`neutral`,variant:`ghost`,shortcut:`Escape`,onClick:()=>t(`Выполнено: «Отменить» (Esc)`),children:`Отменить`})]}),(0,C.jsx)(l,{tone:`muted`,role:`status`,children:e})]})})})}),(0,C.jsx)(d,{id:`recorder`,label:`Запись сочетания`,description:`HotkeyInput и ShortcutRecorder захватывают одно сочетание, изолируют запись в ShortcutScope, сохраняют значение по Escape и очищают по Delete.`,children:(0,C.jsxs)(u,{layout:`stack`,code:`<HotkeyInput label="Палитра команд" defaultValue="Meta+K" />
<ShortcutRecorder label="Быстрый переход" defaultValue="Meta+P" />`,children:[(0,C.jsx)(c,{label:`Палитра команд`,defaultValue:`Meta+K`}),(0,C.jsx)(s,{label:`Быстрый переход`,defaultValue:`Meta+P`})]})}),(0,C.jsx)(d,{id:`registry`,label:`Реестр сочетаний и контекстные области`,description:`Когда сочетаний много или одно и то же нужно разным областям экрана. В обеих областях ниже зарегистрировано Shift+Meta+H: срабатывает только область с фокусом.`,children:(0,C.jsx)(u,{layout:`block`,code:`import { useRef, useState } from "react"
import { Button, ShortcutScope, useShortcut } from "@chucky23/design-system/react"

function ScopedHotkeys() {
  const firstRef = useRef<HTMLButtonElement>(null)
  const secondRef = useRef<HTMLButtonElement>(null)
  const [first, setFirst] = useState(0)
  const [second, setSecond] = useState(0)

  useShortcut("Shift+Meta+H", () => setFirst((c) => c + 1), { element: firstRef })
  useShortcut("Shift+Meta+H", () => setSecond((c) => c + 1), { element: secondRef })

  return (
    <>
      <ShortcutScope><Button ref={firstRef}>Область 1 ({first})</Button></ShortcutScope>
      <ShortcutScope><Button ref={secondRef}>Область 2 ({second})</Button></ShortcutScope>
    </>
  )
}`,gpuiCode:`use gpui::{actions, KeyBinding, InteractiveElement as _};

actions!(interaction_keys, [TriggerScopeAction]);
cx.bind_keys([
    KeyBinding::new("cmd-shift-h", TriggerScopeAction, Some("ScopeOne")),
    KeyBinding::new("cmd-shift-h", TriggerScopeAction, Some("ScopeTwo")),
]);
// div().key_context("ScopeOne").track_focus(&focus_one).on_action(cx.listener(...))`,children:(0,C.jsx)(f,{})})}),(0,C.jsx)(d,{id:`key-chord`,label:`Последовательные аккорды: KeyChord`,description:`Нажми ⌘K в активной области: появится индикатор первого нажатия, действие «Сохранить всё» ещё не запущено. Второе нажатие ⌘S завершает аккорд и скрывает индикатор.`,children:(0,C.jsx)(u,{layout:`block`,code:`import { useRef, useState } from "react"
import { Button, KeyHint, ShortcutScope, useKeyChord, usePendingShortcut } from "@chucky23/design-system/react"

function SaveAllChord() {
  const anchorRef = useRef<HTMLButtonElement>(null)
  const [saved, setSaved] = useState(0)
  const pending = usePendingShortcut({ element: anchorRef })

  useKeyChord("Meta+K Meta+S", () => setSaved((c) => c + 1), {
    element: anchorRef,
  })

  return (
    <ShortcutScope>
      <Button ref={anchorRef}>Активировать область</Button>
      {pending && <KeyHint keys={pending} sequence variant="outline" />}
      <output>Сохранено: {saved}</output>
    </ShortcutScope>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{DsKbd, format_pending_keystrokes};
use gpui::{actions, KeyBinding};

actions!(interaction_keys, [SaveAll]);
cx.bind_keys([KeyBinding::new("cmd-k cmd-s", SaveAll, Some("InteractionKeys"))]);
// Индикатор незавершённого нажатия из Window::pending_input_keystrokes():
let _pending_text = format_pending_keystrokes(window);
let _pending_kbd = DsKbd::from_pending_keystrokes(window);`,children:(0,C.jsx)(y,{})})})]})}export{T as default};