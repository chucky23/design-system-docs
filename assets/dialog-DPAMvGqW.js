import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{B as r,G as i,H as a,J as o,K as s,U as c,V as l,W as u,X as d,Y as f,_i as p,ar as m,ei as h,gi as g,hi as _,vi as v}from"./chunk-PLRC2EL5-DIH1aFnN.js";import{Av as y}from"./chunk-HD3TX2QJ-DTRnA4Ze.js";import{S as b}from"./chunk-EEHSPOQ6-C2OXzVUD.js";import{$ as x,Ia as S,Ii as C,On as w,ai as T,cn as E,dn as D,ii as O,ln as k,qr as A,sn as j,ss as M,un as N,ur as P}from"./index-Cyz_5SF4.js";var F=e(t(),1),I=n(),L=`Назови инцидент: без названия дежурный не найдёт его в очереди.`,R=`use anikin_lab_gpui::design_system::{DsDialog, DsDialogHost};

let dialog = DsDialog::new("create-incident", "Создать инцидент")
    .description("Инцидент получит номер и попадёт в очередь дежурного.")
    .cancel_label("Отменить")
    .confirm_label("Создать")
    .on_confirm(|_event, _window, _cx| {
        // Выполни подтверждённое действие.
    });

DsDialogHost::mount(dialog, restore_focus, window, cx);`,z=`import { useState } from "react"

function CreateIncident() {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("Таймаут шлюза API")
  const [error, setError] = useState<string>()
  const create = () => {
    if (!title.trim()) {
      setError("Назови инцидент: без названия дежурный не найдёт его в очереди.")
      return
    }
    setOpen(false)
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Создать инцидент</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Создать инцидент</DialogTitle>
          <DialogDescription>Инцидент получит номер и попадёт в очередь дежурного.</DialogDescription>
        </DialogHeader>
        <FieldRecipe label="Название" htmlFor="incident-title" error={error}>
          <Input id="incident-title" value={title} onChange={(event) => { setTitle(event.target.value); setError(undefined) }} />
        </FieldRecipe>
        <DialogFooter>
          <DialogClose render={<Button tone="neutral" variant="outline" />}>Отменить</DialogClose>
          <Button onClick={create}>Создать</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,B=`import { useState, type FormEvent } from "react"

function RenameProject() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("Платформа")
  const [error, setError] = useState<string>()
  const rename = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) {
      setError("Введи имя проекта: пустое имя участники не увидят в списке.")
      return
    }
    setOpen(false)
  }
  return (
    <>
      <Button tone="neutral" variant="outline" onClick={() => setOpen(true)}>Переименовать</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <form className="contents" onSubmit={rename} noValidate>
            <DialogHeader>
              <DialogTitle>Переименовать проект</DialogTitle>
              <DialogDescription>Новое имя увидят все участники.</DialogDescription>
            </DialogHeader>
            <FieldRecipe label="Имя проекта" htmlFor="project-name" error={error}>
              <Input id="project-name" value={name} onChange={(event) => { setName(event.target.value); setError(undefined) }} />
            </FieldRecipe>
            <DialogFooter><Button type="submit">Сохранить</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}`,V=`import { SubsectionHeader, Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

function IntegrationSettingsDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Настройки интеграции</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Настройки интеграции</DialogTitle>
          <DialogDescription>Подключение и ограничения для запуска агента.</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="limits">
          <DialogSubheader>
            <TabsList>
              <TabsTrigger value="limits">Ограничения</TabsTrigger>
              <TabsTrigger value="secrets">Секреты</TabsTrigger>
            </TabsList>
          </DialogSubheader>
          <DialogBody>
            <TabsContent value="limits">
              <SubsectionHeader title="Лимиты запуска" description="Ограничения на один запуск." />
              <FieldRecipe label="Лимит ходов" optional htmlFor="dlg-turns">
                <Input id="dlg-turns" type="number" className={inputWidthVariants({ kind: "number-2digit" })} defaultValue="40" />
              </FieldRecipe>
            </TabsContent>
            <TabsContent value="secrets">
              <SubsectionHeader title="Ключи доступа" description="Хранятся локально в связке ключей." />
              <FieldRecipe label="Токен API" htmlFor="dlg-token">
                <Input id="dlg-token" mono placeholder="sk-live-9f2a" />
              </FieldRecipe>
            </TabsContent>
          </DialogBody>
        </Tabs>
        <DialogFooter>
          <DialogClose render={<Button tone="neutral" variant="outline" />}>Закрыть</DialogClose>
          <DialogClose render={<Button />}>Сохранить</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,H=`<Dialog>
  <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Что нового</DialogTrigger>
  <DialogContent showCloseButton={false}>
    <DialogHeader>
      <DialogTitle>Что нового в версии 9</DialogTitle>
      <DialogDescription>Единый стиль и новая композиция экранов.</DialogDescription>
    </DialogHeader>
    <DialogFooter><DialogClose render={<Button />}>Понятно</DialogClose></DialogFooter>
  </DialogContent>
</Dialog>`,U=`<Dialog>
  <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Широкое окно</DialogTrigger>
  <DialogContent size="lg">
    <DialogHeader>
      <DialogTitle>Широкое окно (lg)</DialogTitle>
      <DialogDescription>Максимальная ширина 42rem для двухколоночных форм.</DialogDescription>
    </DialogHeader>
    <DialogFooter><DialogClose render={<Button />}>Закрыть</DialogClose></DialogFooter>
  </DialogContent>
</Dialog>`,W=`import { useState } from "react"
import { FieldGroup, SegmentedControl, Select } from "@chucky23/design-system/react"

function ScheduledCheckDialog() {
  const [mode, setMode] = useState<"manual" | "schedule">("manual")
  const [cadence, setCadence] = useState("daily")
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Настроить запуск</DialogTrigger>
      <DialogContent size="md" anchor="top">
        <DialogHeader>
          <DialogTitle>Настройка запуска проверки</DialogTitle>
          <DialogDescription>Условные поля раскрываются вниз без смещения шапки.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <FieldGroup>
            <FieldRecipe layout="horizontal" label="Режим запуска" labelId="mode-label">
              <SegmentedControl
                aria-labelledby="mode-label"
                width="md"
                value={mode}
                onValueChange={setMode}
                options={[
                  { value: "manual", label: "Вручную" },
                  { value: "schedule", label: "По расписанию" },
                ]}
              />
            </FieldRecipe>
            {mode === "schedule" && (
              <FieldRecipe layout="horizontal" label="Периодичность" htmlFor="dlg-cadence">
                <Select
                  id="dlg-cadence"
                  value={cadence}
                  onValueChange={setCadence}
                  options={[
                    { value: "hourly", label: "Каждый час" },
                    { value: "daily", label: "Ежедневно" },
                  ]}
                />
              </FieldRecipe>
            )}
          </FieldGroup>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="neutral" variant="outline" />}>Отменить</DialogClose>
          <DialogClose render={<Button />}>Сохранить</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,G=`import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, DialogSplit, FieldGroup, SegmentedControl } from "@chucky23/design-system/react"

function SplitRuleDialog() {
  const [name, setName] = useState("Контроль слотов в формах")
  const [severity, setSeverity] = useState<"warn" | "error">("error")
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Новое правило</DialogTrigger>
      <DialogContent size="lg" anchor="top">
        <DialogHeader>
          <DialogTitle>Новое правило проверки</DialogTitle>
          <DialogDescription>Верхнее поле выровнено по первичной колонке, справа живой предпросмотр.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <DialogSplit
            topAlign="primary"
            ratio="form-preview"
            top={
              <FieldRecipe label="Название правила" htmlFor="split-rule-name">
                <Input id="split-rule-name" value={name} onChange={(event) => setName(event.target.value)} />
              </FieldRecipe>
            }
            primary={
              <FieldGroup>
                <FieldRecipe layout="horizontal" label="Строгость" labelId="split-sev">
                  <SegmentedControl
                    aria-labelledby="split-sev"
                    width="md"
                    value={severity}
                    onValueChange={setSeverity}
                    options={[
                      { value: "warn", label: "Предупреждение" },
                      { value: "error", label: "Ошибка" },
                    ]}
                  />
                </FieldRecipe>
              </FieldGroup>
            }
            asideLabel="Предпросмотр"
            aside={
              <Card size="sm">
                <CardHeader><CardTitle>{name || "Без названия"}</CardTitle></CardHeader>
                <CardContent>{severity === "error" ? "Блокирует сборку" : "Предупреждение"}</CardContent>
              </Card>
            }
          />
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="neutral" variant="outline" />}>Отменить</DialogClose>
          <DialogClose render={<Button />}>Создать правило</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,K=`import {
  Button, Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogSubheader, DialogBody, DialogSplit, DialogTitle, DialogDescription,
  DialogFooter, DialogClose, Input,
} from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes/field"
import { inputWidthVariants } from "@chucky23/design-system/variants/input-width"`,q=[{name:`Dialog`,props:[{name:`open`,type:`boolean`,description:`Управляемое состояние, вместе с onOpenChange.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние без управления.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Вызывается при открытии и закрытии.`},{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Блокирует страницу под окном и держит фокус внутри.`}]},{name:`DialogContent`,props:[{name:`size`,type:`"sm" | "md" | "lg" | "fullscreen"`,defaultValue:`"md"`,description:`Максимальная ширина окна: sm 28rem, md 32rem, lg 42rem, fullscreen на размер viewport.`},{name:`anchor`,type:`"center" | "top"`,defaultValue:`"center"`,description:`Вертикальная привязка: top закрепляет верх окна (min(12vh, 6rem)), чтобы условные поля раскрывались вниз без скачка шапки.`},{name:`bodyLayout`,type:`"reserved"`,description:`Резервирует высоту для DialogBody: при изменении полей подвал остаётся на месте. В низком окне резерв уменьшается, прокручивается только тело. Без свойства окно растёт по содержимому.`},{name:`showCloseButton`,type:`boolean`,defaultValue:`true`,description:`Крестик в правом верхнем углу.`},{name:`closeLabel`,type:`string`,defaultValue:`"Закрыть"`,description:`Имя крестика для скринридера на языке приложения.`}]},{name:`DialogSubheader`,props:[{name:`children`,type:`ReactNode`,description:`Закреплённая подшапка под DialogHeader (например TabsList или строка фильтров) с нижней границей.`}]},{name:`DialogBody`,props:[{name:`divider`,type:`"auto" | "always" | "none"`,defaultValue:`"auto"`,description:`Горизонтальные разделители на границах прокрутки: auto показывает линию только при скрытом содержимом.`},{name:`children`,type:`ReactNode`,description:`Прокручиваемое тело диалога между шапкой/подшапкой и DialogFooter.`}]},{name:`DialogSplit`,props:[{name:`primary`,type:`ReactNode`,required:!0,description:`Основная левая колонка с полями формы.`},{name:`aside`,type:`ReactNode`,required:!0,description:`Боковая правая колонка: живой предпросмотр, сводка или контекст.`},{name:`top`,type:`ReactNode`,description:`Необязательный верхний блок над колонками (например, поле названия).`},{name:`topAlign`,type:`"full" | "primary"`,defaultValue:`"full"`,description:`Ширина верхнего блока: full на обе колонки или primary строго по ширине левой колонки без ручных calc().`},{name:`ratio`,type:`"balanced" | "form-preview"`,defaultValue:`"balanced"`,description:`Пропорция колонок на широком контейнере: balanced 1fr / 1fr или form-preview 1.25fr / 1fr.`},{name:`asideLabel`,type:`string`,description:`Доступное имя и тихая подпись области предпросмотра.`}]},{name:`DialogTrigger, DialogClose`,props:[{name:`render`,type:`ReactElement`,description:`Элемент вместо кнопки по умолчанию: render={<Button />}. Button не вкладывается в children.`}]}],J=[{href:`/components/alert-dialog`,label:`AlertDialog`,description:`Подтверждение опасного действия.`},{href:`/components/sheet`,label:`Sheet`,description:`Панель у края для длинной формы.`},{href:`/components/popover`,label:`Popover`,description:`Небольшое окно у элемента без затемнения.`},{href:`/components/command`,label:`Command`,description:`Палитра команд в окне.`}];function Y(){let[e,t]=(0,F.useState)(!1),[n,Y]=(0,F.useState)(`Таймаут шлюза API`),[X,Z]=(0,F.useState)(),[Q,$]=(0,F.useState)(!1);return(0,I.jsxs)(A,{kind:`component`,route:`/components/dialog`,description:`Окно для короткой формы, которую нужно закончить или отменить, прежде чем вернуться к экрану. Закрывается крестиком, Escape или щелчком мимо окна.`,usage:(0,I.jsx)(S,{use:[`Короткая форма или задача, которую нужно закончить или отменить.`,`Действие, требующее внимания до возврата к экрану.`],avoid:[{text:`Подтверждение опасного действия.`,instead:{href:`/components/alert-dialog`,label:`AlertDialog`}},{text:`Форма рядом с коллекцией, которую нужно видеть.`,instead:{href:`/components/sheet`,label:`Sheet`}},{text:`Пояснение или поле без затемнения страницы.`,instead:{href:`/components/popover`,label:`Popover`}}]}),example:(0,I.jsx)(w,{code:`<Dialog>
  <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Создать инцидент</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Создать инцидент</DialogTitle>
      <DialogDescription>Инцидент получит номер и попадёт в очередь дежурного.</DialogDescription>
    </DialogHeader>
    <FieldRecipe label="Название" htmlFor="hero-incident-title">
      <Input id="hero-incident-title" defaultValue="Таймаут шлюза API" />
    </FieldRecipe>
    <DialogFooter>
      <DialogClose render={<Button tone="neutral" variant="outline" />}>Отменить</DialogClose>
      <Button>Создать</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,gpuiCode:R,children:(0,I.jsx)(E,{})}),imports:(0,I.jsx)(P,{code:K}),api:(0,I.jsx)(x,{items:q}),related:(0,I.jsx)(O,{links:J}),children:[(0,I.jsx)(C,{id:`open`,label:`Открытие по кнопке`,description:`Когда окно открывает кнопка на странице. Заголовок обязателен: он становится именем окна. Пустое обязательное поле не закрывает окно: ошибка встаёт под полем.`,children:(0,I.jsx)(w,{title:`С триггером`,code:z,children:(0,I.jsxs)(r,{open:e,onOpenChange:t,children:[(0,I.jsx)(d,{render:(0,I.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Создать инцидент`}),(0,I.jsxs)(c,{children:[(0,I.jsxs)(s,{children:[(0,I.jsx)(f,{children:`Создать инцидент`}),(0,I.jsx)(u,{children:`Инцидент получит номер и попадёт в очередь дежурного.`})]}),(0,I.jsx)(b,{label:`Название`,htmlFor:`incident-title`,error:X,children:(0,I.jsx)(m,{id:`incident-title`,value:n,onChange:e=>{Y(e.target.value),Z(void 0)}})}),(0,I.jsxs)(i,{children:[(0,I.jsx)(a,{render:(0,I.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Отменить`}),(0,I.jsx)(h,{onClick:()=>{if(!n.trim())return Z(L);t(!1)},children:`Создать`})]})]})]})})}),(0,I.jsx)(C,{id:`controlled`,label:`Управляемое открытие`,description:`Когда окно должно закрыться только после сохранения: состояние открытия хранит приложение.`,children:(0,I.jsx)(w,{code:B,children:(0,I.jsx)(T,{})})}),(0,I.jsx)(C,{id:`body-tabs`,label:`Прокручиваемое тело и вкладки`,description:`Когда внутри окна несколько вкладок или длинный список настроек: DialogSubheader держит TabsList закреплённым под шапкой, а DialogBody прокручивает только содержимое с границами переполнения.`,children:(0,I.jsx)(w,{code:V,children:(0,I.jsxs)(r,{children:[(0,I.jsx)(d,{render:(0,I.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Настройки интеграции`}),(0,I.jsxs)(c,{children:[(0,I.jsxs)(s,{children:[(0,I.jsx)(f,{children:`Настройки интеграции`}),(0,I.jsx)(u,{children:`Подключение и ограничения для запуска агента.`})]}),(0,I.jsxs)(_,{defaultValue:`limits`,children:[(0,I.jsx)(o,{children:(0,I.jsxs)(p,{children:[(0,I.jsx)(v,{value:`limits`,children:`Ограничения`}),(0,I.jsx)(v,{value:`secrets`,children:`Секреты`})]})}),(0,I.jsxs)(l,{children:[(0,I.jsxs)(g,{value:`limits`,children:[(0,I.jsx)(y,{title:`Лимиты запуска`,description:`Ограничения на один запуск.`}),(0,I.jsx)(b,{label:`Лимит ходов`,optional:!0,htmlFor:`dlg-turns`,children:(0,I.jsx)(m,{id:`dlg-turns`,type:`number`,className:M({kind:`number-2digit`}),defaultValue:`40`})})]}),(0,I.jsxs)(g,{value:`secrets`,children:[(0,I.jsx)(y,{title:`Ключи доступа`,description:`Хранятся локально в связке ключей.`}),(0,I.jsx)(b,{label:`Токен API`,htmlFor:`dlg-token`,children:(0,I.jsx)(m,{id:`dlg-token`,mono:!0,placeholder:`sk-live-9f2a`})})]})]})]}),(0,I.jsxs)(i,{children:[(0,I.jsx)(a,{render:(0,I.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Закрыть`}),(0,I.jsx)(a,{render:(0,I.jsx)(h,{}),children:`Сохранить`})]})]})]})})}),(0,I.jsx)(C,{id:`sizes`,label:`Размеры окна`,description:`Три ширины из контракта вместо произвольных max-w-[…]: sm (28rem) для короткого запроса, md (32rem) по умолчанию и lg (42rem) для двухколоночных форм.`,children:(0,I.jsx)(w,{code:U,children:(0,I.jsx)(k,{})})}),(0,I.jsxs)(C,{id:`anchor-top`,label:`Фиксация сверху без прыжка шапки`,description:`При anchor="top" условные поля раскрываются вниз без смещения заголовка. Чтобы на месте оставался и ряд действий, добавь bodyLayout="reserved" и помести условные поля в DialogBody. Шапку и состав действий оставь неизменными.`,children:[(0,I.jsx)(w,{code:W,children:(0,I.jsx)(j,{})}),(0,I.jsx)(w,{title:`Неподвижные действия`,fragment:!0,code:`<DialogContent anchor="top" bodyLayout="reserved">
  <DialogHeader>
    <DialogTitle>Параметры запуска</DialogTitle>
    <DialogDescription>При добавлении поля кнопки остаются на месте.</DialogDescription>
  </DialogHeader>
  <DialogBody>
    <Button variant="outline" onClick={() => setShowSchedule(!showSchedule)}>
      {showSchedule ? "Убрать расписание" : "Добавить расписание"}
    </Button>
    {showSchedule && <FieldRecipe label="Время запуска" htmlFor="reserved-dialog-time">
      <Input id="reserved-dialog-time" type="time" className={inputWidthVariants({ kind: "date" })} />
    </FieldRecipe>}
  </DialogBody>
  <DialogFooter>
    <DialogClose render={<Button variant="outline" />}>Отменить</DialogClose>
    <DialogClose render={<Button />}>Сохранить</DialogClose>
  </DialogFooter>
</DialogContent>`,children:(0,I.jsxs)(r,{children:[(0,I.jsx)(d,{render:(0,I.jsx)(h,{variant:`outline`}),children:`Параметры запуска`}),(0,I.jsxs)(c,{anchor:`top`,bodyLayout:`reserved`,children:[(0,I.jsxs)(s,{children:[(0,I.jsx)(f,{children:`Параметры запуска`}),(0,I.jsx)(u,{children:`При добавлении поля кнопки остаются на месте.`})]}),(0,I.jsxs)(l,{children:[(0,I.jsx)(h,{variant:`outline`,onClick:()=>$(!Q),children:Q?`Убрать расписание`:`Добавить расписание`}),Q&&(0,I.jsx)(b,{label:`Время запуска`,htmlFor:`reserved-dialog-time`,children:(0,I.jsx)(m,{id:`reserved-dialog-time`,type:`time`,className:M({kind:`date`})})})]}),(0,I.jsxs)(i,{children:[(0,I.jsx)(a,{render:(0,I.jsx)(h,{variant:`outline`}),children:`Отменить`}),(0,I.jsx)(a,{render:(0,I.jsx)(h,{}),children:`Сохранить`})]})]})]})})]}),(0,I.jsx)(C,{id:`split`,label:`Две колонки и предпросмотр (DialogSplit)`,description:`DialogSplit внутри DialogBody делит окно на форму и живой предпросмотр, а topAlign="primary" выравнивает верхнее поле по ширине левой колонки без ручных вычислений.`,children:(0,I.jsx)(w,{code:G,children:(0,I.jsx)(N,{})})}),(0,I.jsx)(C,{id:`no-close`,label:`Без крестика`,description:`Когда в окне одно действие, например «Понятно» после новостей версии: крестик лишний, выход через кнопку в подвале.`,children:(0,I.jsx)(w,{code:H,children:(0,I.jsxs)(r,{children:[(0,I.jsx)(d,{render:(0,I.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Что нового`}),(0,I.jsxs)(c,{showCloseButton:!1,children:[(0,I.jsxs)(s,{children:[(0,I.jsx)(f,{children:`Что нового в версии 9`}),(0,I.jsx)(u,{children:`Единый стиль и новая композиция экранов.`})]}),(0,I.jsx)(i,{children:(0,I.jsx)(a,{render:(0,I.jsx)(h,{}),children:`Понятно`})})]})]})})}),(0,I.jsx)(C,{id:`dialogs-extended`,label:`Семантические диалоги и просмотр изображений (Modal, ConfirmDialog, PromptDialog, FullscreenDialog, Lightbox)`,description:`Готовые модальные композиции: ConfirmDialog с однократным подтверждением, PromptDialog с управляемым вводом и валидацией, FullscreenDialog на размер viewport и Lightbox с перелистыванием стрелками и возвратом фокуса на миниатюру.`,children:(0,I.jsx)(w,{layout:`block`,code:`import { ConfirmDialog, FullscreenDialog, Lightbox, Modal, PromptDialog } from "@chucky23/design-system/react"

function DialogVariants() {
  return (
    <>
      <Modal open={false} onOpenChange={() => {}} title="Модальное окно"><span>Тело</span></Modal>
      <ConfirmDialog open={false} onOpenChange={() => {}} title="Удалить?" tone="danger" />
      <PromptDialog open={false} onOpenChange={() => {}} title="Переименовать" />
      <FullscreenDialog open={false} onOpenChange={() => {}} title="На весь экран"><span>Тело</span></FullscreenDialog>
      <Lightbox open={false} onOpenChange={() => {}} images={[{ id: "1", title: "Кадр 1", description: "Описание" }]} />
    </>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{
  DsConfirmDialog, DsFullscreenDialog, DsLightbox, DsLightboxImage, DsModal, DsPromptDialog,
};

let modal = DsModal::new("modal", "Модальное окно");
let confirm = DsConfirmDialog::destructive("confirm", "Удалить?");
let prompt = DsPromptDialog::new("prompt", "Переименовать");
let fullscreen = DsFullscreenDialog::new("fs", "На весь экран");
let lightbox = DsLightbox::new("lb", [DsLightboxImage::new("1", "Кадр 1", "Описание")]);`,children:(0,I.jsx)(D,{})})})]})}export{Y as default};