import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Aa as t,Fn as n,Ki as r,Ma as i,Na as a,Pa as o,ei as s,et as c,ja as l,mi as u,ni as d,oa as f,qa as p,vr as m}from"./index-C9Nott8Z.js";var h=e();function g(){return(0,h.jsxs)(d,{kind:`component`,route:`/components/sonner`,description:`Тосты о результате операции, после которой работа продолжается: сохранено, скопировано, не удалось отправить. Toaster ставится один раз в корне приложения.`,usage:(0,h.jsx)(p,{use:[`Результат операции, после которого работа продолжается: сохранено, скопировано, не удалось отправить.`,`Отмена только что выполненного действия кнопкой в тосте.`],avoid:[{text:`Ошибка, которая блокирует экран.`,instead:{href:`/components/error-state`,label:`ErrorState`}},{text:`Ошибка поля формы.`,instead:{href:`/recipes/field`,label:`FieldRecipe`}},{text:`Подтверждение до действия.`,instead:{href:`/components/alert-dialog`,label:`AlertDialog`}}]}),example:(0,h.jsx)(n,{code:`import type { ReactNode } from "react"

// Toaster стоит один раз в корне приложения.
function Root({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster />
    </>
  )
}

// Тост вызывают из обработчика любого компонента.
toast.success("Сохранено")
toast.warning("Проверь соединение")
toast.error("Не удалось загрузить", {
  description: "Сервер не ответил за 10 с",
  action: { label: "Повторить", onClick: () => toast("Повторная попытка") },
})
toast.error("Не удалось синхронизировать репозиторий", {
  description: "Удалённый сервер вернул 502 Bad Gateway…",
  action: { label: "Повторить", onClick: () => toast("Повторная попытка") },
  cancel: { label: "Открыть журнал", onClick: () => toast("Журнал открыт") },
})
toast.info("Вышла версия 7.2")`,gpuiCode:`use anikin_lab_gpui::prelude::*;

// Очередь монтируется один раз в корне окна Root.
DsToastQueue::mount(window, cx);

// Тосты вызываются из любого обработчика.
DsToastQueue::success("Сохранено", cx);
DsToastQueue::warning("Проверь соединение", cx);
DsToastQueue::error("Не удалось загрузить", cx);
DsToastQueue::info("Вышла версия 9.0", cx);`,children:(0,h.jsx)(i,{})}),imports:(0,h.jsx)(m,{code:`import { toast } from "sonner"
import { Toaster, toastIcons } from "@chucky23/design-system/extended/sonner"
import {
  Button,
  Notification,
  NotificationCenter,
  Snackbar,
  ToastViewport,
  UndoToast,
  createToastViewportQueue,
  groupNotificationsByDay,
} from "@chucky23/design-system/react"`}),api:(0,h.jsx)(c,{items:[{name:`Toaster`,props:[{name:`position`,type:`"top-left" | "top-right" | "top-center" | "bottom-left" | "bottom-right" | "bottom-center"`,defaultValue:`"bottom-right"`,description:`Угол экрана, где появляются тосты.`},{name:`duration`,type:`number`,defaultValue:`4000`,description:`Миллисекунды до закрытия. На тост ошибки не действует: его время задаёт errorDuration.`},{name:`errorDuration`,type:`number`,defaultValue:`Infinity`,description:`Сколько висит тост ошибки без своего duration. По умолчанию ошибка висит до закрытия и получает кнопку закрытия. Число возвращает автозакрытие, например 4000.`},{name:`closeButton`,type:`boolean`,defaultValue:`false`,description:`Кнопка закрытия на остальных тостах. У тоста ошибки она есть, пока errorDuration равен Infinity.`},{name:`expand`,type:`boolean`,defaultValue:`false`,description:`Разворачивает стопку тостов.`},{name:`containerAriaLabel`,type:`string`,defaultValue:`"Уведомления"`,description:`Имя области уведомлений для скринридера.`},{name:`hotkey`,type:`string[]`,defaultValue:`["altKey", "KeyT"]`,description:`Сочетание, которое переводит фокус в область тостов.`},{name:`icons`,type:`ToasterProps["icons"]`,defaultValue:`toastIcons`,description:`Значки типов: SignalIcon для success, info, warning, error и Spinner для loading. Расширяй через { ...toastIcons }.`},{name:`className`,type:`string`,description:`Раскладка области тостов, добавляется к классам Toaster. Тосту и его частям раскладку передают toastOptions.className и toastOptions.classNames: отступы снаружи и место во flex. Ширину тоста, внутренние поля и высоту кнопок задаёт sonner: ширину меняй переменной --width в style.`}]},{name:`Snackbar / UndoToast`,props:[{name:`title`,type:`ReactNode`,required:!0,description:`Заголовок уведомления.`},{name:`duration`,type:`number`,defaultValue:`4000`,description:`Срок показа в миллисекундах с паузой при наведении и фокусе.`},{name:`actionLabel / onAction`,type:`string / () => void`,description:"Основная кнопка действия (`outline`); в UndoToast используется undoLabel и onUndo."},{name:`secondaryActionLabel / onSecondaryAction`,type:`string / () => void`,description:"Вторичная кнопка (`ghost`) рядом с основной в нижней строке по левому краю текста."},{name:`onDismiss`,type:`() => void`,description:`Ручное или автоматическое закрытие.`}]},{name:`Notification / NotificationCenter`,props:[{name:`items`,type:`readonly NotificationItem[]`,required:!0,description:`Список уведомлений для группировки по дням через groupNotificationsByDay.`},{name:`onMarkRead / onMarkAllRead`,type:`(id: string) => void / () => void`,description:`Отметка одного или всех уведомлений прочитанными.`},{name:`onDismiss / onClear`,type:`(id: string) => void / () => void`,description:`Удаление записи или полная очистка центра.`}]},{name:`ToastViewport`,props:[{name:`queue`,type:`ToastViewportQueue`,description:`Внешняя очередь createToastViewportQueue, переживающая повторное монтирование.`},{name:`position`,type:`"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"`,defaultValue:`"bottom-right"`,description:`Угол или край области вывода стопки.`},{name:`maxVisible`,type:`number`,defaultValue:`5`,description:`Максимум одновременно видимых уведомлений в стопке.`},{name:`stack`,type:`"expanded" | "compact"`,defaultValue:`"expanded"`,description:`Плотность стопки уведомлений.`}]}]}),related:(0,h.jsx)(u,{links:[{href:`/components/dialog`,label:`Dialog`,description:`Решение, которое нельзя пропустить, показывает окно, а не тост.`},{href:`/components/signal-icon`,label:`SignalIcon`,description:`Значки типов тоста.`},{href:`/components/spinner`,label:`Spinner`,description:`Значок загрузки в toast.promise.`}]}),children:[(0,h.jsx)(r,{id:`types`,label:`Типы тостов`,description:`Когда исход операции разный: тип задаёт значок, цвет есть только у ошибки. Многострочные тосты и тосты с двумя кнопками переносят действия в нижнюю строку по левому краю текста. Нажми кнопку, чтобы увидеть тост.`,children:(0,h.jsx)(n,{code:`<>
  <Button onClick={() => toast.success("Задача сохранена")}>Успех</Button>
  <Button onClick={() => toast.warning("Сборка идёт дольше обычного")}>Предупреждение</Button>
  <Button onClick={() => toast.error("Не удалось загрузить спринт")}>Ошибка</Button>
  <Button onClick={() => toast.error("Не удалось синхронизировать репозиторий", {
    description: "Удалённый сервер вернул 502 Bad Gateway…",
    action: { label: "Повторить", onClick: () => toast("Повторная попытка") },
    cancel: { label: "Открыть журнал", onClick: () => toast("Журнал открыт") },
  })}>Длинная ошибка (6 строк, 2 кнопки)</Button>
  <Button onClick={() => toast.info("Вышла версия 7.2")}>Сведения</Button>
</>`,children:(0,h.jsx)(a,{})})}),(0,h.jsx)(r,{id:`action`,label:`Описание и действие`,description:`Когда действие можно отменить: кнопка в тосте отменяет назначение и возвращает фокус на кнопку «Назначить».`,children:(0,h.jsx)(n,{code:`import { useRef, useState } from "react"

function AssignIncident() {
  const [assigned, setAssigned] = useState(false)
  const assignButton = useRef<HTMLButtonElement>(null)

  function assign() {
    setAssigned(true)
    toast("Инцидент назначен", {
      description: "INC-4012 передан команде платформы",
      action: {
        label: "Отменить",
        onClick: () => {
          setAssigned(false)
          assignButton.current?.focus()
          toast("Назначение отменено")
        },
      },
    })
  }

  return (
    <Button ref={assignButton} tone="neutral" variant="outline" aria-disabled={assigned} onClick={assigned ? undefined : assign}>
      Назначить
    </Button>
  )
}`,children:(0,h.jsx)(t,{})})}),(0,h.jsx)(r,{id:`promise`,label:`Тост на Promise`,description:`Когда операция идёт заметное время: тост показывает загрузку, затем успех или ошибку.`,children:(0,h.jsx)(n,{code:`toast.promise(saveSprint(), {
  loading: "Сохраняю спринт",
  success: "Спринт сохранён",
  error: "Спринт не сохранён",
})`,children:(0,h.jsx)(l,{})})}),(0,h.jsx)(r,{id:`snackbar-undo`,label:`Snackbar и UndoToast`,description:`Временные поверхности уведомлений с таймером, паузой при наведении и фокусе, кнопкой отмены и ручным закрытием.`,children:(0,h.jsx)(n,{fragment:!0,layout:`block`,code:`<Snackbar tone="ok" title="Конфигурация применена" actionLabel="Открыть" onAction={openConfig} onDismiss={dismissSnackbar} />
<UndoToast title="Задача перенесена в архив" onUndo={restoreTask} onDismiss={closeUndo} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let undo = DsUndoToast::new("archive-undo", "Задача перенесена в архив")
    .duration_ms(5000)
    .on_undo(|_window, _cx| {});`,children:(0,h.jsx)(f,{})})}),(0,h.jsx)(r,{id:`notification-center`,label:`Лента и центр уведомлений`,description:`NotificationCenter группирует записи по дням через groupNotificationsByDay, отмечает непрочитанные точкой и словом и даёт действия «Прочитать все» и «Очистить».`,children:(0,h.jsx)(n,{fragment:!0,layout:`block`,code:`<NotificationCenter
  items={items}
  onMarkRead={markRead}
  onMarkAllRead={markAllRead}
  onDismiss={dismissItem}
  onClear={clearAll}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let center = DsNotificationCenter::new("app-notifications")
    .items(vec![DsNotificationItem::new("n1", "Сборка завершена", "Сегодня").tone(DsFeedbackTone::Ok)]);`,children:(0,h.jsx)(s,{})})}),(0,h.jsx)(r,{id:`toast-viewport`,label:`Область очереди тостов`,description:`ToastViewport монтирует очередь createToastViewportQueue в одном из шести углов окна, ограничивает стопку, разделяет polite и assertive объявления и сохраняет очередь при повторном монтировании.`,children:(0,h.jsx)(n,{fragment:!0,layout:`block`,code:`const queue = createToastViewportQueue([
  { id: "a", title: "Сообщение A", tone: "ok" },
  { id: "b", title: "Сообщение B", tone: "info" },
])

<ToastViewport queue={queue} position="bottom-right" maxVisible={4} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let queue = cx.new(|_| DsToastQueue::new());
let viewport = DsToastViewport::new("app-toast-viewport", &queue)
    .position(DsToastViewportPosition::BottomRight)
    .max_visible(4);`,children:(0,h.jsx)(o,{})})})]})}export{g as default};