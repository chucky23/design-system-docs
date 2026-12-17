import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ar as t,Fn as n,Wa as r,Wi as i,Za as a,_r as o,ei as s,et as c,fi as l,yr as u}from"./index-CxmXYwmG.js";var d=e();function f(){return(0,d.jsxs)(s,{kind:`component`,route:`/components/write-error`,description:`Отказ записи на месте действия: причина и «Повторить» сразу под полем, строкой или кнопкой, которые писали данные. Ввод остаётся, тост не нужен. Состояние даёт хук useWriteOperation.`,example:(0,d.jsx)(n,{code:`import { useWriteOperation } from "@chucky23/design-system/hooks"
import { Button, WriteError } from "@chucky23/design-system/react"
import { WorkspaceQuickCreate } from "@chucky23/design-system/patterns/workspace"

// Хранилище задач приложения: любая запись, которая возвращает Promise.
declare const store: { createTask: (title: string) => Promise<void>; rename: (id: string, title: string) => Promise<void> }

// Быстрое создание само показывает ожидание, отказ и «Повторить»: onCreate возвращает Promise записи.
<WorkspaceQuickCreate label="Новая задача" onCreate={title => store.createTask(title)} />

// Своё действие записи — тот же хук и та же строка отказа.
function Rename({ id, title }: { id: string; title: string }) {
  const save = useWriteOperation((next: string) => store.rename(id, next))
  return <>
    <Button loading={save.pending} onClick={() => void save.run(title)}>Сохранить</Button>
    {save.status === "error" && <WriteError onRetry={() => void save.retry()}>
      {save.reason ? \`Не сохранено: \${save.reason}\` : "Не удалось сохранить"}
    </WriteError>}
  </>
}`,children:(0,d.jsx)(a,{})}),imports:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(o,{from:`@chucky23/design-system/react`,names:[`WriteError`,`InlineMessage`,`StatusMessage`,`SavingIndicator`,`SyncStatus`,`ConnectionStatus`]}),(0,d.jsx)(o,{from:`@chucky23/design-system/hooks`,names:[`useWriteOperation`]})]}),usage:(0,d.jsx)(r,{use:[`Действие записало данные, а хранилище отказало: создание, переименование, сохранение поля.`,`Нужно назвать причину и дать повтор там, где остался ввод.`],avoid:[{text:`Данные страницы или раздела не загрузились.`,instead:{href:`/components/error-state`,label:`ErrorState`}},{text:`Значение поля не прошло проверку до записи.`,instead:{href:`/recipes/field`,label:`FieldRecipe`}},{text:`Запись удалась, и её можно отменить.`,instead:{href:`/components/sonner`,label:`Toaster`}}]}),api:(0,d.jsx)(c,{items:[{name:`WriteError`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Что не записалось и почему: «Задача не создана: хранилище не ответило». Диктор читает текст при появлении.`},{name:`onRetry`,type:`() => void`,description:`«Повторить» в той же строке. Нажатие указателем оставляет фокус в поле. Без него строка только сообщает: так делают, когда рядом уже есть кнопка отправки.`},{name:`retryLabel`,type:`string`,defaultValue:`"Повторить"`,description:`Подпись повтора на языке приложения.`},{name:`messageId`,type:`string`,description:`id текста: поле ссылается на него через aria-describedby.`}]},{name:`useWriteOperation(write)`,props:[{name:`status`,type:`"idle" | "pending" | "error"`,description:`Нет записи, запись ждёт хранилища, хранилище отказало.`},{name:`pending`,type:`boolean`,description:`Для loading кнопки и aria-busy поля.`},{name:`reason`,type:`string | undefined`,description:`Причина отказа: строка, которой отклонён Promise, или message ошибки.`},{name:`run`,type:`(...args) => Promise<"done" | "failed" | "busy">`,description:`Запускает запись. Пока предыдущая идёт, возвращает "busy" и ничего не пишет: повторный Enter не создаёт дубль.`},{name:`retry`,type:`() => Promise<…>`,description:`Повторяет последнюю запись с теми же аргументами.`},{name:`reset`,type:`() => void`,description:`Снимает отказ, например когда пользователь закрыл поле.`}]}]}),related:(0,d.jsx)(l,{links:[{href:`/screens/registry`,label:`Реестр`,description:`WorkspaceQuickCreate в конце списка пишет по тому же паттерну.`},{href:`/screens/board`,label:`Доска`,description:`Черновик карточки колонки: ожидание, отказ и повтор на месте.`},{href:`/components/sonner`,label:`Toaster`,description:`Тост с «Отменить» после успешной обратимой записи.`}]}),children:[(0,d.jsx)(i,{id:`inline-status`,label:`InlineMessage и StatusMessage`,description:`Компактные сообщения у контрола и строковые статусы с цветной точкой и доступным объявлением смены состояния.`,children:(0,d.jsx)(n,{layout:`block`,code:`<>
  <InlineMessage tone="ok">Адрес свободен и готов к сохранению.</InlineMessage>
  <StatusMessage tone="ok" label="Проверено" detail="14:32" />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let inline = DsInlineMessage::new("slug-ok", "Адрес свободен").tone(DsFeedbackTone::Ok);
let status = DsStatusMessage::new("pub-status", "Проверено").tone(DsFeedbackTone::Ok).detail("14:32");`,children:(0,d.jsx)(u,{})})}),(0,d.jsx)(i,{id:`live-indicators`,label:`Сохранение, синхронизация и сеть`,description:`SavingIndicator, SyncStatus и ConnectionStatus отображают текущее состояние точкой и словом с действием повтора при сбое.`,children:(0,d.jsx)(n,{layout:`block`,code:`<>
  <SavingIndicator state="saved" />
  <SyncStatus state="synced" lastSynced="14:32" />
  <ConnectionStatus state="online" />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let saving = DsSavingIndicator::new("doc-save", DsSavingState::Saved);
let sync = DsSyncStatus::new("doc-sync", DsSyncState::Synced).last_synced("14:32");
let net = DsConnectionStatus::new("net-state", DsConnectionState::Online);`,children:(0,d.jsx)(t,{})})})]})}export{f as default};