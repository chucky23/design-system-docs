import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ko as t,Sn as n,_o as r,bn as i,ci as a,vn as o,xn as s,yn as c}from"./chunk-KLVCLGPP-bgh6Hqdv.js";import{_h as l}from"./chunk-CXMEKEBD-CYCBH3h7.js";import{o as u,r as d,s as f,t as p}from"./chunk-CRMTNLGF-fC9kxf2t.js";import{Fn as m,Wa as h,Wi as g,_r as _,ei as v,et as y,fi as b}from"./index-zicqrgCX.js";var x=e();function S(){return(0,x.jsxs)(v,{kind:`component`,route:`/components/empty-state`,description:`Объясняет, почему список пуст, и предлагает следующий шаг.`,usage:(0,x.jsx)(h,{use:[`Пустой список, поиск без результатов, раздел без данных: причина и следующий шаг.`,`Размер по весу пустоты: default — главная коллекция экрана, compact — необязательный раздел карточки или документа, inline — необязательное поле в строке свойства.`],avoid:[{text:`Данные не загрузились.`,instead:{href:`/components/error-state`,label:`ErrorState`}},{text:`Пустая коллекция в реестре или доске: тип экрана показывает её через empty.`,instead:{href:`/screens/registry`,label:`Реестр`}}]}),example:(0,x.jsx)(m,{layout:`block`,code:`<EmptyState
  icon={<FolderIcon />}
  title="Задач пока нет"
  description="Создай первую задачу, и она появится в реестре."
  action={<Button>Создать задачу</Button>}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let empty = DsEmptyState::new("Задач пока нет")
    .icon(IconName::Inbox)
    .description("Создай первую задачу, и она появится в реестре.")
    .action(
        DsButton::new("create-task")
            .label("Создать задачу")
            .tone(DsButtonTone::Primary)
            .variant(DsButtonVariant::Solid),
    );`,children:(0,x.jsx)(o,{icon:(0,x.jsx)(r,{}),title:`Задач пока нет`,description:`Создай первую задачу, и она появится в реестре.`,action:(0,x.jsx)(a,{children:`Создать задачу`})})}),imports:(0,x.jsx)(_,{code:`import {
  Button, Card, CardContent, CardHeader, CardTitle, EmptyState, EmptyStateIcon, EmptyStateTitle,
  EmptyStateDescription, EmptyStateAction, PropertyField,
} from "@chucky23/design-system/react"
import { FolderIcon, SearchIcon } from "@chucky23/design-system/icons"`}),api:(0,x.jsx)(y,{items:[{name:`EmptyState`,props:[{name:`title`,type:`ReactNode`,description:`Заголовок. Игнорируется, если переданы children.`},{name:`description`,type:`ReactNode`,description:`Причина и подсказка, до 24rem по ширине.`},{name:`size`,type:`"default" | "compact" | "inline"`,defaultValue:`"default"`,description:`Вес пустоты. default — главная коллекция: значок, заголовок, описание, кнопка. compact — необязательный раздел: одна приглушённая строка без значка. inline — строка свойства «Файлов нет · Прикрепить». В тихих размерах действие — кнопка ghost или link.`},{name:`icon`,type:`ReactNode`,description:`Значок в круге 28 px. В размерах compact и inline не рисуется.`},{name:`illustration`,type:`ReactNode`,description:`Рисунок 160 px над заголовком, например EmptyListIllustration. Заменяет icon, только в размере default, скрыт от экранного диктора.`},{name:`action`,type:`ReactNode`,description:`Главное действие, обычно Button.`},{name:`headingLevel`,type:`2 | 3 | 4`,defaultValue:`2`,description:`Уровень заголовка в короткой записи.`},{name:`children`,type:`ReactNode`,description:`Составная запись из частей ниже. Нельзя смешивать с title, description, icon и action.`}]},{name:`EmptyStateIcon, EmptyStateIllustration, EmptyStateTitle, EmptyStateDescription, EmptyStateAction`,props:[{name:`children`,type:`ReactNode`,description:`Содержимое части. EmptyStateTitle рисует h3.`}]}]}),related:(0,x.jsx)(b,{links:[{href:`/components/error-state`,label:`ErrorState`,description:`Сбой вместо пустоты.`},{href:`/components/skeleton`,label:`Skeleton`,description:`Заглушка, пока данные грузятся.`},{href:`/foundations/illustrations`,label:`Иллюстрации`,description:`Рисунки пустых состояний для пропа illustration.`},{href:`/screens/registry`,label:`Реестр`,description:`Экран, в слот которого встаёт пустое состояние.`}]}),children:[(0,x.jsxs)(g,{id:`sizes`,label:`Размеры`,description:`Размер выбирают по тому, насколько пустота важна. Крупный блок оставь главной коллекции экрана, необязательные разделы и поля пустеют тихо.`,children:[(0,x.jsx)(m,{title:`Главная коллекция: default`,layout:`block`,code:`<EmptyState
  icon={<FolderIcon />}
  title="В спринте 24 нет задач"
  description="Перенеси задачи из бэклога или создай новую."
  action={<Button>Создать задачу</Button>}
/>`,children:(0,x.jsx)(o,{icon:(0,x.jsx)(r,{}),title:`В спринте 24 нет задач`,description:`Перенеси задачи из бэклога или создай новую.`,action:(0,x.jsx)(a,{children:`Создать задачу`})})}),(0,x.jsx)(m,{title:`Раздел карточки: compact`,layout:`stack`,code:`<Card size="sm">
  <CardHeader><CardTitle>Вложения</CardTitle></CardHeader>
  <CardContent>
    <EmptyState
      size="compact"
      title="Файлов пока нет"
      action={<Button tone="neutral" variant="ghost" size="xs">Прикрепить</Button>}
    />
  </CardContent>
</Card>`,children:(0,x.jsxs)(p,{size:`sm`,className:`w-full`,children:[(0,x.jsx)(u,{children:(0,x.jsx)(f,{children:`Вложения`})}),(0,x.jsx)(d,{children:(0,x.jsx)(o,{size:`compact`,title:`Файлов пока нет`,action:(0,x.jsx)(a,{tone:`neutral`,variant:`ghost`,size:`xs`,children:`Прикрепить`})})})]})}),(0,x.jsx)(m,{title:`Необязательное поле: inline`,layout:`stack`,code:`<PropertyField label="Ревьюер">
  <EmptyState
    size="inline"
    title="Не назначен"
    action={<Button variant="link" size="xs">Назначить</Button>}
  />
</PropertyField>`,children:(0,x.jsx)(l,{label:`Ревьюер`,children:(0,x.jsx)(o,{size:`inline`,title:`Не назначен`,action:(0,x.jsx)(a,{variant:`link`,size:`xs`,children:`Назначить`})})})})]}),(0,x.jsx)(g,{id:`composed`,label:`По частям`,description:`Когда части требуют своей разметки, например заголовок другого уровня или две кнопки.`,children:(0,x.jsx)(m,{layout:`block`,code:`<EmptyState>
  <EmptyStateIcon><SearchIcon /></EmptyStateIcon>
  <EmptyStateTitle>Ничего не найдено</EmptyStateTitle>
  <EmptyStateDescription>Измени запрос или сбрось фильтры.</EmptyStateDescription>
  <EmptyStateAction><Button tone="neutral" variant="outline">Сбросить фильтры</Button></EmptyStateAction>
</EmptyState>`,children:(0,x.jsxs)(o,{children:[(0,x.jsx)(s,{children:(0,x.jsx)(t,{})}),(0,x.jsx)(n,{children:`Ничего не найдено`}),(0,x.jsx)(i,{children:`Измени запрос или сбрось фильтры.`}),(0,x.jsx)(c,{children:(0,x.jsx)(a,{tone:`neutral`,variant:`outline`,children:`Сбросить фильтры`})})]})})})]})}export{S as default};