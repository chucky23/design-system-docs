import{a as e,n as t,t as n}from"./jsx-runtime-dBoqvwbd.js";import{D_ as r,Jl as i,La as a,Qa as o,Qu as s,td as c,yx as l}from"./chunk-C3GUITPO-D03fdxoB.js";import{Ea as u,Fn as d,Ki as f,et as p,fa as m,mi as h,ni as g,qa as _,vr as v}from"./index-C2krkJy9.js";var y=e(t(),1),b=n(),x=e=>`<TypographyProvider context="${e}">
  <List>
    <ListItem>Собрать данные</ListItem>
    <ListItem>Проверить контраст в обеих темах</ListItem>
  </List>
  <List ordered>
    <ListItem>Обновить пакет</ListItem>
    <ListItem>Запустить проверку</ListItem>
  </List>
</TypographyProvider>`,S=e=>`use anikin_lab_gpui::prelude::{DsList, DsListItem, DsTextContext};
use gpui::{div, px, ParentElement as _, Styled as _};

let bullets = DsList::new()
    .context(DsTextContext::${e})
    .item(DsListItem::new("Собрать данные"))
    .item(DsListItem::new("Проверить контраст в обеих темах"));

let steps = DsList::ordered_list()
    .context(DsTextContext::${e})
    .item(DsListItem::new("Обновить пакет"))
    .item(DsListItem::new("Запустить проверку"));

let preview = div().flex().flex_col().gap(px(12.0)).child(bullets).child(steps);`,C=e=>`<TypographyProvider context="${e}">
  <List>
    <ListItem>Реестр
      <List>
        <ListItem>Фильтры
          <List>
            <ListItem>Сохранённые</ListItem>
          </List>
        </ListItem>
        <ListItem>Группировка</ListItem>
      </List>
    </ListItem>
    <ListItem>Доска</ListItem>
  </List>

  <List ordered>
    <ListItem>Установить пакет
      <List ordered>
        <ListItem>Выбрать версию</ListItem>
        <ListItem>Настроить реестр
          <List ordered>
            <ListItem><InlineCode>.npmrc</InlineCode> в корне проекта</ListItem>
          </List>
        </ListItem>
      </List>
    </ListItem>
    <ListItem>Подключить стили</ListItem>
  </List>
</TypographyProvider>`,w=e=>`use anikin_lab_gpui::prelude::{DsList, DsListItem, DsText, DsTextContext};
use gpui::{div, px, ParentElement as _, Styled as _};

let unordered = DsList::new()
    .context(DsTextContext::${e})
    .item(
        DsListItem::new("Реестр").nested(
            DsList::new()
                .item(DsListItem::new("Фильтры").nested(DsList::new().item(DsListItem::new("Сохранённые"))))
                .item(DsListItem::new("Группировка")),
        ),
    )
    .item(DsListItem::new("Доска"));

let ordered = DsList::ordered_list()
    .context(DsTextContext::${e})
    .item(
        DsListItem::new("Установить пакет").nested(
            DsList::ordered_list()
                .item(DsListItem::new("Выбрать версию"))
                .item(
                    DsListItem::new("Настроить реестр").nested(
                        DsList::ordered_list().item(DsListItem::from_element(
                            div()
                                .flex()
                                .flex_row()
                                .items_center()
                                .gap(px(4.0))
                                .child(DsText::inline_code(".npmrc"))
                                .child(DsText::body("в корне проекта")),
                        )),
                    ),
                ),
        ),
    )
    .item(DsListItem::new("Подключить стили"));`,T=`import { useState } from "react"
import { DocListItem } from "@chucky23/design-system/react"

function ReleaseChecklist() {
  const [checks, setChecks] = useState([true, false])
  const toggle = (index: number, checked: boolean) =>
    setChecks((current) => current.map((value, i) => (i === index ? checked : value)))

  return (
    <>
      <DocListItem kind="todo" checked={checks[0]} onCheckedChange={(next) => toggle(0, next)}>
        Собрать пакет с типами
      </DocListItem>
      <DocListItem
        kind="todo"
        checked={checks[1]}
        onCheckedChange={(next) => toggle(1, next)}
        runs={[
          { text: "Проверить " },
          { text: "tokens.json", code: true },
          { text: " и " },
          { text: "руководство по цвету", link: "/foundations/colors" },
        ]}
      />
      <DocListItem kind="todo" defaultChecked={false} checkboxLabel="Подтвердить публикацию в реестре">
        Локальное состояние без checked
      </DocListItem>
    </>
  )
}`,E=`use anikin_lab_gpui::prelude::{DsDocListItem, DsDocListKind, DsDocRun};
use gpui::{div, px, ParentElement as _, Styled as _};

let checklist = div()
    .flex()
    .flex_col()
    .gap(px(4.0))
    .child(DsDocListItem::task("build", true, "Собрать пакет с типами"))
    .child(DsDocListItem::with_runs(
        "tokens",
        DsDocListKind::Task { checked: false },
        [
            DsDocRun::text("Проверить "),
            DsDocRun::code("tokens.json"),
            DsDocRun::text(" и руководство по цвету"),
        ],
    ))
    .child(DsDocListItem::task("publish", false, "Локальное состояние без checked"));`,D=`<TypographyProvider context="document">
  <List>
    <ListItem>
      Маркер выравнивается по первой строке, даже если описание пункта занимает несколько строк на узкой ширине экрана.
    </ListItem>
  </List>

  <DocListItem kind="ordered" index={9} level={0}>Проверить миграцию схемы</DocListItem>
  <DocListItem kind="ordered" index={10} level={0}>Выравнять колонку двузначного номера</DocListItem>
  <DocListItem kind="ordered" index={11} level={0}>Сравнить отступ с предыдущими шагами</DocListItem>
  <DocListItem kind="ordered" index={1} level={1}>Второй уровень: строчная латинская буква</DocListItem>
  <DocListItem kind="ordered" index={3} level={2}>Третий уровень: римская цифра</DocListItem>
  <DocListItem kind="ordered" index={4} level={2}>Следующий пункт третьего уровня</DocListItem>
</TypographyProvider>`,O=`use anikin_lab_gpui::prelude::{DsDocListItem, DsList, DsListItem, DsTextContext};
use gpui::{div, px, ParentElement as _, Styled as _};

let wrapped = DsList::new()
    .context(DsTextContext::Document)
    .item(DsListItem::new(
        "Маркер выравнивается по первой строке, даже если описание пункта занимает несколько строк на узкой ширине экрана.",
    ));

let numbers = div()
    .flex()
    .flex_col()
    .gap(px(4.0))
    .child(DsDocListItem::ordered("n9", 9, 0, "Проверить миграцию схемы"))
    .child(DsDocListItem::ordered("n10", 10, 0, "Выравнять колонку двузначного номера"))
    .child(DsDocListItem::ordered("n11", 11, 0, "Сравнить отступ с предыдущими шагами"))
    .child(DsDocListItem::ordered("a1", 1, 1, "Второй уровень: строчная латинская буква"))
    .child(DsDocListItem::ordered("r3", 3, 2, "Третий уровень: римская цифра"))
    .child(DsDocListItem::ordered("r4", 4, 2, "Следующий пункт третьего уровня"));`,k=[{id:`a`,kind:`list`,listKind:`ordered`,index:1,text:`Подготовить отчёт`},{id:`b`,kind:`list`,listKind:`ordered`,index:1,level:1,depth:1,text:`Собрать данные`},{id:`c`,kind:`list`,listKind:`ordered`,index:2,level:1,depth:1,text:`Сверить итоги`},{id:`d`,kind:`list`,listKind:`ordered`,index:1,level:2,depth:2,text:`Проверить формулы`},{id:`e`,kind:`list`,listKind:`ordered`,index:2,text:`Разослать материалы`},{id:`f`,kind:`list`,listKind:`bullet`,text:`Презентация`},{id:`g`,kind:`list`,listKind:`bullet`,text:`Таблица с расчётами`},{id:`h`,kind:`list`,listKind:`todo`,checked:!0,text:`Снять снимки обеих тем`},{id:`i`,kind:`list`,listKind:`todo`,checked:!1,text:`Обновить описание выпуска`}],A=`<DocumentView showGutter={false} blocks={[
  { id: "a", kind: "list", listKind: "ordered", index: 1, text: "Подготовить отчёт" },
  { id: "b", kind: "list", listKind: "ordered", index: 1, level: 1, depth: 1, text: "Собрать данные" },
  { id: "c", kind: "list", listKind: "ordered", index: 2, level: 1, depth: 1, text: "Сверить итоги" },
  { id: "d", kind: "list", listKind: "ordered", index: 1, level: 2, depth: 2, text: "Проверить формулы" },
  { id: "e", kind: "list", listKind: "ordered", index: 2, text: "Разослать материалы" },
  { id: "f", kind: "list", listKind: "bullet", text: "Презентация" },
  { id: "g", kind: "list", listKind: "bullet", text: "Таблица с расчётами" },
  { id: "h", kind: "list", listKind: "todo", checked: true, text: "Снять снимки обеих тем" },
  { id: "i", kind: "list", listKind: "todo", checked: false, text: "Обновить описание выпуска" },
]} />`,j=`use anikin_lab_gpui::prelude::{DsDocBlock, DsDocBlockEntry, DsDocListKind, DsDocRun, DsDocumentView};

let list_block = |id, kind, depth, text| {
    DsDocBlockEntry::new(id, DsDocBlock::ListItem { kind, runs: vec![DsDocRun::text(text)] })
        .depth(depth)
};

let doc = DsDocumentView::new("report")
    .show_gutter(false)
    .blocks([
        list_block("a", DsDocListKind::Ordered { index: 1, level: 0 }, 0, "Подготовить отчёт"),
        list_block("b", DsDocListKind::Ordered { index: 1, level: 1 }, 1, "Собрать данные"),
        list_block("c", DsDocListKind::Ordered { index: 2, level: 1 }, 1, "Сверить итоги"),
        list_block("d", DsDocListKind::Ordered { index: 1, level: 2 }, 2, "Проверить формулы"),
        list_block("e", DsDocListKind::Ordered { index: 2, level: 0 }, 0, "Разослать материалы"),
        list_block("f", DsDocListKind::Bullet { level: 0 }, 0, "Презентация"),
        list_block("g", DsDocListKind::Bullet { level: 0 }, 0, "Таблица с расчётами"),
        list_block("h", DsDocListKind::Task { checked: true }, 0, "Снять снимки обеих тем"),
        list_block("i", DsDocListKind::Task { checked: false }, 0, "Обновить описание выпуска"),
    ]);`;function M(){let[e,t]=(0,y.useState)(`interface`),[n,M]=(0,y.useState)([!0,!1]),[N,P]=(0,y.useState)(k),F=e===`document`?`Document`:`Ui`,I=n.filter(Boolean).length,L=e===`document`?`Document: 14/22 px, шаг вложенности 24 px, контурные маркеры 6 px и нумерация 1., a., i.`:`Interface: 13/18 px, шаг вложенности 16 px, контурные маркеры 6 px и сквозная нумерация 1., 1.1., 1.2.1.`,R=(e,t)=>{M(n=>e===0?[t,n[1]]:[n[0],t])};return(0,b.jsxs)(g,{kind:`component`,route:`/components/document-editor/list`,description:`List объединяет пункты ListItem в маркированный или нумерованный список. В интерфейсе использует 13/18 px и сквозную нумерацию 1., 1.1., 1.2.1., в документе — 14/22 px и смену формата 1., a., i. Для задачи с флажком или пункта из модели используй DocListItem. В GPUI компоненты DsList и DsListItem пока не выпущены.`,example:(0,b.jsxs)(m,{gap:`sm`,children:[(0,b.jsx)(r,{"aria-label":`Контекст типографики`,options:[{value:`interface`,label:`Interface`},{value:`document`,label:`Document`}],value:e,onValueChange:t}),(0,b.jsx)(d,{layout:`block`,code:x(e),gpuiCode:S(F),children:(0,b.jsx)(l,{context:e,children:(0,b.jsxs)(m,{gap:`md`,children:[(0,b.jsxs)(s,{children:[(0,b.jsx)(c,{children:`Собрать данные`}),(0,b.jsx)(c,{children:`Проверить контраст в обеих темах`})]}),(0,b.jsxs)(s,{ordered:!0,children:[(0,b.jsx)(c,{children:`Обновить пакет`}),(0,b.jsx)(c,{children:`Запустить проверку`})]})]})})})]}),imports:(0,b.jsx)(v,{from:`@chucky23/design-system/react`,names:[`List`,`ListItem`,`DocListItem`]}),usage:(0,b.jsx)(_,{use:[`Для независимых пунктов бери List. Для шагов, где важен порядок, передай ordered.`,`Вкладывай дочерний List внутрь родительского ListItem после текста. Для сквозной нумерации задай ordered на каждом уровне.`,`Для задачи с флажком, фрагментов runs или явного index из модели используй DocListItem.`],avoid:[{text:`Раскрываемая инструкция рядом с задачей.`,instead:{href:`/components/document-editor/lists`,label:`DocToggle`}},{text:`Интерактивный список с выбором, перестановкой или виртуализацией.`,instead:{href:`/components/lists`,label:`SelectableList`}},{text:`Списки, которые приходят строкой разметки.`,instead:{href:`/components/markdown`,label:`Markdown`}},{text:`Сырые ul и ol без обёртки List теряют маркеры, отступы и role="list" в WKWebView.`}]}),api:(0,b.jsx)(p,{items:[{name:`List`,props:[{name:`ordered`,type:`boolean`,defaultValue:`false`,description:`Нумерованный список ol вместо маркированного ul. В интерфейсе строит иерархические счётчики 1., 1.1., 1.2.1., в документе меняет вид номера по уровню: 1., a., i.`},{name:`children`,type:`ReactNode`,description:`Пункты ListItem. Вложенный List размещается внутри ListItem.`},{name:`id`,type:`string`,description:`Идентификатор списка для якоря или aria-describedby.`}]},{name:`ListItem`,props:[{name:`children`,type:`ReactNode`,description:`Содержимое пункта: текст, InlineCode или вложенный List.`},{name:`id`,type:`string`,description:`Идентификатор пункта для якоря или aria-describedby.`}]},{name:`DocListItem`,props:[{name:`kind`,type:`"bullet" | "ordered" | "todo"`,defaultValue:`"bullet"`,description:`Маркер, номер либо флажок. В DocumentBlockSpec укажи kind: «list» и передай вид пункта в listKind.`},{name:`index`,type:`number`,defaultValue:`1`,description:`Порядковый номер пункта с единицы. При перестановке пересчитай номера в модели.`},{name:`level`,type:`number`,defaultValue:`0`,description:`Уровень нумерации. Цифры, строчные латинские буквы и римские числа повторяются циклом из трёх уровней.`},{name:`checked`,type:`boolean`,description:`Текущая отметка задачи. Даже false переводит флажок под внешнее управление.`},{name:`defaultChecked`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние задачи без checked.`},{name:`onCheckedChange`,type:`(checked: boolean) => void`,description:`Получает новую отметку при переключении флажка.`},{name:`checkboxLabel`,type:`string`,description:`Доступное имя флажка. По умолчанию берётся текст задачи. Задай явно, если видимое содержимое неоднозначно.`},{name:`children`,type:`ReactNode`,description:`Содержимое пункта. Если передано, заменяет массив runs.`},{name:`runs`,type:`readonly DocRunData[]`,description:`Форматированный текст пункта, если не переданы children.`},{name:`onLinkClick`,type:`DocRunProps["onLinkClick"]`,description:`Перехватывает переход по ссылке внутри runs.`},{name:`id, className`,type:`string`,description:`Идентификатор и прочие стандартные атрибуты div передаются на корневой элемент строки.`}]}]}),related:(0,b.jsx)(h,{links:[{href:`/components/document-editor/page`,label:`DocumentView`,description:`Модель блоков, отступ ручек и обновление задач.`},{href:`/components/typography`,label:`TypographyProvider`,description:`Переключение контекста Interface и Document.`},{href:`/components/document-editor/lists`,label:`DocToggle`,description:`Как свернуть пояснение к задаче.`},{href:`/components/document-editor/inline-code`,label:`InlineCode`,description:`Как оформить имя файла или команду в пункте.`},{href:`/components/markdown`,label:`Markdown`,description:`Списки, которые приходят в виде разметки.`},{href:`/components/lists`,label:`SelectableList`,description:`Выбор, перестановка и виртуализация строк.`}]}),children:[(0,b.jsx)(f,{id:`hierarchy`,label:`Вложенные списки`,description:`Переключатель Interface / Document вверху страницы меняет и этот пример. ${L}`,children:(0,b.jsx)(d,{layout:`block`,code:C(e),gpuiCode:w(F),children:(0,b.jsx)(l,{context:e,children:(0,b.jsxs)(m,{id:`list`,gap:`md`,children:[(0,b.jsxs)(s,{children:[(0,b.jsxs)(c,{children:[`Реестр`,(0,b.jsxs)(s,{children:[(0,b.jsxs)(c,{children:[`Фильтры`,(0,b.jsx)(s,{children:(0,b.jsx)(c,{children:`Сохранённые`})})]}),(0,b.jsx)(c,{children:`Группировка`})]})]}),(0,b.jsx)(c,{children:`Доска`})]}),(0,b.jsxs)(s,{ordered:!0,children:[(0,b.jsxs)(c,{children:[`Установить пакет`,(0,b.jsxs)(s,{ordered:!0,children:[(0,b.jsx)(c,{children:`Выбрать версию`}),(0,b.jsxs)(c,{children:[`Настроить реестр`,(0,b.jsx)(s,{ordered:!0,children:(0,b.jsxs)(c,{children:[(0,b.jsx)(i,{children:`.npmrc`}),` в корне проекта`]})})]})]})]}),(0,b.jsx)(c,{children:`Подключить стили`})]})]})})})}),(0,b.jsx)(f,{id:`tasks`,label:`Задачи DocListItem`,description:`Отметь пункты, чтобы проверить переключение флажка, приглушение и зачёркивание выполненной задачи. Первые две строки управляются через checked, третья хранит состояние сама.`,children:(0,b.jsx)(d,{layout:`block`,code:T,gpuiCode:E,children:(0,b.jsxs)(m,{gap:`xs`,children:[(0,b.jsxs)(u,{tone:`muted`,children:[`Выполнено управляемых задач: `,I,` из `,n.length]}),(0,b.jsxs)(m,{gap:`xs`,children:[(0,b.jsx)(a,{kind:`todo`,checked:n[0],onCheckedChange:e=>R(0,e),children:`Собрать пакет с типами`}),(0,b.jsx)(a,{kind:`todo`,checked:n[1],onCheckedChange:e=>R(1,e),runs:[{text:`Проверить `},{text:`tokens.json`,code:!0},{text:` и `},{text:`руководство по цвету`,link:`/foundations/colors`}]}),(0,b.jsx)(a,{kind:`todo`,defaultChecked:!1,checkboxLabel:`Подтвердить публикацию в реестре`,children:`Локальное состояние без checked`})]})]})})}),(0,b.jsx)(f,{id:`edge-cases`,label:`Перенос и номера`,description:`Переключи ширину на 360 px: маркер остаётся на первой строке длинного пункта, а номера 9., 10. и 11. выровнены по точке без скачка текста.`,children:(0,b.jsx)(d,{layout:`block`,code:D,gpuiCode:O,children:(0,b.jsx)(l,{context:`document`,children:(0,b.jsxs)(m,{gap:`md`,children:[(0,b.jsx)(s,{children:(0,b.jsx)(c,{children:`Маркер выравнивается по первой строке, даже если описание пункта занимает несколько строк на узкой ширине экрана.`})}),(0,b.jsxs)(m,{gap:`xs`,children:[(0,b.jsx)(a,{kind:`ordered`,index:9,level:0,children:`Проверить миграцию схемы`}),(0,b.jsx)(a,{kind:`ordered`,index:10,level:0,children:`Выравнять колонку двузначного номера`}),(0,b.jsx)(a,{kind:`ordered`,index:11,level:0,children:`Сравнить отступ с предыдущими шагами`}),(0,b.jsx)(a,{kind:`ordered`,index:1,level:1,children:`Второй уровень: строчная латинская буква`}),(0,b.jsx)(a,{kind:`ordered`,index:3,level:2,children:`Третий уровень: римская цифра`}),(0,b.jsx)(a,{kind:`ordered`,index:4,level:2,children:`Следующий пункт третьего уровня`})]})]})})})}),(0,b.jsx)(f,{id:`nested-lists`,label:`Модель DocumentView`,description:`В модели блока level задаёт вид номера, depth сдвигает строку вправо, а index определяет номер. При showGutter={false} резерв под ручки снимается. Соседние пункты одного вида объединяются в общий список для скринридера.`,children:(0,b.jsx)(d,{layout:`block`,code:A,gpuiCode:j,children:(0,b.jsx)(o,{showGutter:!1,blocks:N,onToggleTodo:(e,t)=>{P(n=>n.map(n=>n.id===e&&n.kind===`list`?{...n,checked:t}:n))}})})})]})}export{M as default};