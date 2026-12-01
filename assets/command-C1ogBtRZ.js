import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Yr as r}from"./chunk-PZGEDZXQ-BBVudHcp.js";import{B as i,F as a,I as o,L as s,P as c,R as l,z as u}from"./chunk-PNR53676-Q3LnnfBI.js";import{$ as d,Es as f,Fa as p,Fi as m,Ht as h,Kr as g,On as _,Ut as v,lr as y,ri as b}from"./index-anwOiMyD.js";var x=e(t(),1),S=n(),C=[{id:`TASK-4211`,title:`Разобрать дубли уведомлений`},{id:`TASK-4198`,title:`Ускорить экспорт отчёта`},{id:`TASK-4175`,title:`Перенести настройки доступа`}];function w(){let[e,t]=(0,x.useState)(null),n=()=>t(null);return(0,S.jsxs)(g,{kind:`component`,route:`/components/command`,description:`Низкоуровневый композитный примитив палитры команд на cmdk: сам задаёшь группы, пункты, подвал и режимы в потоке страницы или в окне CommandDialog. Готовые пресеты поверх того же визуального языка живут на странице CommandPalette.`,usage:(0,S.jsx)(p,{use:[`Собственная композиция команд, групп, фильтров и режимов (commands / goto) по ⌘K или ⌘P.`,`Поиск среди десятков действий или сущностей с произвольной разметкой строк.`],avoid:[{text:`Готовый data-driven пресет команд, файлов или MRU-переключения с нечётким поиском и подсветкой совпадений.`,instead:{href:`/components/palettes`,label:`CommandPalette и пресеты`}},{text:`Пять–десять действий у одной кнопки.`,instead:{href:`/components/dropdown-menu`,label:`DropdownMenu`}},{text:`Выбор значения поля формы.`,instead:{href:`/components/select`,label:`Select`}}]}),example:(0,S.jsx)(_,{layout:`block`,code:`<Command label="Поиск команд">
  <CommandInput placeholder="Команда…" />
  <CommandList>
    <CommandEmpty />
    <CommandGroup heading="Действия">
      <CommandItem shortcut="Meta+N">Новая задача</CommandItem>
      <CommandItem shortcut="Meta+K">Поиск</CommandItem>
      <CommandItem>Архив<CommandShortcut keys="Shift+Meta+A" /></CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Навигация">
      <CommandItem>Доска</CommandItem>
      <CommandItem>Настройки</CommandItem>
    </CommandGroup>
  </CommandList>
  <CommandFooter />
</Command>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let palette = DsCommand::new("command-palette")
    .placeholder("Команда…")
    .empty_text("Ничего не найдено")
    .group(
        DsCommandGroup::new("actions", "Действия")
            .item(DsCommandItem::new("new-task", "Новая задача").shortcut("⌘N"))
            .item(DsCommandItem::new("search", "Поиск").shortcut("⌘K")),
    )
    .group(
        DsCommandGroup::new("nav", "Навигация")
            .item(DsCommandItem::new("board", "Доска"))
            .item(DsCommandItem::new("settings", "Настройки")),
    )
    .on_select(|id, _window, _cx| {
        let _ = id;
    });`,children:(0,S.jsx)(v,{})}),imports:(0,S.jsx)(y,{code:`import { Command, CommandDialog, CommandEmpty, CommandFooter, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut, type CommandPaletteMode } from "@chucky23/design-system/extended/command"
import { Button, EntityId } from "@chucky23/design-system/react"`}),api:(0,S.jsx)(d,{items:[{name:`Command`,props:[{name:`label`,type:`string`,description:`Имя поля поиска, если у CommandInput нет своего aria-label. Назови, что ищет палитра: «Поиск команд».`}]},{name:`CommandInput`,props:[{name:`aria-label`,type:`string`,defaultValue:`Command.label или "Поиск"`,description:`Имя поля. Важнее Command.label, а aria-labelledby важнее обоих.`}]},{name:`CommandGroup`,props:[{name:`heading`,type:`string`,description:`Заголовок группы.`}]},{name:`CommandItem`,props:[{name:`onSelect`,type:`(value: string) => void`,description:`Вызывается по Enter или клику.`},{name:`shortcut`,type:`string`,description:`Сочетание в формате aria-keyshortcuts: показывается справа через KeyHint. Клавишу палитра не слушает.`},{name:`disabled`,type:`boolean`,defaultValue:`false`,description:`Пункт недоступен.`}]},{name:`CommandShortcut`,props:[{name:`keys`,type:`string`,description:`Сочетание для ручной разметки. Без keys выводит children как есть.`}]},{name:`CommandFooter`,props:[{name:`children`,type:`ReactNode`,defaultValue:`«↑↓ выбрать · ↵ выполнить · esc закрыть»`,description:`Строка подсказок под списком, скрыта от скринридера.`}]},{name:`CommandDialog`,props:[{name:`open, onOpenChange`,type:`boolean, (open: boolean) => void`,description:`Управляемое состояние окна.`},{name:`label`,type:`string`,defaultValue:`"Командная палитра"`,description:`Имя окна и скрытый заголовок. В режиме goto по умолчанию «Переход».`},{name:`mode`,type:`CommandPaletteMode`,defaultValue:`"commands"`,description:`commands — команды с приглашением «>», goto — переход к сущности без приглашения.`},{name:`onModeChange`,type:`(mode: CommandPaletteMode) => void`,description:`В режиме goto вызывается с "commands", когда первым символом набран «>»; символ снимается с поля.`}]}]}),related:(0,S.jsx)(b,{links:[{href:`/components/palettes`,label:`CommandPalette`,description:`Готовые data-driven пресеты палитр поверх того же визуального языка.`},{href:`/components/key-hint`,label:`KeyHint`,description:`Сочетания справа от пунктов.`},{href:`/components/dialog`,label:`Dialog`,description:`Окно, на котором строится CommandDialog.`},{href:`/components/dropdown-menu`,label:`DropdownMenu`,description:`Короткий список действий без поиска.`}]}),children:[(0,S.jsx)(m,{id:`dialog`,label:`Палитра в окне`,description:`Когда палитра вызывается с любого экрана. Сочетание открытия, например ⌘K, назначает приложение. Окно закрывается по Escape и после выбора пункта.`,children:(0,S.jsx)(_,{code:`import { useState } from "react"

function CommandPalette() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Открыть палитру</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Введи команду…" />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading="Действия">
            <CommandItem onSelect={() => setOpen(false)}>Создать документ</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>Открыть проект</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}`,children:(0,S.jsx)(h,{})})}),(0,S.jsx)(m,{id:`goto`,label:`Переход к задаче`,description:`Когда нужно быстро открыть задачу по номеру или названию: режим goto, обычно по ⌘P. Набери «>» в пустом поле, чтобы перейти к командам.`,children:(0,S.jsxs)(_,{code:`import { useState } from "react"

type Task = { id: string; title: string }

function GotoTask({ tasks, openTask }: { tasks: Task[]; openTask: (id: string) => void }) {
  const [mode, setMode] = useState<CommandPaletteMode | null>(null)
  const close = () => setMode(null)
  return (
    <>
      <Button tone="neutral" variant="outline" onClick={() => setMode("goto")}>Перейти к задаче</Button>
      <CommandDialog open={mode !== null} onOpenChange={(open) => { if (!open) close() }} mode={mode ?? "goto"} onModeChange={setMode}>
        <CommandInput />
        <CommandList>
          <CommandEmpty>Ничего не найдено</CommandEmpty>
          {mode === "commands" ? (
            <CommandGroup heading="Команды">
              <CommandItem shortcut="Meta+N" onSelect={close}>Новая задача</CommandItem>
            </CommandGroup>
          ) : (
            <CommandGroup heading="Задачи">
              {tasks.map((task) => (
                <CommandItem key={task.id} value={\`\${task.id} \${task.title}\`} onSelect={() => openTask(task.id)}>
                  <EntityId>{task.id}</EntityId> {task.title}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
        <CommandFooter />
      </CommandDialog>
    </>
  )
}`,children:[(0,S.jsx)(r,{tone:`neutral`,variant:`outline`,onClick:()=>t(`goto`),children:`Перейти к задаче`}),(0,S.jsxs)(c,{open:e!==null,onOpenChange:e=>{e||n()},mode:e??`goto`,onModeChange:t,children:[(0,S.jsx)(l,{}),(0,S.jsxs)(i,{children:[(0,S.jsx)(a,{children:`Ничего не найдено`}),e===`commands`?(0,S.jsxs)(s,{heading:`Команды`,children:[(0,S.jsx)(u,{shortcut:`Meta+N`,onSelect:n,children:`Новая задача`}),(0,S.jsx)(u,{shortcut:`Meta+J`,onSelect:n,children:`Показать нижний док`})]}):(0,S.jsx)(s,{heading:`Задачи`,children:C.map(e=>(0,S.jsxs)(u,{value:`${e.id} ${e.title}`,onSelect:n,children:[(0,S.jsx)(f,{children:e.id}),` `,e.title]},e.id))})]}),(0,S.jsx)(o,{})]})]})})]})}export{w as default};