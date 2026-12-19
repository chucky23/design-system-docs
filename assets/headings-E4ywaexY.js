import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{l as t}from"./chunk-QFMPRPBF-DmZ5KIb1.js";import{Gi as n}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{Kp as r,Na as i,qc as a}from"./chunk-C3GUITPO-D03fdxoB.js";import{Fn as o,Ki as s,et as c,fa as l,mi as u,mr as d,ni as f,pi as p,qa as m,vr as h}from"./index-C2krkJy9.js";import{n as g,r as _,t as v}from"./typography-context-CAFJnseh.js";var y=e(),b=`import { layoutClassName } from "@chucky23/design-system"

<TypographyProvider context="interface">
  <Heading level={2}>План запуска</Heading>
  <Paragraph className={layoutClassName("mt-1")}>В пятницу откроем доступ к редактору всей команде.</Paragraph>
  <Heading level={3} className={layoutClassName("mt-4")}>Подготовка к выпуску</Heading>
  <Paragraph className={layoutClassName("mt-1")}>Проверим импорт заметок и обновим справку.</Paragraph>
  <Heading level={4} className={layoutClassName("mt-4")}>Критерии готовности</Heading>
  <Paragraph className={layoutClassName("mt-1")}>Все заметки на месте, ссылки и вложения работают.</Paragraph>
</TypographyProvider>`,x=`<TypographyProvider context="document">
  <Heading level={2}>План запуска</Heading>
  <Paragraph>В пятницу откроем доступ к редактору всей команде.</Paragraph>
  <Heading level={3}>Подготовка к выпуску</Heading>
  <Paragraph>Проверим импорт заметок и обновим справку.</Paragraph>
  <Heading level={4}>Критерии готовности</Heading>
  <Paragraph>Все заметки на месте, ссылки и вложения работают.</Paragraph>
</TypographyProvider>`,S=`use anikin_lab_gpui::prelude::{DsHeading, DsText};
use gpui::{div, px, ParentElement as _, Styled as _};

let section = |heading: DsHeading, text: &str| {
    div().flex().flex_col().gap(px(4.0))
        .child(heading).child(DsText::body(text))
};

let plan = div().flex().flex_col().gap(px(16.0))
    .child(section(DsHeading::h2("План запуска"), "В пятницу откроем доступ к редактору всей команде."))
    .child(section(DsHeading::h3("Подготовка к выпуску"), "Проверим импорт заметок и обновим справку."))
    .child(section(DsHeading::h4("Критерии готовности"), "Все заметки на месте, ссылки и вложения работают."));`,C=`use anikin_lab_gpui::prelude::{
    DsDocBlock, DsDocBlockEntry, DsDocHeadingLevel, DsDocRun, DsDocumentView,
};

let heading = |id, level, title| DsDocBlockEntry::new(id, DsDocBlock::Heading {
    level, runs: vec![DsDocRun::text(title)], placeholder: None,
});
let paragraph = |id, text| DsDocBlockEntry::new(id, DsDocBlock::Paragraph {
    runs: vec![DsDocRun::text(text)], placeholder: None,
});

let plan = DsDocumentView::new("launch").blocks([
    heading("plan", DsDocHeadingLevel::H2, "План запуска"),
    paragraph("date", "В пятницу откроем доступ к редактору всей команде."),
    heading("release", DsDocHeadingLevel::H3, "Подготовка к выпуску"),
    paragraph("tasks", "Проверим импорт заметок и обновим справку."),
    heading("criteria", DsDocHeadingLevel::H4, "Критерии готовности"),
    paragraph("result", "Все заметки на месте, ссылки и вложения работают."),
]);`;function w(){let{hash:e,search:w}=t(),T=_({preview:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(a,{level:2,children:`План запуска`}),(0,y.jsx)(r,{className:n(`mt-1`),children:`В пятницу откроем доступ к редактору всей команде.`}),(0,y.jsx)(a,{level:3,className:n(`mt-4`),children:`Подготовка к выпуску`}),(0,y.jsx)(r,{className:n(`mt-1`),children:`Проверим импорт заметок и обновим справку.`}),(0,y.jsx)(a,{level:4,className:n(`mt-4`),children:`Критерии готовности`}),(0,y.jsx)(r,{className:n(`mt-1`),children:`Все заметки на месте, ссылки и вложения работают.`})]}),code:b,gpuiCode:S},{preview:(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(a,{level:2,children:`План запуска`}),(0,y.jsx)(r,{children:`В пятницу откроем доступ к редактору всей команде.`}),(0,y.jsx)(a,{level:3,children:`Подготовка к выпуску`}),(0,y.jsx)(r,{children:`Проверим импорт заметок и обновим справку.`}),(0,y.jsx)(a,{level:4,children:`Критерии готовности`}),(0,y.jsx)(r,{children:`Все заметки на месте, ссылки и вложения работают.`})]}),code:x,gpuiCode:C});return e.replaceAll(`%20`,` `)===`#api-h1, h2, h3, h4, h5, h6`?(0,y.jsx)(p,{to:`/components/document-editor/headings${w}#api-heading`}):(0,y.jsxs)(f,{kind:`component`,route:`/components/document-editor/headings`,description:`Заголовки задают структуру страницы и документа. Выбирай уровень по вложенности раздела. Оформление зависит от контекста.`,example:T,imports:(0,y.jsx)(h,{from:`@chucky23/design-system/react`,names:[`Heading`,`Paragraph`,`TypographyProvider`]}),usage:(0,y.jsx)(m,{use:[`WorkspacePage уже выводит H1. Начни раздел с H2, а подраздел с H3.`,`В DocumentView используй Heading для обычного текста. Для форматированных фрагментов и подсказки пустого блока выбери DocHeading.`,`Задай id, чтобы сослаться на раздел или дать области имя через aria-labelledby.`],avoid:[{text:`Название подраздела с пояснением и кнопкой.`,instead:{href:`/components/document-editor/section-labels`,label:`SubsectionHeader`}},{text:`Короткая подпись, которая не открывает раздел.`,instead:{href:`/components/document-editor/body`,label:`Text`}}]}),api:(0,y.jsx)(c,{items:[{name:`Heading`,props:[{name:`level`,type:`1 | 2 | 3 | 4 | 5 | 6`,required:!0,description:`Уровень заголовка в структуре страницы. Компоненты H1–H6 принимают те же свойства, кроме level, и не добавляют отступы документа.`},...g]},{name:`DocHeading`,props:[{name:`level`,type:`2 | 3 | 4 | 5 | 6`,defaultValue:`2`,description:`Уровень заголовка в теле документа. В блоке модели вида heading уровень обязателен.`},{name:`placeholder`,type:`string`,defaultValue:`Заголовок N`,description:`Подсказка пустого заголовка. Вместо N подставляется уровень.`},...v]}]}),related:(0,y.jsx)(u,{links:[{href:`/components/document-editor/page`,label:`DocPageHeader`,description:`Название документа, обложка и свойства.`},{href:`/components/document-editor/body`,label:`Body`,description:`Основной текст и пояснения под заголовком.`},{href:`/foundations/typography`,label:`Типографика`,description:`Шрифты, размеры и межстрочные интервалы.`}]}),children:[(0,y.jsx)(s,{id:`levels`,label:`Уровни заголовков`,description:`У всех заголовков насыщенность 600. Для каждого уровня указаны кегль и высота строки. В документе Heading автоматически добавляет интервалы между блоками.`,children:(0,y.jsx)(l,{id:`headings`,gap:`none`,children:(0,y.jsx)(o,{layout:`block`,code:`import { H1, H2, H3, H4, H5, H6 } from "@chucky23/design-system/react"

<>
  <H1>Название страницы</H1>
  <H2>Название раздела</H2>
  <H3>Подраздел</H3>
  <H4>Группа настроек</H4>
  <H5>Группа элементов</H5>
  <H6>Служебная подпись</H6>
</>`,gpuiCode:`use anikin_lab_gpui::prelude::DsHeading;
use gpui::{div, px, ParentElement as _, Styled as _};

let headings = div().flex().flex_col().gap(px(8.0))
    .child(DsHeading::h1("Название страницы"))
    .child(DsHeading::h2("Название раздела"))
    .child(DsHeading::h3("Подраздел"))
    .child(DsHeading::h4("Группа настроек"))
    .child(DsHeading::h5("Группа элементов"))
    .child(DsHeading::h6("Служебная подпись"));`,children:(0,y.jsx)(d,{})})})}),(0,y.jsx)(s,{id:`wrapping`,label:`Длинные заголовки`,description:`Выбери ширину 360 px, чтобы увидеть переносы. В заголовках H1–H3 браузер выравнивает длину строк, пока текст не редактируют. Слишком длинное слово разбивается на части.`,children:(0,y.jsx)(o,{layout:`block`,code:`<Heading level={2}>Как перенести заметки в новый редактор и сохранить ссылки на документы</Heading>`,gpuiCode:`use anikin_lab_gpui::prelude::DsHeading;

let title = DsHeading::h2("Как перенести заметки в новый редактор и сохранить ссылки на документы");`,children:(0,y.jsx)(a,{level:2,children:`Как перенести заметки в новый редактор и сохранить ссылки на документы`})})}),(0,y.jsx)(s,{id:`editor`,label:`В редакторе`,description:`Передай фрагменты текста в runs, а подсказку для пустого заголовка в placeholder.`,children:(0,y.jsxs)(o,{layout:`block`,code:`import { DocHeading } from "@chucky23/design-system/react"

<>
  <DocHeading runs={[{ text: "Импорт из " }, { text: "Markdown", italic: true }]} />
  <DocHeading level={3} placeholder="Название подраздела" />
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsDocHeading, DsDocHeadingLevel, DsDocRun};
use gpui::{div, ParentElement as _, Styled as _};

let section = div().flex().flex_col()
    .child(DsDocHeading::from_runs(DsDocHeadingLevel::H2, [
        DsDocRun::text("Импорт из "), DsDocRun::italic("Markdown"),
    ]))
    .child(DsDocHeading::h3("").placeholder("Название подраздела"));`,children:[(0,y.jsx)(i,{runs:[{text:`Импорт из `},{text:`Markdown`,italic:!0}]}),(0,y.jsx)(i,{level:3,placeholder:`Название подраздела`})]})}),(0,y.jsx)(s,{id:`alignment`,label:`Выравнивание и цвет`,description:`По умолчанию заголовок стоит в начале строки. Для результата проверки укажи состояние словами и продублируй его цветом.`,children:(0,y.jsx)(o,{layout:`block`,code:`import { layoutClassName } from "@chucky23/design-system"

<>
  <Heading level={3}>Проверка импорта</Heading>
  <Heading level={3} align="center" tone="ok" className={layoutClassName("mt-4")}>
    Все заметки перенесены
  </Heading>
  <Heading level={3} align="end" tone="muted" className={layoutClassName("mt-4")}>
    Архив отчётов
  </Heading>
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsHeading, DsTextAlign, DsTextTone};
use gpui::{div, px, ParentElement as _, Styled as _};

let titles = div().flex().flex_col().gap(px(16.0))
    .child(DsHeading::h3("Проверка импорта"))
    .child(DsHeading::h3("Все заметки перенесены").align(DsTextAlign::Center).tone(DsTextTone::Ok))
    .child(DsHeading::h3("Архив отчётов").align(DsTextAlign::End).tone(DsTextTone::Muted));`,children:(0,y.jsxs)(l,{children:[(0,y.jsx)(a,{level:3,children:`Проверка импорта`}),(0,y.jsx)(a,{level:3,align:`center`,tone:`ok`,children:`Все заметки перенесены`}),(0,y.jsx)(a,{level:3,align:`end`,tone:`muted`,children:`Архив отчётов`})]})})})]})}export{w as default};