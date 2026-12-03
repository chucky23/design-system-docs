import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{kn as t}from"./chunk-PLRC2EL5-D6OI09nE.js";import{$ as n,Bi as r,Ia as i,Ii as a,On as o,Vi as s,ii as c,qr as l,ur as u}from"./index-BMvIVgUb.js";var d=e();function f(){return(0,d.jsxs)(l,{kind:`component`,route:`/components/separator`,description:`Тонкая линия между соседними блоками одной поверхности: горизонтальная в колонке, вертикальная в ряду.`,usage:(0,d.jsx)(i,{use:[`Граница между соседними блоками одной поверхности: группами действий, пунктами меню, колонками ряда.`],avoid:[{text:`Граница между разделами страницы: ритм задают отступы.`,instead:{href:`/patterns/section-stack`,label:`SectionStack`}},{text:`Отдельный блок с рамкой.`,instead:{href:`/components/card`,label:`Card`}}]}),example:(0,d.jsx)(o,{layout:`stack`,code:`<Body>Критичные инциденты</Body>
<Separator />
<Body>Закрытые за сегодня</Body>`,gpuiCode:`use anikin_lab_gpui::design_system::DsSeparator;

let divider = DsSeparator::new();`,children:(0,d.jsx)(s,{})}),imports:(0,d.jsx)(u,{from:`@chucky23/design-system/react`,names:[`Separator`,`Body`]}),api:(0,d.jsx)(n,{items:[{name:`Separator`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Горизонтальная линия 1 px на всю ширину или вертикальная 1 px по высоте ряда.`},{name:`label`,type:`string`,description:`Подпись в центре горизонтального разделителя. Обе линии получают одинаковую ширину.`}]}]}),related:(0,d.jsx)(c,{links:[{href:`/recipes/section-header`,label:`SectionHeaderRecipe`,description:`Заголовок раздела с линией.`},{href:`/patterns/section-stack`,label:`SectionStack`,description:`Колонка разделов с ритмом отступов.`}]}),children:[(0,d.jsx)(a,{id:`labeled`,label:`С подписью`,description:`Короткая подпись поясняет выбор между двумя соседними группами.`,children:(0,d.jsx)(o,{code:`<Separator label="или" />`,gpuiCode:`DsSeparator::new().label("или")`,children:(0,d.jsx)(t,{label:`или`})})}),(0,d.jsx)(a,{id:`vertical`,label:`Вертикальная`,description:`Когда в одном ряду стоят группы ссылок или действий. Высоту линии задаёт ряд.`,children:(0,d.jsx)(o,{code:`<div className="flex h-5 items-center gap-3">
  <span>Задачи</span>
  <Separator orientation="vertical" />
  <span>Проекты</span>
  <Separator orientation="vertical" />
  <span>Метрики</span>
</div>`,gpuiCode:`use anikin_lab_gpui::design_system::{DsSeparator, DsSeparatorOrientation};

let divider = DsSeparator::new()
    .orientation(DsSeparatorOrientation::Vertical);`,children:(0,d.jsx)(r,{})})})]})}export{f as default};