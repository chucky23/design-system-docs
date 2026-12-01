import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{On as t}from"./chunk-PZGEDZXQ-q0OQ8wnO.js";import{$ as n,Bi as r,Fa as i,Fi as a,Kr as o,On as s,lr as c,ri as l,zi as u}from"./index-Dfj1zuQd.js";var d=e();function f(){return(0,d.jsxs)(o,{kind:`component`,route:`/components/separator`,description:`Тонкая линия между соседними блоками одной поверхности: горизонтальная в колонке, вертикальная в ряду.`,usage:(0,d.jsx)(i,{use:[`Граница между соседними блоками одной поверхности: группами действий, пунктами меню, колонками ряда.`],avoid:[{text:`Граница между разделами страницы: ритм задают отступы.`,instead:{href:`/patterns/section-stack`,label:`SectionStack`}},{text:`Отдельный блок с рамкой.`,instead:{href:`/components/card`,label:`Card`}}]}),example:(0,d.jsx)(s,{layout:`stack`,code:`<Body>Критичные инциденты</Body>
<Separator />
<Body>Закрытые за сегодня</Body>`,gpuiCode:`use anikin_lab_gpui::design_system::DsSeparator;

let divider = DsSeparator::new();`,children:(0,d.jsx)(r,{})}),imports:(0,d.jsx)(c,{from:`@chucky23/design-system/react`,names:[`Separator`,`Body`]}),api:(0,d.jsx)(n,{items:[{name:`Separator`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Горизонтальная линия 1 px на всю ширину или вертикальная 1 px по высоте ряда.`},{name:`label`,type:`string`,description:`Подпись в центре горизонтального разделителя. Обе линии получают одинаковую ширину.`}]}]}),related:(0,d.jsx)(l,{links:[{href:`/recipes/section-header`,label:`SectionHeaderRecipe`,description:`Заголовок раздела с линией.`},{href:`/patterns/section-stack`,label:`SectionStack`,description:`Колонка разделов с ритмом отступов.`}]}),children:[(0,d.jsx)(a,{id:`labeled`,label:`С подписью`,description:`Короткая подпись поясняет выбор между двумя соседними группами.`,children:(0,d.jsx)(s,{code:`<Separator label="или" />`,gpuiCode:`DsSeparator::new().label("или")`,children:(0,d.jsx)(t,{label:`или`})})}),(0,d.jsx)(a,{id:`vertical`,label:`Вертикальная`,description:`Когда в одном ряду стоят группы ссылок или действий. Высоту линии задаёт ряд.`,children:(0,d.jsx)(s,{code:`<div className="flex h-5 items-center gap-3">
  <span>Задачи</span>
  <Separator orientation="vertical" />
  <span>Проекты</span>
  <Separator orientation="vertical" />
  <span>Метрики</span>
</div>`,gpuiCode:`use anikin_lab_gpui::design_system::{DsSeparator, DsSeparatorOrientation};

let divider = DsSeparator::new()
    .orientation(DsSeparatorOrientation::Vertical);`,children:(0,d.jsx)(u,{})})})]})}export{f as default};