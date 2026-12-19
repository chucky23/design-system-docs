import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{Ai as r,B as i,G as a,H as o,J as s,K as c,Mi as l,U as u,V as d,W as f,X as p,Y as m,ci as h,ji as g,ki as _,nr as v}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Ft as y,sy as b}from"./chunk-C3GUITPO-D03fdxoB.js";import{S as x}from"./chunk-YEKASGQ5-BeuzkRAc.js";import{Fn as S,Ki as C,dn as w,et as T,fa as ee,fn as te,hi as E,mi as D,mn as O,ni as k,pn as A,qa as j,un as M,vr as N,vs as P,ya as F}from"./index-C9Nott8Z.js";var I=e(t(),1),L=n(),R=`Назови инцидент: без названия дежурный не найдёт его в очереди.`,z=[[`sm`,`28 rem (448 px)`,`Короткий запрос с одним полем (PromptDialog) или лаконичная настройка`],[`md`,`32 rem (512 px)`,`По умолчанию: форма на 2–5 полей или вкладки настроек`],[`lg`,`42 rem (672 px)`,`Двухколоночная форма с DialogSplit или просмотр в Lightbox`],[`fullscreen`,`окно − 2 rem`,`Редактор, сравнение различий или таблица внутри FullscreenDialog`]],B=[[`Dialog`,`Произвольная форма, вкладки с DialogSubheader, две колонки с DialogSplit`],[`Modal`,`Обычное модальное окно без сборки подкомпонентов вручную`],[`ConfirmDialog`,`Подтверждение действия с защитой от двойного нажатия и блокировкой при pending`],[`PromptDialog`,`Запрос одного текстового значения с валидацией, отправкой по Enter и pending`],[`FullscreenDialog`,`Полноэкранная панель с закреплённой шапкой и прокручиваемым телом`],[`Lightbox`,`Просмотр набора изображений: стрелки, Home/End, счётчик и возврат фокуса миниатюре`]],V=`<Dialog>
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
</Dialog>`,H=`use anikin_lab_gpui::prelude::*;

let dialog = DsDialog::new("create-incident", "Создать инцидент")
    .description("Инцидент получит номер и попадёт в очередь дежурного.")
    .cancel_label("Отменить")
    .confirm_label("Создать")
    .on_confirm(|_event, _window, _cx| {
        // Выполни подтверждённое действие.
    });

DsDialogHost::mount(dialog, restore_focus, window, cx);`,U=`import { useState } from "react"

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
}`,W=`import { useState, type FormEvent } from "react"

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
}`,G=`import { SubsectionHeader, Tabs, TabsContent, TabsList, TabsTrigger } from "@chucky23/design-system/react"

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
}`,K=`use anikin_lab_gpui::prelude::*;
use gpui::{div, ParentElement as _};

let dialog = DsDialog::new("integration-settings", "Настройки интеграции")
    .description("Подключение и ограничения для запуска агента.")
    .subheader_slot(|_window, _cx| div().child("Ограничения · Секреты"))
    .body(|_window, _cx| div().child("Параметры агента"))
    .cancel_label("Закрыть")
    .confirm_label("Сохранить");

DsDialogHost::mount(dialog, restore_focus, window, cx);`,q=`<Dialog>
  <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Широкое окно</DialogTrigger>
  <DialogContent size="lg">
    <DialogHeader>
      <DialogTitle>Широкое окно (lg)</DialogTitle>
      <DialogDescription>Максимальная ширина контейнера: 42rem.</DialogDescription>
    </DialogHeader>
    <DialogFooter><DialogClose render={<Button />}>Закрыть</DialogClose></DialogFooter>
  </DialogContent>
</Dialog>`,J=`use anikin_lab_gpui::prelude::*;

let compact = DsDialog::new("compact", "Малое (sm)").size(DsDialogSize::Sm);
let medium = DsDialog::new("medium", "Стандартное (md)").size(DsDialogSize::Md);
let wide = DsDialog::new("wide", "Широкое (lg)").size(DsDialogSize::Lg);
let full = DsDialog::new("full", "На весь экран").size(DsDialogSize::Fullscreen);`,Y=`import { useState } from "react"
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
}`,X=`use anikin_lab_gpui::prelude::*;

let dialog = DsDialog::new("schedule-check", "Настройка запуска проверки")
    .size(DsDialogSize::Md)
    .anchor(DsDialogAnchor::Top)
    .description("Условные поля раскрываются вниз без смещения шапки.")
    .cancel_label("Отменить")
    .confirm_label("Сохранить");

DsDialogHost::mount(dialog, restore_focus, window, cx);`,Z=`<DialogContent anchor="top" bodyLayout="reserved">
  <DialogHeader>
    <DialogTitle>Параметры запуска</DialogTitle>
    <DialogDescription>При добавлении поля кнопки остаются на месте.</DialogDescription>
  </DialogHeader>
  <DialogBody>
    <Button variant="outline" onClick={() => setShowSchedule(!showSchedule)}>
      {showSchedule ? "Убрать расписание" : "Добавить расписание"}
    </Button>
    {showSchedule && (
      <FieldRecipe label="Время запуска" htmlFor="reserved-dialog-time">
        <Input id="reserved-dialog-time" type="time" className={inputWidthVariants({ kind: "date" })} />
      </FieldRecipe>
    )}
  </DialogBody>
  <DialogFooter>
    <DialogClose render={<Button variant="outline" />}>Отменить</DialogClose>
    <DialogClose render={<Button />}>Сохранить</DialogClose>
  </DialogFooter>
</DialogContent>`,Q=`import { useState } from "react"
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
}`,$=`<Dialog>
  <DialogTrigger render={<Button tone="neutral" variant="outline" />}>Что нового</DialogTrigger>
  <DialogContent showCloseButton={false}>
    <DialogHeader>
      <DialogTitle>Что нового в версии 12</DialogTitle>
      <DialogDescription>Единый стиль и новая композиция экранов.</DialogDescription>
    </DialogHeader>
    <DialogFooter><DialogClose render={<Button />}>Понятно</DialogClose></DialogFooter>
  </DialogContent>
</Dialog>`,ne=`import { useRef, useState } from "react"
import { Button, ConfirmDialog, FullscreenDialog, Lightbox, Modal, PromptDialog } from "@chucky23/design-system/react"

function DialogCompositions() {
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [promptOpen, setPromptOpen] = useState(false)
  const [fullscreenOpen, setFullscreenOpen] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const thumbRef = useRef<HTMLButtonElement | null>(null)

  return (
    <>
      <Button variant="outline" onClick={() => setConfirmOpen(true)}>Удалить ветку</Button>
      <Button ref={thumbRef} variant="outline" onClick={() => setLightboxOpen(true)}>Открыть кадр</Button>

      <Modal open={modalOpen} onOpenChange={setModalOpen} title="Параметры" footer={<Button onClick={() => setModalOpen(false)}>Закрыть</Button>}>
        <span>Содержимое модального окна.</span>
      </Modal>
      <ConfirmDialog open={confirmOpen} onOpenChange={setConfirmOpen} title="Удалить ветку?" tone="danger" confirmLabel="Удалить" onConfirm={() => setConfirmOpen(false)} />
      <PromptDialog open={promptOpen} onOpenChange={setPromptOpen} title="Переименовать раздел" validate={(v) => (v.trim().length < 2 ? "Введи не менее двух символов" : null)} onSubmit={() => {}} />
      <FullscreenDialog open={fullscreenOpen} onOpenChange={setFullscreenOpen} title="Полноэкранный просмотр">
        <span>Длинное содержимое.</span>
      </FullscreenDialog>
      <Lightbox open={lightboxOpen} onOpenChange={setLightboxOpen} returnFocusRef={thumbRef} images={[{ id: "1", title: "Схема слоёв", description: "Поверхности без теней и рамки в 1 px" }]} />
    </>
  )
}`,re=`use anikin_lab_gpui::prelude::*;

let modal = DsModal::new("modal", "Модальное окно").size(DsDialogSize::Md);
let confirm = DsConfirmDialog::destructive("confirm", "Удалить ветку?")
    .description("Действие необратимо.")
    .on_confirm(|_event, _window, _cx| {});
let prompt = DsPromptDialog::new("prompt", "Переименовать раздел")
    .placeholder("Например, Оверлеи")
    .validate(|v| (v.trim().len() < 2).then(|| "Введи не менее двух символов".into()));
let fullscreen = DsFullscreenDialog::new("fs", "Полноэкранный просмотр");
let lightbox = DsLightbox::new("lb", [DsLightboxImage::new("1", "Схема слоёв", "Поверхности без теней")])
    .dialog_title("Галерея вложений");`,ie=`import {
  Button, Input,
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogSubheader,
  DialogBody, DialogSplit, DialogTitle, DialogDescription, DialogFooter, DialogClose,
  Modal, ConfirmDialog, PromptDialog, FullscreenDialog, Lightbox,
} from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes/field"
import { inputWidthVariants } from "@chucky23/design-system/variants/input-width"`,ae=[{name:`Dialog`,props:[{name:`open`,type:`boolean`,description:`Управляемое состояние открытия вместе с onOpenChange.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние в неуправляемом режиме.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Вызывается при открытии и закрытии окна.`},{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Блокирует фон под окном и удерживает цикл Tab внутри.`}]},{name:`DialogContent`,props:[{name:`size`,type:`"sm" | "md" | "lg" | "fullscreen"`,defaultValue:`"md"`,description:`Максимальная ширина: sm 28 rem, md 32 rem, lg 42 rem, fullscreen на размер окна.`},{name:`anchor`,type:`"center" | "top"`,defaultValue:`"center"`,description:`Вертикальная привязка: top закрепляет верх окна на min(12vh, 6rem), чтобы условные поля не сдвигали шапку. Для fullscreen всегда используется center.`},{name:`bodyLayout`,type:`"reserved"`,description:`Резервирует высоту DialogBody (36 rem): при смене полей подвал остаётся на месте. В низком окне резерв сжимается, прокручивается только тело.`},{name:`showCloseButton`,type:`boolean`,defaultValue:`true`,description:`Встроенная кнопка закрытия 24 × 24 px в правом верхнем углу.`},{name:`closeLabel`,type:`string`,defaultValue:`"Закрыть"`,description:`Доступное имя крестика на языке приложения.`},{name:`ref`,type:`Ref<HTMLDivElement>`,description:`Ссылка на настоящий DOM-элемент всплывающего окна.`},{name:`className`,type:`string`,description:`Дополнительные классы раскладки контейнера без переопределения цветов и теней.`}]},{name:`DialogHeader, DialogTitle, DialogDescription, DialogFooter`,props:[{name:`DialogHeader`,type:`ComponentProps<"div">`,description:`Шапка с шагом 4 px. Без DialogBody липнет к верху прокрутки и передаёт высоту в --dialog-header-height; с DialogBody закреплена статично.`},{name:`DialogTitle`,type:`DialogPrimitive.Title.Props`,description:`Заголовок 14/22 px полужирный (h2). Обязателен: задаёт доступное имя окна через aria-labelledby.`},{name:`DialogDescription`,type:`DialogPrimitive.Description.Props`,description:`Пояснение 13/18 px цветом --muted-foreground. Связывается через aria-describedby.`},{name:`DialogFooter`,type:`ComponentProps<"div">`,description:`Подвал с кнопками справа (gap 8 px). Главная кнопка стоит крайней справа.`}]},{name:`DialogSubheader`,props:[{name:`children`,type:`ReactNode`,description:`Закреплённая подшапка под DialogHeader (например, TabsList или строка фильтров) с нижней границей --border.`}]},{name:`DialogBody`,props:[{name:`divider`,type:`"auto" | "always" | "none"`,defaultValue:`"auto"`,description:`Разделители на границах прокрутки: auto показывает линию 1 px только со стороны скрытого содержимого.`},{name:`children`,type:`ReactNode`,description:`Прокручиваемое тело между шапкой/подшапкой и DialogFooter с мягким затуханием края и scroll-py-4 для кольца фокуса.`}]},{name:`DialogSplit`,props:[{name:`primary`,type:`ReactNode`,required:!0,description:`Основная левая колонка с полями формы.`},{name:`aside`,type:`ReactNode`,required:!0,description:`Боковая правая колонка: живой предпросмотр, сводка или контекст.`},{name:`top`,type:`ReactNode`,description:`Необязательный верхний блок над колонками.`},{name:`topAlign`,type:`"full" | "primary"`,defaultValue:`"full"`,description:`Ширина верхнего блока: full на обе колонки или primary строго по левой колонке.`},{name:`ratio`,type:`"balanced" | "form-preview"`,defaultValue:`"balanced"`,description:`Пропорция колонок на контейнере >= 35 rem: balanced 1fr / 1fr или form-preview 1.25fr / 1fr.`},{name:`asideLabel`,type:`string`,description:`Доступное имя и подпись боковой области.`}]},{name:`DialogTrigger, DialogClose`,props:[{name:`render`,type:`ReactElement`,description:`Элемент вместо кнопки по умолчанию: render={<Button />}. Button не вкладывается в children.`}]},{name:`Modal`,props:[{name:`open, onOpenChange`,type:`boolean, (open: boolean) => void`,required:!0,description:`Управляемое состояние открытия.`},{name:`title`,type:`ReactNode`,required:!0,description:`Заголовок окна.`},{name:`description, subheader, children, footer`,type:`ReactNode`,description:`Необязательные слоты описания, закреплённой подшапки, основного содержимого и подвала.`},{name:`size`,type:`"sm" | "md" | "lg" | "fullscreen"`,defaultValue:`"md"`,description:`Размер окна.`},{name:`anchor`,type:`"center" | "top"`,defaultValue:`"center"`,description:`Вертикальная привязка окна.`},{name:`bodyLayout`,type:`"reserved"`,description:`Резервирует высоту DialogBody.`},{name:`showCloseButton, closeLabel`,type:`boolean, string`,defaultValue:`true, "Закрыть"`,description:`Видимость и доступное имя крестика.`}]},{name:`ConfirmDialog`,props:[{name:`open, onOpenChange`,type:`boolean, (open: boolean) => void`,required:!0,description:`Управляемое состояние открытия. Щелчок мимо окна не закрывает диалог.`},{name:`title`,type:`ReactNode`,required:!0,description:`Заголовок подтверждения.`},{name:`description`,type:`ReactNode`,description:`Пояснение последствий действия.`},{name:`tone`,type:`"primary" | "danger"`,defaultValue:`"primary"`,description:`Семантический тон кнопки подтверждения.`},{name:`confirmLabel, cancelLabel`,type:`ReactNode`,defaultValue:`"Подтвердить", "Отмена"`,description:`Подписи действий.`},{name:`pending`,type:`boolean`,defaultValue:`false`,description:`Показывает Spinner, блокирует повторное нажатие, отмену и Escape до завершения. После снятия pending разрешает повтор.`},{name:`confirmDisabled`,type:`boolean`,defaultValue:`false`,description:`Отключает кнопку подтверждения.`},{name:`onConfirm, onCancel`,type:`() => void`,description:`Однократный колбэк подтверждения и колбэк отмены.`}]},{name:`PromptDialog`,props:[{name:`open, onOpenChange`,type:`boolean, (open: boolean) => void`,required:!0,description:`Управляемое состояние открытия.`},{name:`title, description`,type:`ReactNode, ReactNode`,required:!0,description:`Обязательный заголовок запроса ввода и необязательное пояснение под ним.`},{name:`value, defaultValue, onValueChange`,type:`string, string, (value: string) => void`,defaultValue:`defaultValue=""`,description:`Управляемое или начальное значение поля ввода.`},{name:`inputLabel, placeholder, inputType`,type:`string, string, "text" | "email" | "url" | "password" | "search"`,defaultValue:`"Значение", "Введи значение", "text"`,description:`Видимая подпись, подсказка и тип поля.`},{name:`confirmLabel, cancelLabel`,type:`ReactNode, ReactNode`,defaultValue:`"Сохранить", "Отмена"`,description:`Подписи кнопок подтверждения и отмены.`},{name:`validate`,type:`(value: string) => string | null | undefined`,description:`Проверка при отправке по Enter или кнопке; при ошибке оставляет окно открытым и возвращает фокус в поле.`},{name:`pending`,type:`boolean`,defaultValue:`false`,description:`Блокирует ввод, отправку, отмену и закрытие до завершения операции.`},{name:`closeOnSubmit`,type:`boolean`,defaultValue:`true`,description:`Автоматически закрывает окно после синхронного onSubmit. Для асинхронного pending передай false либо верни false или Promise из onSubmit.`},{name:`onSubmit, onCancel`,type:`(value: string) => void | boolean | Promise<unknown>, () => void`,description:`Колбэки успешной отправки и отмены.`}]},{name:`FullscreenDialog`,props:[{name:`open, onOpenChange`,type:`boolean, (open: boolean) => void`,required:!0,description:`Управляемое состояние открытия.`},{name:`title, children`,type:`ReactNode`,required:!0,description:`Заголовок закреплённой шапки и прокручиваемое тело.`},{name:`description, subheader, footer`,type:`ReactNode`,description:`Дополнительные слоты шапки, подшапки и подвала.`},{name:`bodyDivider`,type:`"auto" | "always" | "none"`,defaultValue:`"auto"`,description:`Разделители границ прокрутки тела.`},{name:`showCloseButton, closeLabel`,type:`boolean, string`,defaultValue:`true, "Закрыть"`,description:`Видимость и доступное имя крестика.`}]},{name:`Lightbox`,props:[{name:`images`,type:`readonly LightboxImage[]`,required:!0,description:`Массив кадров с полями id, title, description и необязательными src, alt.`},{name:`open, onOpenChange`,type:`boolean, (open: boolean) => void`,required:!0,description:`Управляемое состояние открытия.`},{name:`index, defaultIndex, onIndexChange`,type:`number, number, (index: number) => void`,defaultValue:`defaultIndex=0`,description:`Управляемый или начальный индекс активного кадра.`},{name:`dialogTitle`,type:`string`,defaultValue:`"Просмотр изображения"`,description:`Базовое имя модального окна просмотра.`},{name:`returnFocusRef`,type:`RefObject<HTMLElement | null>`,description:`Ссылка на миниатюру, которой возвращается фокус после закрытия.`}]}],oe=[{href:`/components/alert-dialog`,label:`AlertDialog`,description:`Подтверждение опасного действия.`},{href:`/components/sheet`,label:`Sheet`,description:`Панель у края для длинной формы.`},{href:`/components/popover`,label:`Popover`,description:`Небольшое окно у элемента без затемнения.`},{href:`/components/command`,label:`Command`,description:`Палитра команд в окне.`}];function se(e){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(C,{id:`open`,label:`Открытие по кнопке`,description:`Когда окно открывает кнопка на странице. Заголовок обязателен: он становится именем окна. Пустое обязательное поле не закрывает окно: ошибка встаёт под полем.`,children:(0,L.jsx)(S,{title:`С триггером`,code:U,children:(0,L.jsxs)(i,{open:e.incidentOpen,onOpenChange:e.setIncidentOpen,children:[(0,L.jsx)(p,{render:(0,L.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Создать инцидент`}),(0,L.jsxs)(u,{children:[(0,L.jsxs)(c,{children:[(0,L.jsx)(m,{children:`Создать инцидент`}),(0,L.jsx)(f,{children:`Инцидент получит номер и попадёт в очередь дежурного.`})]}),(0,L.jsx)(x,{label:`Название`,htmlFor:`incident-title`,error:e.incidentError,children:(0,L.jsx)(v,{id:`incident-title`,value:e.incidentTitle,onChange:t=>{e.setIncidentTitle(t.target.value),e.setIncidentError(void 0)}})}),(0,L.jsxs)(a,{children:[(0,L.jsx)(o,{render:(0,L.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Отменить`}),(0,L.jsx)(h,{onClick:e.createIncident,children:`Создать`})]})]})]})})}),(0,L.jsx)(C,{id:`controlled`,label:`Управляемое открытие`,description:`Когда окно должно закрыться только после сохранения: состояние открытия хранит приложение, а <form className="contents"> сохраняет раскладку шапки и подвала.`,children:(0,L.jsx)(S,{code:W,gpuiCode:H,children:(0,L.jsx)(E,{})})}),(0,L.jsx)(C,{id:`body-tabs`,label:`Тело и вкладки`,description:`Когда внутри окна несколько вкладок или длинный список настроек: DialogSubheader держит TabsList закреплённым под шапкой, а DialogBody прокручивает только содержимое с затуханием края и границами переполнения.`,children:(0,L.jsx)(S,{code:G,gpuiCode:K,children:(0,L.jsxs)(i,{children:[(0,L.jsx)(p,{render:(0,L.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Настройки интеграции`}),(0,L.jsxs)(u,{children:[(0,L.jsxs)(c,{children:[(0,L.jsx)(m,{children:`Настройки интеграции`}),(0,L.jsx)(f,{children:`Подключение и ограничения для запуска агента.`})]}),(0,L.jsxs)(_,{defaultValue:`limits`,children:[(0,L.jsx)(s,{children:(0,L.jsxs)(g,{children:[(0,L.jsx)(l,{value:`limits`,children:`Ограничения`}),(0,L.jsx)(l,{value:`secrets`,children:`Секреты`})]})}),(0,L.jsxs)(d,{children:[(0,L.jsxs)(r,{value:`limits`,children:[(0,L.jsx)(b,{title:`Лимиты запуска`,description:`Ограничения на один запуск.`}),(0,L.jsx)(x,{label:`Лимит ходов`,optional:!0,htmlFor:`dlg-turns`,children:(0,L.jsx)(v,{id:`dlg-turns`,type:`number`,className:P({kind:`number-2digit`}),defaultValue:`40`})})]}),(0,L.jsxs)(r,{value:`secrets`,children:[(0,L.jsx)(b,{title:`Ключи доступа`,description:`Хранятся локально в связке ключей.`}),(0,L.jsx)(x,{label:`Токен API`,htmlFor:`dlg-token`,children:(0,L.jsx)(v,{id:`dlg-token`,mono:!0,placeholder:`sk-live-9f2a`})})]})]})]}),(0,L.jsxs)(a,{children:[(0,L.jsx)(o,{render:(0,L.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Закрыть`}),(0,L.jsx)(o,{render:(0,L.jsx)(h,{}),children:`Сохранить`})]})]})]})})})]})}function ce(e,t){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(C,{id:`sizes`,label:`Размеры окна`,description:`Четыре фиксированных размера из контракта вместо произвольных max-w: sm (28 rem), md (32 rem) по умолчанию, lg (42 rem) и fullscreen на размер окна.`,children:[(0,L.jsx)(F,{label:`Когда какой размер`,columns:[{label:`size`,kind:`name`,width:`18%`},{label:`Ширина`,kind:`code`,width:`22%`},{label:`Когда брать`,kind:`muted`}],rows:z}),(0,L.jsx)(S,{code:q,gpuiCode:J,children:(0,L.jsx)(te,{})})]}),(0,L.jsxs)(C,{id:`anchor-top`,label:`Фиксация сверху`,description:`При anchor="top" условные поля раскрываются вниз без смещения заголовка. Чтобы на месте оставался и ряд действий, добавь bodyLayout="reserved" и помести условные поля в DialogBody.`,children:[(0,L.jsx)(S,{code:Y,gpuiCode:X,children:(0,L.jsx)(M,{})}),(0,L.jsx)(S,{title:`Неподвижные действия`,fragment:!0,code:Z,children:(0,L.jsxs)(i,{children:[(0,L.jsx)(p,{render:(0,L.jsx)(h,{variant:`outline`}),children:`Параметры запуска`}),(0,L.jsxs)(u,{anchor:`top`,bodyLayout:`reserved`,children:[(0,L.jsxs)(c,{children:[(0,L.jsx)(m,{children:`Параметры запуска`}),(0,L.jsx)(f,{children:`При добавлении поля кнопки остаются на месте.`})]}),(0,L.jsxs)(d,{children:[(0,L.jsx)(h,{variant:`outline`,onClick:()=>t(!e),children:e?`Убрать расписание`:`Добавить расписание`}),e&&(0,L.jsx)(x,{label:`Время запуска`,htmlFor:`reserved-dialog-time`,children:(0,L.jsx)(v,{id:`reserved-dialog-time`,type:`time`,className:P({kind:`date`})})})]}),(0,L.jsxs)(a,{children:[(0,L.jsx)(o,{render:(0,L.jsx)(h,{variant:`outline`}),children:`Отменить`}),(0,L.jsx)(o,{render:(0,L.jsx)(h,{}),children:`Сохранить`})]})]})]})})]}),(0,L.jsx)(C,{id:`split`,label:`Две колонки`,description:`DialogSplit внутри DialogBody делит окно на форму и живой предпросмотр, а topAlign="primary" выравнивает верхнее поле по ширине левой колонки без ручных вычислений.`,children:(0,L.jsx)(S,{code:Q,children:(0,L.jsx)(A,{})})}),(0,L.jsx)(C,{id:`no-close`,label:`Без крестика`,description:`Когда в окне одно действие, например «Понятно» после новостей версии: крестик лишний, выход через кнопку в подвале.`,children:(0,L.jsx)(S,{code:$,children:(0,L.jsxs)(i,{children:[(0,L.jsx)(p,{render:(0,L.jsx)(h,{tone:`neutral`,variant:`outline`}),children:`Что нового`}),(0,L.jsxs)(u,{showCloseButton:!1,children:[(0,L.jsxs)(c,{children:[(0,L.jsx)(m,{children:`Что нового в версии 12`}),(0,L.jsx)(f,{children:`Единый стиль и новая композиция экранов.`})]}),(0,L.jsx)(a,{children:(0,L.jsx)(o,{render:(0,L.jsx)(h,{}),children:`Понятно`})})]})]})})})]})}function le(){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(C,{id:`dialogs-extended`,label:`Готовые диалоги`,description:`Готовые модальные композиции поверх Dialog и AlertDialog для типовых сценариев: подтверждение, запрос ввода, полноэкранный просмотр и галерея изображений.`,children:[(0,L.jsx)(F,{label:`Выбор диалога по задаче`,columns:[{label:`Компонент`,kind:`name`,width:`22%`},{label:`Когда брать`,kind:`muted`}],rows:B}),(0,L.jsx)(S,{layout:`block`,code:ne,gpuiCode:re,children:(0,L.jsx)(O,{})})]}),(0,L.jsx)(C,{id:`keyboard-and-platforms`,label:`Клавиатура и платформы`,description:`Единые гарантии фокуса, клавиатуры, движения и отличия между React и GPUI.`,children:(0,L.jsxs)(ee,{gap:`sm`,children:[(0,L.jsx)(y,{children:`Модальные окна удерживают цикл Tab и Shift+Tab внутри, закрываются по Escape и возвращают фокус элементу, который их открыл. В ConfirmDialog и PromptDialog состояние pending блокирует повторную отправку и закрытие по Escape до ответа операции.`}),(0,L.jsx)(y,{tone:`muted`,children:`В Lightbox клавиши ArrowLeft, ArrowRight, Home и End листают кадры, счётчик объявляет смену через aria-live, а Escape возвращает фокус исходной миниатюре. В GPUI DsDialog, DsModal, DsConfirmDialog, DsPromptDialog, DsFullscreenDialog и DsLightbox монтируются в Root с AccessKit-ролями, встроенным крестиком (show_close_button), слотом подшапки subheader_slot, растровым просмотром DsLightboxImage::src и поддержкой MotionProfile. Отличия GPUI: клик по подложке DsDialog включается явно через on_backdrop_click, а bodyLayout="reserved" и DialogSplit доступны только в React.`})]})})]})}function ue(){let[e,t]=(0,I.useState)(!1),[n,r]=(0,I.useState)(`Таймаут шлюза API`),[i,a]=(0,I.useState)(),[o,s]=(0,I.useState)(!1);return(0,L.jsxs)(k,{kind:`component`,route:`/components/dialog`,description:`Модальное окно для короткой формы или задачи, которую нужно закончить или отменить до возврата к экрану. Закрывается крестиком, по Escape и действиями в подвале; в React также щелчком мимо окна. На странице описаны и готовые композиции Modal, ConfirmDialog, PromptDialog, FullscreenDialog и Lightbox.`,usage:(0,L.jsx)(j,{use:[`Короткая форма или задача, которую нужно закончить или отменить.`,`Типовые модальные сценарии без ручной сборки слотов: ConfirmDialog, PromptDialog, FullscreenDialog, Lightbox.`],avoid:[{text:`Подтверждение необратимого удаления в свободной разметке.`,instead:{href:`/components/alert-dialog`,label:`AlertDialog`}},{text:`Форма рядом с коллекцией, которую нужно видеть.`,instead:{href:`/components/sheet`,label:`Sheet`}},{text:`Пояснение или поле без затемнения страницы.`,instead:{href:`/components/popover`,label:`Popover`}}]}),example:(0,L.jsx)(S,{code:V,gpuiCode:H,children:(0,L.jsx)(w,{})}),imports:(0,L.jsx)(N,{code:ie}),api:(0,L.jsx)(T,{items:ae}),related:(0,L.jsx)(D,{links:oe}),children:[se({incidentOpen:e,setIncidentOpen:t,incidentTitle:n,setIncidentTitle:r,incidentError:i,setIncidentError:a,createIncident:()=>{if(!n.trim())return a(R);t(!1)}}),ce(o,s),le()]})}export{ue as default};