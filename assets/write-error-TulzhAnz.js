import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Ki as n,br as r,eo as i,et as a,jr as o,mi as s,ni as c,qa as l,vr as u}from"./index-C9Nott8Z.js";var d=e();function f(){return(0,d.jsxs)(c,{kind:`component`,route:`/components/write-error`,description:`Отказ записи на месте действия: причина и «Повторить» сразу под полем, строкой или кнопкой, которые писали данные. Ввод остаётся, тост не нужен. Состояние даёт хук useWriteOperation.`,example:(0,d.jsx)(t,{code:`import { useWriteOperation } from "@chucky23/design-system/hooks"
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
}`,children:(0,d.jsx)(i,{})}),imports:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(u,{from:`@chucky23/design-system/react`,names:[`WriteError`,`InlineMessage`,`StatusMessage`,`SavingIndicator`,`SyncStatus`,`ConnectionStatus`]}),(0,d.jsx)(u,{from:`@chucky23/design-system/hooks`,names:[`useWriteOperation`]})]}),usage:(0,d.jsx)(l,{use:[`Действие записало данные, а хранилище отказало: создание, переименование, сохранение поля.`,`Нужно назвать причину и дать повтор там, где остался ввод.`],avoid:[{text:`Данные страницы или раздела не загрузились.`,instead:{href:`/components/error-state`,label:`ErrorState`}},{text:`Значение поля не прошло проверку до записи.`,instead:{href:`/recipes/field`,label:`FieldRecipe`}},{text:`Запись удалась, и её можно отменить.`,instead:{href:`/components/sonner`,label:`Toaster`}}]}),api:(0,d.jsx)(a,{items:[{name:`WriteError`,props:[{name:`children`,type:`ReactNode`,required:!0,description:`Что не записалось и почему: «Задача не создана: хранилище не ответило». Диктор читает текст при появлении.`},{name:`onRetry`,type:`() => void`,description:`«Повторить» в той же строке. Нажатие указателем оставляет фокус в поле. Без него строка только сообщает: так делают, когда рядом уже есть кнопка отправки.`},{name:`retryLabel`,type:`string`,defaultValue:`"Повторить"`,description:`Подпись повтора на языке приложения.`},{name:`messageId`,type:`string`,description:`id текста: поле ссылается на него через aria-describedby.`}]},{name:`useWriteOperation(write)`,props:[{name:`status`,type:`"idle" | "pending" | "error"`,description:`Нет записи, запись ждёт хранилища, хранилище отказало.`},{name:`pending`,type:`boolean`,description:`Для loading кнопки и aria-busy поля.`},{name:`reason`,type:`string | undefined`,description:`Причина отказа: строка, которой отклонён Promise, или message ошибки.`},{name:`run`,type:`(...args) => Promise<"done" | "failed" | "busy">`,description:`Запускает запись. Пока предыдущая идёт, возвращает "busy" и ничего не пишет: повторный Enter не создаёт дубль.`},{name:`retry`,type:`() => Promise<…>`,description:`Повторяет последнюю запись с теми же аргументами.`},{name:`reset`,type:`() => void`,description:`Снимает отказ, например когда пользователь закрыл поле.`}]}]}),related:(0,d.jsx)(s,{links:[{href:`/screens/registry`,label:`Реестр`,description:`WorkspaceQuickCreate в конце списка пишет по тому же паттерну.`},{href:`/screens/board`,label:`Доска`,description:`Черновик карточки колонки: ожидание, отказ и повтор на месте.`},{href:`/components/sonner`,label:`Toaster`,description:`Тост с «Отменить» после успешной обратимой записи.`}]}),children:[(0,d.jsx)(n,{id:`inline-status`,label:`InlineMessage и StatusMessage`,description:`Компактные сообщения у контрола и строковые статусы с цветной точкой и доступным объявлением смены состояния.`,children:(0,d.jsx)(t,{layout:`block`,code:`<>
  <InlineMessage tone="ok">Адрес свободен и готов к сохранению.</InlineMessage>
  <StatusMessage tone="ok" label="Проверено" detail="14:32" />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let inline = DsInlineMessage::new("slug-ok", "Адрес свободен").tone(DsFeedbackTone::Ok);
let status = DsStatusMessage::new("pub-status", "Проверено").tone(DsFeedbackTone::Ok).detail("14:32");`,children:(0,d.jsx)(r,{})})}),(0,d.jsx)(n,{id:`live-indicators`,label:`Сохранение, синхронизация и сеть`,description:`SavingIndicator, SyncStatus и ConnectionStatus отображают текущее состояние точкой и словом с действием повтора при сбое.`,children:(0,d.jsx)(t,{layout:`block`,code:`<>
  <SavingIndicator state="saved" />
  <SyncStatus state="synced" lastSynced="14:32" />
  <ConnectionStatus state="online" />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let saving = DsSavingIndicator::new("doc-save", DsSavingState::Saved);
let sync = DsSyncStatus::new("doc-sync", DsSyncState::Synced).last_synced("14:32");
let net = DsConnectionStatus::new("net-state", DsConnectionState::Online);`,children:(0,d.jsx)(o,{})})})]})}export{f as default};