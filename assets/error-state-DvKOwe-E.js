import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{ci as t,cn as n,dn as r,ln as i,sn as a,un as o}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{t as s}from"./chunk-RQRM64YP-cqWxwEvl.js";import{Fn as c,Nn as l,Wa as u,Wi as d,_r as f,ei as p,et as m,fi as h,ot as g}from"./index-zicqrgCX.js";var _=e();function v(){return(0,_.jsxs)(p,{kind:`component`,route:`/components/error-state`,description:`Сообщает, что данные не загрузились, и даёт запросить их снова. Бери его вместо содержимого страницы или раздела.`,usage:(0,_.jsx)(u,{use:[`Данные страницы или раздела не загрузились, и их можно запросить снова.`],avoid:[{text:`Ошибка проверки поля.`,instead:{href:`/recipes/field`,label:`FieldRecipe`}},{text:`Результат операции, который не мешает работе.`,instead:{href:`/components/sonner`,label:`Toaster`}},{text:`Пустой список без ошибки.`,instead:{href:`/components/empty-state`,label:`EmptyState`}}]}),example:(0,_.jsx)(c,{layout:`block`,code:`<ErrorState
  title="Не удалось загрузить задачи"
  description="Сервер не ответил за 10 с. Проверь подключение к сети и нажми «Повторить»."
  action={<Button tone="neutral" variant="outline">Повторить</Button>}
/>`,children:(0,_.jsx)(a,{title:`Не удалось загрузить задачи`,description:`Сервер не ответил за 10 с. Проверь подключение к сети и нажми «Повторить».`,action:(0,_.jsx)(t,{tone:`neutral`,variant:`outline`,children:`Повторить`})})}),imports:(0,_.jsx)(f,{from:`@chucky23/design-system/react`,names:[`Button`,`ErrorState`,`ErrorStateIcon`,`ErrorStateTitle`,`ErrorStateDescription`,`ErrorStateAction`,`SignalIcon`,`ErrorView`,`NotFound`,`NoPermission`,`Maintenance`,`Offline`,`ErrorBoundary`,`Result`,`ConfirmationCard`]}),api:(0,_.jsx)(m,{items:[{name:`ErrorState`,props:[{name:`title`,type:`ReactNode`,description:`Заголовок. Игнорируется, если переданы children.`},{name:`description`,type:`ReactNode`,description:`Что произошло и что делать.`},{name:`icon`,type:`ReactNode`,description:`Значок. Без значения — декоративный SignalIcon err: ошибку называет заголовок.`},{name:`illustration`,type:`ReactNode`,description:`Рисунок 160 px над заголовком, например LoadErrorIllustration. Заменяет значок: знак ошибки уже в рисунке. Скрыт от экранного диктора.`},{name:`action`,type:`ReactNode`,description:`Действие, обычно повтор.`},{name:`headingLevel`,type:`2 | 3 | 4`,defaultValue:`2`,description:`Уровень заголовка в короткой записи.`},{name:`children`,type:`ReactNode`,description:`Составная запись из частей ниже. Нельзя смешивать с title, description, icon и action.`}]},{name:`ErrorStateIcon, ErrorStateIllustration, ErrorStateTitle, ErrorStateDescription, ErrorStateAction`,props:[{name:`children`,type:`ReactNode`,description:`Содержимое части. ErrorStateIcon без children рисует SignalIcon err.`}]}]}),related:(0,_.jsx)(h,{links:[{href:`/components/empty-state`,label:`EmptyState`,description:`Пустой список без ошибки.`},{href:`/components/signal-icon`,label:`SignalIcon`,description:`Значок по умолчанию.`},{href:`/foundations/illustrations`,label:`Иллюстрации`,description:`Рисунки ошибок для пропа illustration.`},{href:`/recipes/feedback`,label:`FeedbackRecipe`,description:`Ошибка внутри формы, не на весь экран.`}]}),children:[(0,_.jsx)(d,{id:`composed`,label:`По частям`,description:`Когда повтор не поможет и нужно другое действие: здесь запрос доступа вместо «Повторить».`,children:(0,_.jsx)(c,{layout:`block`,code:`<ErrorState>
  <ErrorStateIcon><SignalIcon tone="err" aria-hidden="true" /></ErrorStateIcon>
  <ErrorStateTitle>Нет доступа к проекту</ErrorStateTitle>
  <ErrorStateDescription>Попроси владельца проекта добавить тебя в команду.</ErrorStateDescription>
  <ErrorStateAction><Button tone="neutral" variant="outline">Запросить доступ</Button></ErrorStateAction>
</ErrorState>`,children:(0,_.jsxs)(a,{children:[(0,_.jsx)(o,{children:(0,_.jsx)(s,{tone:`err`,"aria-hidden":`true`})}),(0,_.jsx)(r,{children:`Нет доступа к проекту`}),(0,_.jsx)(i,{children:`Попроси владельца проекта добавить тебя в команду.`}),(0,_.jsx)(n,{children:(0,_.jsx)(t,{tone:`neutral`,variant:`outline`,children:`Запросить доступ`})})]})})}),(0,_.jsx)(d,{id:`error-views`,label:`Экраны 404, 403, работ и офлайна`,description:`ErrorView и готовые пресеты NotFound (404), NoPermission (403), Maintenance и Offline объясняют причину и предлагают доступное действие.`,children:(0,_.jsx)(c,{layout:`block`,code:`<>
  <NotFound action={<Button tone="neutral" variant="outline">В реестр</Button>} />
  <NoPermission action={<Button tone="neutral" variant="outline">Запросить доступ</Button>} />
  <Maintenance />
  <Offline />
  <ErrorView code="500" title="Сбой загрузки" description="Повторите запрос позже." />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let not_found = DsNotFound::new("missing-doc");
let forbidden = DsNoPermission::new("private-doc");`,children:(0,_.jsx)(l,{})})}),(0,_.jsx)(d,{id:`result-confirmation`,label:`ErrorBoundary, Result и ConfirmationCard`,description:`ErrorBoundary принимает Result, один раз логирует ошибку и показывает fallback; Result подводит итог операции; ConfirmationCard подтверждает действие внутри страницы.`,children:(0,_.jsx)(c,{fragment:!0,layout:`block`,code:`<ErrorBoundary result={{ ok: false, error: "Сбой чтения" }} onError={logOnce}>
  <Result status="success" title="Импорт завершён" />
</ErrorBoundary>
<ConfirmationCard
  tone="danger"
  title="Удалить черновик релиза?"
  consequences="Несохранённые примечания будут удалены."
  onConfirm={removeDraft}
  onCancel={cancel}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let boundary = DsErrorBoundary::new("catalog-boundary", Err::<(), &str>("Сбой чтения"), |_| div().into_any_element());
let confirm = DsConfirmationCard::new("delete-draft", "Удалить черновик?", "Действие необратимо.").danger(true);`,children:(0,_.jsx)(g,{})})})]})}export{v as default};