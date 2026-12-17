import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Qa as t,Xl as n,ed as r,rd as i}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as a,Wa as o,Wi as s,_r as c,ei as l,et as u,fi as d,ua as f}from"./index-CxmXYwmG.js";import{r as p}from"./typography-context-CzjUM0aB.js";var m=e(),h=`<DocumentView showGutter={false} blocks={[
  { id: "a", kind: "list", listKind: "ordered", index: 1, text: "Подготовить отчёт" },
  { id: "b", kind: "list", listKind: "ordered", index: 1, level: 1, depth: 1, text: "Собрать данные" },
  { id: "c", kind: "list", listKind: "ordered", index: 2, level: 1, depth: 1, text: "Сверить итоги" },
  { id: "d", kind: "list", listKind: "ordered", index: 2, text: "Разослать материалы" },
  { id: "e", kind: "list", listKind: "bullet", depth: 1, level: 1, text: "Презентация" },
  { id: "f", kind: "list", listKind: "bullet", depth: 1, level: 1, text: "Таблица с расчётами" },
]} />`;function g(){return(0,m.jsxs)(l,{kind:`component`,route:`/components/document-editor/list`,description:`List объединяет пункты ListItem в маркированный или нумерованный список. При смене контекста сохраняется порядок пунктов. Для задачи с флажком или пункта с номером из модели используй DocListItem.`,example:p({preview:(0,m.jsxs)(r,{ordered:!0,children:[(0,m.jsx)(i,{children:`Собрать данные`}),(0,m.jsx)(i,{children:`Проверить итог`})]}),code:`<List ordered>
  <ListItem>Собрать данные</ListItem>
  <ListItem>Проверить итог</ListItem>
</List>`,gpuiCode:e=>`use anikin_lab_gpui::prelude::{DsList, DsListItem, DsTextContext};

let steps = DsList::ordered_list().context(DsTextContext::${e})
    .item(DsListItem::new("Собрать данные"))
    .item(DsListItem::new("Проверить итог"));`}),imports:(0,m.jsx)(c,{from:`@chucky23/design-system/react`,names:[`TypographyProvider`,`DocListItem`,`DocumentView`,`List`,`ListItem`,`InlineCode`]}),usage:(0,m.jsx)(o,{use:[`Для независимых пунктов используй List. Для шагов, где важен порядок, задай ordered.`,`У DocListItem свойство index задаёт номер пункта. Чтобы поставить рядом с задачей флажок, укажи вид todo в свойстве kind.`,`Помести дочерний List внутрь родительского ListItem после текста. Для вложенной нумерации задай ordered на каждом уровне. Номера добавляются автоматически.`],avoid:[{text:`Раскрываемая инструкция рядом с задачей.`,instead:{href:`/components/document-editor/lists`,label:`DocToggle`}}]}),api:(0,m.jsx)(u,{items:[{name:`List`,props:[{name:`ordered`,type:`boolean`,defaultValue:`false`,description:`Нумерованный список ol с иерархическими счётчиками вместо маркированного ul.`},{name:`children`,type:`ReactNode`,description:`Пункты ListItem. Вложенный List размещается внутри ListItem.`},{name:`id`,type:`string`,description:`Идентификатор списка для якоря или aria-describedby.`}]},{name:`ListItem`,props:[{name:`children`,type:`ReactNode`,description:`Содержимое пункта: текст, InlineCode или вложенный List.`},{name:`id`,type:`string`,description:`Идентификатор пункта для якоря или aria-describedby.`}]},{name:`DocListItem`,props:[{name:`kind`,type:`"bullet" | "ordered" | "todo"`,defaultValue:`"bullet"`,description:`Маркер, номер либо флажок. В DocumentBlockSpec укажи kind: «list» и передай вид пункта в listKind.`},{name:`index`,type:`number`,defaultValue:`1`,description:`Порядковый номер пункта с единицы. При перестановке пересчитай номера в модели.`},{name:`level`,type:`number`,defaultValue:`0`,description:`Уровень нумерации. Цифры, строчные латинские буквы и римские числа повторяются циклом из трёх уровней.`},{name:`checked`,type:`boolean`,description:`Текущая отметка задачи. Даже false переводит флажок под внешнее управление.`},{name:`defaultChecked`,type:`boolean`,defaultValue:`false`,description:`Начальное состояние задачи без checked.`},{name:`onCheckedChange`,type:`(checked: boolean) => void`,description:`Получает новую отметку при переключении флажка.`},{name:`checkboxLabel`,type:`string`,description:`Доступное имя флажка. По умолчанию берётся текст задачи. Задай явно, если видимое содержимое неоднозначно.`},{name:`runs`,type:`readonly DocRunData[]`,description:`Форматированный текст пункта, если не переданы children.`},{name:`onLinkClick`,type:`DocRunProps["onLinkClick"]`,description:`Перехватывает переход по ссылке внутри runs.`}]}]}),related:(0,m.jsx)(d,{links:[{href:`/components/document-editor/lists`,label:`DocToggle`,description:`Как свернуть пояснение к задаче.`},{href:`/components/document-editor/inline-code`,label:`InlineCode`,description:`Как оформить имя файла или команду в пункте.`},{href:`/components/markdown`,label:`Markdown`,description:`Списки, которые приходят в виде разметки.`}]}),children:[(0,m.jsx)(s,{id:`hierarchy`,label:`Маркеры и вложенная нумерация`,children:(0,m.jsx)(a,{layout:`block`,code:`<>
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
</>`,gpuiCode:`use anikin_lab_gpui::prelude::{DsList, DsListItem, DsText};
use gpui::{div, px, ParentElement as _, Styled as _};

let unordered = DsList::new()
    .item(
        DsListItem::new("Реестр").nested(
            DsList::new()
                .item(DsListItem::new("Фильтры").nested(DsList::new().item(DsListItem::new("Сохранённые"))))
                .item(DsListItem::new("Группировка")),
        ),
    )
    .item(DsListItem::new("Доска"));

let ordered = DsList::ordered_list()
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
    .item(DsListItem::new("Подключить стили"));`,children:(0,m.jsxs)(f,{id:`list`,gap:`md`,children:[(0,m.jsxs)(r,{children:[(0,m.jsxs)(i,{children:[`Реестр`,(0,m.jsxs)(r,{children:[(0,m.jsxs)(i,{children:[`Фильтры`,(0,m.jsx)(r,{children:(0,m.jsx)(i,{children:`Сохранённые`})})]}),(0,m.jsx)(i,{children:`Группировка`})]})]}),(0,m.jsx)(i,{children:`Доска`})]}),(0,m.jsxs)(r,{ordered:!0,children:[(0,m.jsxs)(i,{children:[`Установить пакет`,(0,m.jsxs)(r,{ordered:!0,children:[(0,m.jsx)(i,{children:`Выбрать версию`}),(0,m.jsxs)(i,{children:[`Настроить реестр`,(0,m.jsx)(r,{ordered:!0,children:(0,m.jsxs)(i,{children:[(0,m.jsx)(n,{children:`.npmrc`}),` в корне проекта`]})})]})]})]}),(0,m.jsx)(i,{children:`Подключить стили`})]})]})})}),(0,m.jsx)(s,{id:`nested-lists`,label:`Вложенность и нумерация`,description:`В модели блока level задаёт уровень списка, depth сдвигает строку вправо, а index определяет номер. DocumentView объединяет соседние пункты одного вида в список для скринридера.`,children:(0,m.jsx)(a,{layout:`block`,code:h,children:(0,m.jsx)(t,{showGutter:!1,blocks:[{id:`a`,kind:`list`,listKind:`ordered`,index:1,text:`Подготовить отчёт`},{id:`b`,kind:`list`,listKind:`ordered`,index:1,level:1,depth:1,text:`Собрать данные`},{id:`c`,kind:`list`,listKind:`ordered`,index:2,level:1,depth:1,text:`Сверить итоги`},{id:`d`,kind:`list`,listKind:`ordered`,index:2,text:`Разослать материалы`},{id:`e`,kind:`list`,listKind:`bullet`,depth:1,level:1,text:`Презентация`},{id:`f`,kind:`list`,listKind:`bullet`,depth:1,level:1,text:`Таблица с расчётами`}]})})})]})}export{g as default};