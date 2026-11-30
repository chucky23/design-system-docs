import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Oo as t,_i as n,bi as r,fi as i,gi as a,hi as o,mi as s,vi as c,xi as l,yi as u,za as d}from"./chunk-TOQQD6WL-Dgp9weOj.js";import{S as f}from"./chunk-3H2H6XYV-DaQAOnDK.js";import{Ct as p,Ht as m,N as h,Pt as g,Sn as _,gn as v,lt as y,tr as b}from"./index-I_N8lsUq.js";var x=e();function S(){return(0,x.jsxs)(g,{kind:`component`,route:`/components/sheet`,description:`Панель у края окна для длинной формы, которой тесно в диалоге. Пока она открыта, страница затемнена и недоступна.`,usage:(0,x.jsx)(b,{use:[`Форма или задача вне коллекции, при которой экран остаётся виден.`,`Длинная форма, которой тесно в диалоге.`],avoid:[{text:`Свойства выбранной записи реестра: инспектор типа экрана.`,instead:{href:`/screens/registry`,label:`Реестр`}},{text:`Короткое подтверждение.`,instead:{href:`/components/alert-dialog`,label:`AlertDialog`}}]}),example:(0,x.jsx)(y,{layout:`block`,code:`<Sheet>
  <SheetTrigger render={<Button />}>Править инцидент</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Правка инцидента</SheetTitle>
      <SheetDescription>Название и командир.</SheetDescription>
    </SheetHeader>
    <FieldRecipe label="Название" htmlFor="title" className={layoutClassName("px-4")}>
      <Input id="title" defaultValue="Таймаут шлюза API" />
    </FieldRecipe>
    <FieldRecipe label="Командир" htmlFor="owner" className={layoutClassName("px-4")}>
      <Input id="owner" defaultValue="@alice" />
    </FieldRecipe>
    <SheetFooter>
      <SheetClose render={<Button tone="neutral" variant="outline" />}>Отменить</SheetClose>
      <SheetClose render={<Button />}>Сохранить</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::div;

let sheet = DsSheet::new("edit-incident")
    .title("Правка инцидента")
    .description("Название и командир.")
    .side(DsSheetSide::Right)
    .body(|_window, _cx| DsField::new("Название").control(div()))
    .footer(|_window, _cx| {
        DsButton::new("save")
            .label("Сохранить")
            .tone(DsButtonTone::Primary)
            .variant(DsButtonVariant::Solid)
    });

DsSheetHost::mount(sheet, restore_focus, window, cx);`,children:(0,x.jsx)(_,{})}),imports:(0,x.jsx)(p,{code:`import { layoutClassName } from "@chucky23/design-system"
import {
  Button, Input, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger,
} from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes/field"`}),api:(0,x.jsx)(h,{items:[{name:`Sheet`,props:[{name:`open`,type:`boolean`,description:`Управляемое состояние, вместе с onOpenChange.`},{name:`defaultOpen`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние без управления.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Вызывается при открытии и закрытии.`},{name:`modal`,type:`boolean`,defaultValue:`true`,description:`Блокирует страницу под панелью и держит фокус внутри.`}]},{name:`SheetContent`,props:[{name:`side`,type:`"top" | "right" | "bottom" | "left"`,defaultValue:`"right"`,description:`Край, с которого выезжает панель.`},{name:`showCloseButton`,type:`boolean`,defaultValue:`true`,description:`Крестик в углу панели.`},{name:`closeLabel`,type:`string`,defaultValue:`"Закрыть"`,description:`Имя крестика для скринридера на языке приложения.`}]},{name:`SheetTrigger, SheetClose`,props:[{name:`render`,type:`ReactElement`,description:`Элемент вместо кнопки по умолчанию: render={<Button />}.`}]}]}),related:(0,x.jsx)(m,{links:[{href:`/components/detail-panel`,label:`DetailPanel`,description:`Панель свойств выбранной сущности на базе Sheet.`},{href:`/components/drawer`,label:`Drawer`,description:`Короткое подтверждение у нижнего края.`},{href:`/components/dialog`,label:`Dialog`,description:`Окно по центру для короткой формы.`},{href:`/screens/registry`,label:`Реестр`,description:`Выбранную строку показывает инспектор экрана, а не Sheet.`}]}),children:[(0,x.jsx)(v,{id:`open`,label:`Открытие по кнопке`,description:`Когда правку запускает кнопка на странице. Поля стоят в теле панели с отступом раскладки px-4: у SheetContent своих отступов нет. В SheetFooter только действия.`,children:(0,x.jsx)(y,{code:`<Sheet>
  <SheetTrigger render={<Button tone="neutral" variant="outline" />}>Править инцидент</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Правка инцидента</SheetTitle>
      <SheetDescription>Название инцидента.</SheetDescription>
    </SheetHeader>
    <FieldRecipe label="Название" htmlFor="sheet-title" className={layoutClassName("px-4")}>
      <Input id="sheet-title" defaultValue="Таймаут шлюза API" />
    </FieldRecipe>
    <SheetFooter>
      <SheetClose render={<Button tone="neutral" variant="outline" />}>Отменить</SheetClose>
      <SheetClose render={<Button />}>Сохранить</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,children:(0,x.jsxs)(s,{children:[(0,x.jsx)(l,{render:(0,x.jsx)(d,{tone:`neutral`,variant:`outline`}),children:`Править инцидент`}),(0,x.jsxs)(a,{children:[(0,x.jsxs)(u,{children:[(0,x.jsx)(r,{children:`Правка инцидента`}),(0,x.jsx)(n,{children:`Название инцидента.`})]}),(0,x.jsx)(f,{label:`Название`,htmlFor:`sheet-title`,className:t(`px-4`),children:(0,x.jsx)(i,{id:`sheet-title`,defaultValue:`Таймаут шлюза API`})}),(0,x.jsxs)(c,{children:[(0,x.jsx)(o,{render:(0,x.jsx)(d,{tone:`neutral`,variant:`outline`}),children:`Отменить`}),(0,x.jsx)(o,{render:(0,x.jsx)(d,{}),children:`Сохранить`})]})]})]})})}),(0,x.jsx)(v,{id:`sides`,label:`Края`,description:`Когда панель должна стоять у определённого края: фильтры слева, журнал снизу. Боковые панели узкие, верхняя и нижняя тянутся на всю ширину.`,children:(0,x.jsxs)(y,{code:`<Sheet>
  <SheetTrigger render={<Button tone="neutral" variant="outline" />}>Слева</SheetTrigger>
  <SheetContent side="left">
    <SheetHeader><SheetTitle>Фильтры</SheetTitle></SheetHeader>
  </SheetContent>
</Sheet>
<Sheet>
  <SheetTrigger render={<Button tone="neutral" variant="outline" />}>Снизу</SheetTrigger>
  <SheetContent side="bottom">
    <SheetHeader><SheetTitle>Журнал действий</SheetTitle></SheetHeader>
  </SheetContent>
</Sheet>`,children:[(0,x.jsxs)(s,{children:[(0,x.jsx)(l,{render:(0,x.jsx)(d,{tone:`neutral`,variant:`outline`}),children:`Слева`}),(0,x.jsx)(a,{side:`left`,children:(0,x.jsx)(u,{children:(0,x.jsx)(r,{children:`Фильтры`})})})]}),(0,x.jsxs)(s,{children:[(0,x.jsx)(l,{render:(0,x.jsx)(d,{tone:`neutral`,variant:`outline`}),children:`Снизу`}),(0,x.jsx)(a,{side:`bottom`,children:(0,x.jsx)(u,{children:(0,x.jsx)(r,{children:`Журнал действий`})})})]})]})})]})}export{S as default};