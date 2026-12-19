import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{l as r}from"./chunk-QFMPRPBF-DmZ5KIb1.js";import{$r as i,Dr as a,Er as o,Fn as s,Ki as c,Wa as l,et as u,l as d,mi as f,ni as p,pi as m,qa as h,vr as g,ya as _}from"./index-C9Nott8Z.js";import{t as v}from"./previews-BhvEKfeI.js";var y=e(t(),1),b=n(),x=new Map([[`headings`,`headings`],[`list`,`list`],[`inline`,`inline-code`],[`section-labels`,`section-labels`],...[`tones`,`align`,`links`,`truncate`,`truncate-note`,`selectable`].map(e=>[e,`body`]),[`api-entityid`,`inline-code`],[`api-inlinecode`,`inline-code`],[`api-list`,`list`],[`api-listitem`,`list`],[`api-subsectionheader`,`section-labels`],[`api-eyebrowlabel`,`section-labels`],[`api-h1, h2, h3, h4, h5, h6`,`headings`],[`api-body, lead, muted`,`body`]]);function S(){let{hash:e,search:t}=r(),[n,S]=(0,y.useState)(`interface`),[C,w]=(0,y.useState)(`План выпуска`),T=x.get(e.slice(1).replaceAll(`%20`,` `));return T?(0,b.jsx)(m,{to:`/components/document-editor/${T}${t}${e}`}):(0,b.jsx)(p,{kind:`component`,route:`/components/typography`,description:`TypographyProvider задаёт типографику вложенных компонентов. В интерфейсе текст компактнее, в документе крупнее и свободнее.`,example:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(s,{layout:`block`,code:`function Article() {
  return (
    <>
      <Heading level={2}>Доступ к сборке</Heading>
      <Paragraph>
        Сборка <InlineCode>v2.4</InlineCode> доступна участникам проекта.
        После проверки откроем её всей команде.
      </Paragraph>
      <Paragraph>
        Сверь даты с <Link href="#nested">планом выпуска</Link> и проверь оба сценария входа.
      </Paragraph>
      <List>
        <ListItem>Вход по приглашению</ListItem>
        <ListItem>Вход через рабочую почту</ListItem>
      </List>
      <Blockquote>После входа я сразу вижу свой проект.</Blockquote>
      <Heading level={3}>Автотесты</Heading>
      <Text>Запусти оба сценария локально.</Text>
      <CodeBlock language="Shell" code="npm test -- login" />
    </>
  )
}

export function Comparison() {
  return (
    <SimpleGrid minColumnWidth={280}>
      <section>
        <TypographyProvider context="interface">
          <Article />
        </TypographyProvider>
      </section>
      <section>
        <TypographyProvider context="document">
          <Article />
        </TypographyProvider>
      </section>
    </SimpleGrid>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{
    DsBlockquote, DsCodeBlock, DsDocCodeBlock, DsHeading, DsList, DsListItem,
    DsText, DsTextContext,
};
use gpui::{div, ParentElement as _, Styled as _};

// Контекст задаётся каждому элементу отдельно. У DsHeading вес не меняется.
let article = |context: DsTextContext| {
    let section = div().flex().flex_col()
        .child(DsHeading::h2("Доступ к сборке"))
        .child(DsText::body("Сборка v2.4 доступна участникам проекта. После проверки откроем её всей команде.").context(context))
        .child(DsText::body("Сверь даты с планом выпуска и проверь оба сценария входа.").context(context))
        .child(DsList::new().context(context)
            .item(DsListItem::new("Вход по приглашению"))
            .item(DsListItem::new("Вход через рабочую почту")))
        .child(DsBlockquote::new().context(context)
            .text("После входа я сразу вижу свой проект."))
        .child(DsHeading::h3("Автотесты"))
        .child(DsText::body("Запусти оба сценария локально.").context(context));

    let code = "npm test -- login";
    match context {
        DsTextContext::Ui => section.child(DsCodeBlock::new(code).language("Shell")),
        DsTextContext::Document => section.child(DsDocCodeBlock::new(code).language("Shell")),
    }
};

let comparison = div().flex()
    .child(article(DsTextContext::Ui))
    .child(article(DsTextContext::Document));`,children:(0,b.jsx)(l,{selected:n,onSelect:S})}),(0,b.jsx)(c,{id:`details`,label:`Что меняется`,description:`В таблице для React указаны кегль и высота строки в пикселях.`,children:(0,b.jsx)(_,{label:`Типографика в интерфейсе и документе`,columns:[{label:`Компонент`,kind:`name`},{label:`Интерфейс`},{label:`Документ`}],rows:[[(0,b.jsx)(o,{href:`/components/document-editor/body`,children:`Text`}),`13/18 по умолчанию`,`14/22, если не задан variant`],[(0,b.jsx)(o,{href:`/components/document-editor/text`,children:`Paragraph`}),`13/18, отступ задаёт контейнер`,`14/22, между абзацами 12 px`],[(0,b.jsx)(o,{href:`/components/document-editor/headings`,children:`Heading`}),`Насыщенность 600, отступ задаёт контейнер`,`Насыщенность 600, до абзаца 8 px`],[(0,b.jsx)(o,{href:`/components/document-editor/body#links`,children:`Link`}),`Подчёркивание при наведении`,`Постоянное подчёркивание`],[(0,b.jsx)(o,{href:`/components/document-editor/list`,children:`List`}),`13/18, компактные маркеры`,`14/22, маркеры документа`],[(0,b.jsx)(o,{href:`/components/blockquote`,children:`Blockquote`}),`Линия слева и приглушённый текст`,`Выноска с кавычками, до текста 12 px`],[(0,b.jsx)(o,{href:`/components/document-editor/inline-code`,children:`InlineCode`}),`12/16, с рамкой`,`12/16, с рамкой`],[(0,b.jsx)(o,{href:`/components/code-block`,children:`CodeBlock`}),`13/18, поля 12 px`,`13/18, поля 12 px, сверху отступ 4 px`]]})})]}),imports:(0,b.jsx)(g,{from:`@chucky23/design-system/react`,names:[`TypographyProvider`,`Heading`,`Paragraph`,`InlineCode`,`Link`,`List`,`ListItem`,`Blockquote`,`CodeBlock`,`SimpleGrid`,`Text`,`Button`,`SegmentedControl`]}),usage:(0,b.jsx)(h,{use:[`Для текста в карточке или панели используй Text и Paragraph. Контекст interface действует по умолчанию.`,`Для статьи вне редактора задай document один раз. Помести её в отдельный контейнер, чтобы у первого заголовка не было отступа сверху.`,`Для панели действий внутри статьи верни interface вложенным провайдером.`,`В GPUI задай контекст методом .context() отдельно для текста, списка и цитаты. Начертание DsHeading не меняется.`],avoid:[{text:`Повторно задавать document в редакторе. Контекст уже включён в теле документа.`,instead:{href:`/components/document-editor/page`,label:`DocumentView`}},{text:`Менять контекст ради одной подписи.`,instead:{href:`/components/document-editor/body#api-text`,label:`Text с явным variant`}}]}),api:(0,b.jsx)(u,{items:[{name:`TypographyProvider`,props:[{name:`context`,type:`"interface" | "document"`,required:!0,description:`Контекст для вложенного текста. Вне провайдера действует interface. Ближайший провайдер определяет контекст.`},{name:`children`,type:`ReactNode`,required:!0,description:`Содержимое области. Провайдер не добавляет элемент в DOM.`}]}]}),related:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(c,{id:`choose`,label:`Компоненты типографики`,children:(0,b.jsx)(a,{links:(d(`/components/typography`)?.overviewGroups??[]).flatMap(e=>e.pages.map(e=>({href:e.path,label:e.label,description:e.summary,preview:v[e.path]})))})}),(0,b.jsx)(f,{links:[{href:`/foundations/typography`,label:`Шрифты и размеры`,description:`Шкала кеглей, межстрочные интервалы и роли текста.`},{href:`/components/document-editor/page`,label:`DocumentView`,description:`Шапка, модель документа и обработчики действий.`},{href:`/components/documents-editor`,label:`MarkdownEditor`,description:`Ввод Markdown и предпросмотр результата.`}]})]}),children:(0,b.jsx)(c,{id:`nested`,label:`Вложенные контексты`,description:`Переключи контекст панели и сравни надпись «Черновик» с текстом статьи. Размер надписи задаёт ближайший TypographyProvider. Статья сохраняет 14/22 px, а кнопки используют собственный размер текста.`,children:(0,b.jsx)(s,{layout:`block`,fragment:!0,code:`function ArticleWithPanel() {
  const [panel, setPanel] = useState<"interface" | "document">("interface")

  return (
    <TypographyProvider context="document">
      <Heading level={2}>План выпуска</Heading>
      <Paragraph>
        В четверг проверим новую версию вместе с редакторами.
        Если замечаний не будет, в пятницу откроем доступ всей команде.
      </Paragraph>
      <SegmentedControl
        aria-label="Контекст панели"
        value={panel}
        onValueChange={setPanel}
        options={[
          { value: "interface", label: "Интерфейс" },
          { value: "document", label: "Документ" },
        ]}
      />
      <TypographyProvider context={panel}>
        <Text>Черновик</Text>
        <Button size="sm" variant="outline" onClick={editTitle}>Изменить</Button>
        <Button size="sm" variant="outline" onClick={share}>Поделиться</Button>
      </TypographyProvider>
    </TypographyProvider>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::{DsHeading, DsText, DsTextContext};
use gpui::{div, ParentElement as _, Styled as _};

// В GPUI контекст задаётся каждому текстовому элементу отдельно.
let panel = DsTextContext::Ui; // Для сравнения выбери DsTextContext::Document.
let article = div().flex().flex_col()
    .child(DsHeading::h2("План выпуска"))
    .child(DsText::body("В четверг проверим новую версию вместе с редакторами. Если замечаний не будет, в пятницу откроем доступ всей команде.")
        .context(DsTextContext::Document))
    .child(DsText::body("Черновик").context(panel));`,children:(0,b.jsx)(i,{title:C,onTitleChange:w})})})})}export{S as default};