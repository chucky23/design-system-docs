import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{A as r,D as i,E as a,M as o,N as s,O as c,T as l,ci as u,j as d,k as f}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Fn as p,Ki as m,Z as h,et as g,mi as _,ni as v,qa as y,vr as b}from"./index-C2krkJy9.js";var x=e(t(),1),S=n();function C(){let[e,t]=(0,x.useState)(!1);return(0,S.jsxs)(v,{kind:`component`,route:`/components/alert-dialog`,description:`Просит подтвердить опасное действие: удаление, сброс, отзыв доступа. Закрывается только кнопкой или Escape, щелчок мимо окна его не закрывает.`,usage:(0,S.jsx)(y,{use:[`Подтверждение необратимого действия: удаление, сброс, отзыв доступа.`,`Выбор, который нельзя закрыть щелчком мимо окна.`],avoid:[{text:`Обычная форма или задача.`,instead:{href:`/components/dialog`,label:`Dialog`}},{text:`Действие, которое можно отменить: удали сразу и предложи отмену в тосте.`,instead:{href:`/components/sonner`,label:`Toaster`}}]}),example:(0,S.jsx)(p,{code:`<AlertDialog>
  <AlertDialogTrigger render={<Button tone="danger" variant="soft" />}>Удалить</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Удалить задачу TASK-128?</AlertDialogTitle>
      <AlertDialogDescription>Задача исчезнет из доски и реестра. Действие нельзя отменить.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Отменить</AlertDialogCancel>
      <AlertDialogAction>Удалить</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

DsAlertDialog::destructive("delete-task", "Удалить задачу TASK-128?")
    .description("Задача исчезнет из доски и реестра. Действие нельзя отменить.")
    .cancel_label("Отменить")
    .confirm_label("Удалить")
    .on_confirm(|_event, _window, _cx| {})
    .mount(restore_focus, window, cx);`,children:(0,S.jsx)(h,{})}),imports:(0,S.jsx)(b,{code:`import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Button } from "@chucky23/design-system/react"`}),api:(0,S.jsx)(g,{items:[{name:`AlertDialog`,props:[{name:`open`,type:`boolean`,description:`Управляемое состояние, вместе с onOpenChange.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние без управления.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Вызывается при открытии и закрытии.`},{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Блокирует страницу под окном и держит фокус внутри.`}]},{name:`AlertDialogTrigger`,props:[{name:`render`,type:`ReactElement`,description:`Элемент-триггер: render={<Button />}. Button не вкладывается в children.`}]},{name:`AlertDialogAction`,props:[{name:`tone`,type:`"primary" | "neutral" | "danger" | "ok" | "warn" | "err" | "info"`,defaultValue:`"danger"`,description:`Смысл кнопки подтверждения, как у Button. Нажатие выполняет действие и закрывает окно.`},{name:`variant`,type:`"solid" | "soft" | "outline" | "ghost" | "link"`,defaultValue:`"solid"`,description:`Вес кнопки, как у Button. По умолчанию сплошная: AlertDialog подтверждает только необратимое действие. Прежний мягкий вид — явный soft. Прежние значения destructive и default работают как алиасы.`}]},{name:`AlertDialogCancel`,props:[{name:`variant`,type:`ButtonProps["variant"]`,defaultValue:`"outline"`,description:`Кнопка отказа. Закрывает окно без действия.`}]},{name:`AlertDialogContent`,props:[{name:`className`,type:`string`,description:`Дополнительные классы окна. Роль alertdialog и ловушка фокуса уже заданы.`}]}]}),related:(0,S.jsx)(_,{links:[{href:`/components/dialog`,label:`Dialog`,description:`Окно с формой, которое закрывается кликом по затемнению.`},{href:`/components/sheet`,label:`Sheet`,description:`Боковая панель для длинной формы.`},{href:`/components/dropdown-menu`,label:`DropdownMenu`,description:`Меню действий, из которого вызывается подтверждение.`}]}),children:[(0,S.jsx)(m,{id:`confirm`,label:`Подтверждение действия`,description:`Приложение удаляет только после AlertDialogAction. Отмена и Escape ничего не меняют.`,children:(0,S.jsx)(p,{code:`<AlertDialog>
  <AlertDialogTrigger render={<Button tone="danger" variant="soft" />}>Удалить задачу</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Удалить задачу?</AlertDialogTitle>
      <AlertDialogDescription>Её не получится вернуть.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Отменить</AlertDialogCancel>
      <AlertDialogAction>Удалить</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,children:(0,S.jsxs)(l,{children:[(0,S.jsx)(s,{render:(0,S.jsx)(u,{tone:`danger`,variant:`soft`}),children:`Удалить задачу`}),(0,S.jsxs)(c,{children:[(0,S.jsxs)(d,{children:[(0,S.jsx)(o,{children:`Удалить задачу?`}),(0,S.jsx)(f,{children:`Её не получится вернуть.`})]}),(0,S.jsxs)(r,{children:[(0,S.jsx)(i,{children:`Отменить`}),(0,S.jsx)(a,{children:`Удалить`})]})]})]})})}),(0,S.jsx)(m,{id:`controlled`,label:`Управляемое открытие`,description:`Меню или строка таблицы открывают окно через состояние, триггер не нужен.`,children:(0,S.jsxs)(p,{code:`import { useState } from "react"

function ArchiveProject() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button tone="neutral" variant="outline" onClick={() => setOpen(true)}>Архивировать</Button>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Архивировать проект?</AlertDialogTitle>
            <AlertDialogDescription>Проект пропадёт из списка, задачи сохранятся.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отменить</AlertDialogCancel>
            <AlertDialogAction tone="primary" variant="solid">Архивировать</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}`,children:[(0,S.jsx)(u,{tone:`neutral`,variant:`outline`,onClick:()=>t(!0),children:`Архивировать`}),(0,S.jsx)(l,{open:e,onOpenChange:t,children:(0,S.jsxs)(c,{children:[(0,S.jsxs)(d,{children:[(0,S.jsx)(o,{children:`Архивировать проект?`}),(0,S.jsx)(f,{children:`Проект пропадёт из списка, задачи сохранятся.`})]}),(0,S.jsxs)(r,{children:[(0,S.jsx)(i,{children:`Отменить`}),(0,S.jsx)(a,{tone:`primary`,variant:`solid`,children:`Архивировать`})]})]})})]})})]})}export{C as default};