import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Qu as t,Yl as n,td as r}from"./chunk-3QXG3GHX-Ezd-nGK0.js";import{$ as i,$r as a,Pn as o,Ua as s,di as c,gr as l,la as u}from"./index-CJ6ANy_h.js";var d=e();function f(){return(0,d.jsx)(a,{kind:`component`,route:`/components/document-editor/list`,description:`List и ListItem выводят обычный список для чтения. Сравни маркированный перечень и инструкцию с нумерацией на трёх уровнях.`,example:(0,d.jsx)(o,{layout:`block`,code:`<>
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
    .item(DsListItem::new("Подключить стили"));`,children:(0,d.jsxs)(u,{id:`list`,gap:`md`,children:[(0,d.jsxs)(t,{children:[(0,d.jsxs)(r,{children:[`Реестр`,(0,d.jsxs)(t,{children:[(0,d.jsxs)(r,{children:[`Фильтры`,(0,d.jsx)(t,{children:(0,d.jsx)(r,{children:`Сохранённые`})})]}),(0,d.jsx)(r,{children:`Группировка`})]})]}),(0,d.jsx)(r,{children:`Доска`})]}),(0,d.jsxs)(t,{ordered:!0,children:[(0,d.jsxs)(r,{children:[`Установить пакет`,(0,d.jsxs)(t,{ordered:!0,children:[(0,d.jsx)(r,{children:`Выбрать версию`}),(0,d.jsxs)(r,{children:[`Настроить реестр`,(0,d.jsx)(t,{ordered:!0,children:(0,d.jsxs)(r,{children:[(0,d.jsx)(n,{children:`.npmrc`}),` в корне проекта`]})})]})]})]}),(0,d.jsx)(r,{children:`Подключить стили`})]})]})}),imports:(0,d.jsx)(l,{from:`@chucky23/design-system/react`,names:[`List`,`ListItem`,`InlineCode`]}),usage:(0,d.jsx)(s,{use:[`Для независимых пунктов используй List. Для шагов, где важен порядок, задай ordered.`,`Помести дочерний List внутрь родительского ListItem после текста. Для вложенной нумерации задай ordered на каждом уровне. Номера добавляются автоматически.`],avoid:[{text:`Пункт редактируемого документа с флажком задачи или номером из модели данных.`,instead:{href:`/components/document-editor/lists`,label:`DocListItem`}}]}),api:(0,d.jsx)(i,{items:[{name:`List`,props:[{name:`ordered`,type:`boolean`,defaultValue:`false`,description:`Нумерованный список ol с иерархическими счётчиками вместо маркированного ul.`},{name:`children`,type:`ReactNode`,description:`Пункты ListItem. Вложенный List размещается внутри ListItem.`},{name:`id`,type:`string`,description:`Идентификатор списка для якоря или aria-describedby.`}]},{name:`ListItem`,props:[{name:`children`,type:`ReactNode`,description:`Содержимое пункта: текст, InlineCode или вложенный List.`},{name:`id`,type:`string`,description:`Идентификатор пункта для якоря или aria-describedby.`}]}]}),related:(0,d.jsx)(c,{links:[{href:`/components/document-editor/lists`,label:`DocToggle`,description:`Как свернуть пояснение к задаче.`},{href:`/components/document-editor/inline-code`,label:`InlineCode`,description:`Как оформить имя файла или команду в пункте.`},{href:`/components/markdown`,label:`Markdown`,description:`Списки, которые приходят в виде разметки.`}]})})}export{f as default};