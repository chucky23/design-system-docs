import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Nr as t}from"./chunk-TOQQD6WL-Dgp9weOj.js";import{Ct as n,Ht as r,N as i,Pt as a,bn as o,gn as s,lt as c,tr as l,xn as u}from"./index-CZRb4J_a.js";var d=e();function f(){return(0,d.jsxs)(a,{kind:`component`,route:`/components/separator`,description:`Тонкая линия между соседними блоками одной поверхности: горизонтальная в колонке, вертикальная в ряду.`,usage:(0,d.jsx)(l,{use:[`Граница между соседними блоками одной поверхности: группами действий, пунктами меню, колонками ряда.`],avoid:[{text:`Граница между разделами страницы: ритм задают отступы.`,instead:{href:`/patterns/section-stack`,label:`SectionStack`}},{text:`Отдельный блок с рамкой.`,instead:{href:`/components/card`,label:`Card`}}]}),example:(0,d.jsx)(c,{layout:`stack`,code:`<Body>Критичные инциденты</Body>
<Separator />
<Body>Закрытые за сегодня</Body>`,gpuiCode:`use anikin_lab_gpui::design_system::DsSeparator;

let divider = DsSeparator::new();`,children:(0,d.jsx)(u,{})}),imports:(0,d.jsx)(n,{from:`@chucky23/design-system/react`,names:[`Separator`,`Body`]}),api:(0,d.jsx)(i,{items:[{name:`Separator`,props:[{name:`orientation`,type:`"horizontal" | "vertical"`,defaultValue:`"horizontal"`,description:`Горизонтальная линия 1 px на всю ширину или вертикальная 1 px по высоте ряда.`},{name:`label`,type:`string`,description:`Подпись в центре горизонтального разделителя. Обе линии получают одинаковую ширину.`}]}]}),related:(0,d.jsx)(r,{links:[{href:`/recipes/section-header`,label:`SectionHeaderRecipe`,description:`Заголовок раздела с линией.`},{href:`/patterns/section-stack`,label:`SectionStack`,description:`Колонка разделов с ритмом отступов.`}]}),children:[(0,d.jsx)(s,{id:`labeled`,label:`С подписью`,description:`Короткая подпись поясняет выбор между двумя соседними группами.`,children:(0,d.jsx)(c,{code:`<Separator label="или" />`,gpuiCode:`DsSeparator::new().label("или")`,children:(0,d.jsx)(t,{label:`или`})})}),(0,d.jsx)(s,{id:`vertical`,label:`Вертикальная`,description:`Когда в одном ряду стоят группы ссылок или действий. Высоту линии задаёт ряд.`,children:(0,d.jsx)(c,{code:`<div className="flex h-5 items-center gap-3">
  <span>Задачи</span>
  <Separator orientation="vertical" />
  <span>Проекты</span>
  <Separator orientation="vertical" />
  <span>Метрики</span>
</div>`,gpuiCode:`use anikin_lab_gpui::design_system::{DsSeparator, DsSeparatorOrientation};

let divider = DsSeparator::new()
    .orientation(DsSeparatorOrientation::Vertical);`,children:(0,d.jsx)(o,{})})})]})}export{f as default};