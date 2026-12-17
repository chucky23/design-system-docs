import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Fn as t,Wa as n,Wi as r,_a as i,_r as a,bn as o,ei as s,et as c,fi as l}from"./index-CxmXYwmG.js";var u=e(),d=`import { useState } from "react"
import {
  DocLinkPopover, DocLinkPreview, DocMentionMenu, DocPageLink,
} from "@chucky23/design-system/react"

export function DocumentLinks() {
  const [url, setUrl] = useState("example.com/notes")
  const [error, setError] = useState("Укажи полный адрес, начинающийся с https://")
  const [result, setResult] = useState("")

  function apply(value: string) {
    const address = URL.parse(value)
    if (address?.protocol !== "https:") {
      setError("Укажи полный адрес, начинающийся с https://")
      return
    }
    setResult(address.href)
  }

  return (
    <>
      <DocLinkPopover
        value={url} error={error}
        onValueChange={value => {
          setUrl(value)
          setError("")
        }}
        onSubmitUrl={apply} onOpenLink={apply}
        onRemoveLink={() => setResult("")}
      />
      <DocMentionMenu
        items={[
          { id: "u1", kind: "user", label: "Анна Орлова", initials: "АО" },
          { id: "p1", kind: "page", label: "Правила", path: "Chora" },
        ]}
        onSelect={item => setResult(item.id)}
      />
      <output>{result}</output>
      <DocPageLink title="Свойства упоминаний" href="#api-docmentionmenu" />
      <DocLinkPreview path={["Chora", "Правила"]}
        excerptBefore="Укажи " highlightedText="автора"
        excerptAfter=" в шапке документа." />
    </>
  )
}`,f=`use anikin_lab_gpui::prelude::{
    DsDocLinkPopover, DsDocLinkPreview, DsDocMentionItem, DsDocMentionMenu, DsDocPageLink,
};

let link = DsDocLinkPopover::new("link")
    .url("https://example.com/notes")
    .has_existing_link(true);
let mentions = DsDocMentionMenu::new("mentions").items([
    DsDocMentionItem::person("u1", "Анна Орлова").initials("АО"),
    DsDocMentionItem::page("p1", "Правила").path("Chora"),
]);
let page = DsDocPageLink::new("rules", "Свойства упоминаний");
let preview = DsDocLinkPreview::new("preview", "Укажи автора в шапке документа.")
    .path(["Chora", "Правила"])
    .highlight("автора")
    .trigger(page);`;function p(){return(0,u.jsx)(s,{kind:`component`,route:`/components/document-editor/links`,description:`DocLinkPopover редактирует адрес, DocMentionMenu ищет людей и страницы по «@». DocPageLink ведёт на страницу, а DocLinkPreview показывает её содержимое до перехода.`,example:(0,u.jsx)(t,{layout:`block`,code:d,gpuiCode:f,children:(0,u.jsx)(o,{group:`links`})}),imports:(0,u.jsx)(a,{from:`@chucky23/design-system/react`,names:[`DocLinkPopover`,`DocMentionMenu`,`DocPageLink`,`DocLinkPreview`]}),usage:(0,u.jsx)(n,{use:[`Для правки адреса сохрани выделение до перевода фокуса в поле. Применяй ссылку к сохранённому диапазону после проверки адреса.`,`Для упоминаний передай в query текст после «@». При выборе сохрани id сущности, чтобы ссылка пережила переименование.`],avoid:[{text:`Для обычной ссылки внутри предложения.`,instead:{label:`Link`,href:`/components/document-editor/body#links`}},{text:`Для выбора типа нового блока по «/».`,instead:{label:`BlockInsertMenu`,href:`/components/document-editor/menus`}}]}),api:(0,u.jsx)(c,{items:[{name:`DocLinkPopover`,props:[{name:`value`,type:`string`,description:`Адрес под управлением приложения. Обновляй при каждом изменении поля.`},{name:`defaultValue`,type:`string`,defaultValue:`""`,description:`Начальный адрес, если value не задан.`},{name:`placeholder`,type:`string`,defaultValue:`"https://example.com"`,description:`Образец адреса в пустом поле.`},{name:`error`,type:`string`,description:`Помечает поле как ошибочное, связывает его с сообщением и блокирует кнопку «Открыть».`},{name:`onValueChange`,type:`(value: string) => void`,description:`Получает текущий ввод. При удалении ссылки приходит пустая строка.`},{name:`onSubmitUrl`,type:`(value: string) => void`,description:`Вызывается по Enter даже при ошибке. Проверь адрес до записи. Пока пользователь выбирает символ через IME, Enter и Escape не отправляют и не отменяют адрес.`},{name:`onCancel`,type:`() => void`,description:`Запрос отмены по Escape. Восстанови прежнее значение и верни фокус.`},{name:`onOpenLink`,type:`(value: string) => void`,description:`Передаёт адрес приложению по кнопке «Открыть». Переход выполняет приложение.`},{name:`onRemoveLink`,type:`() => void`,description:`Вызывается после очистки поля. Удали ссылку, сохранив подпись.`},{name:`trigger`,type:`ReactElement`,description:`Кнопка открытия всплывающей панели. Без кнопки поле и действия встроены в страницу.`},{name:`open`,type:`boolean`,description:`Видимость панели при заданном trigger.`},{name:`defaultOpen`,type:`boolean`,description:`Начальная видимость всплывающей панели.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Получает запрос на изменение видимости.`}]},{name:`DocMentionMenu`,props:[{name:`items`,type:`readonly DocMentionItem[]`,required:!0,description:`Доступные участники и страницы в порядке показа.`},{name:`query`,type:`string`,defaultValue:`""`,description:`Поиск подстроки по label и path без учёта регистра.`},{name:`activeIndex`,type:`number`,description:`Индекс с нуля в отфильтрованном списке.`},{name:`defaultActiveIndex`,type:`number`,defaultValue:`0`,description:`Начальная позиция при внутреннем управлении.`},{name:`onActiveIndexChange`,type:`(index: number) => void`,description:`Сообщает об изменении активной строки при наведении или перемещении с клавиатуры.`},{name:`onSelect`,type:`(item: DocMentionItem) => void`,description:`Возвращает выбранную запись по клику, Enter или пробелу.`},{name:`onClose`,type:`() => void`,description:`Запрос закрытия списка по Escape.`},{name:`emptyText`,type:`string`,defaultValue:`"Ничего не найдено"`,description:`Сообщение при отсутствии совпадений.`}]},{name:`DocMentionItem`,props:[{name:`id`,type:`string`,required:!0,description:`Стабильный уникальный ключ записи.`},{name:`kind`,type:`"user" | "page"`,required:!0,description:`Для участника отображается аватар, для страницы иконка документа.`},{name:`label`,type:`string`,required:!0,description:`Имя участника или заголовок страницы.`},{name:`path`,type:`string`,description:`Роль участника или путь к странице справа от названия.`},{name:`avatarSrc`,type:`string`,description:`Адрес изображения участника.`},{name:`initials`,type:`string`,description:`Подпись вместо изображения. По умолчанию берутся первые два символа label в верхнем регистре.`}]},{name:`DocPageLink`,props:[{name:`title`,type:`string`,required:!0,description:`Видимое название связанной страницы.`},{name:`href`,type:`string`,defaultValue:`"#"`,description:`Адрес ссылки. Укажи полный путь или якорь раздела.`},{name:`icon`,type:`ReactNode`,description:`Иконка страницы вместо стандартного FileTextIcon.`},{name:`onOpen`,type:`() => void`,description:`Отменяет обычный переход и передаёт управление приложению. После него вызывается onClick, если он задан.`}]},{name:`DocLinkPreview`,props:[{name:`path`,type:`readonly string[]`,required:!0,description:`Путь по разделам. Пустой массив скрывает навигационную цепочку.`},{name:`highlightedText`,type:`string`,required:!0,description:`Выделенный фрагмент совпадения.`},{name:`excerptBefore`,type:`string`,description:`Текст до совпадения, включая пробел перед ним.`},{name:`excerptAfter`,type:`string`,description:`Текст после совпадения с нужными пробелами и знаками препинания.`},{name:`trigger`,type:`ReactNode`,description:`Элемент, при наведении на который появится карточка. Без него карточка видна постоянно.`},{name:`open`,type:`boolean`,description:`Видимость всплывающей карточки при заданном trigger.`},{name:`defaultOpen`,type:`boolean`,description:`Начальная видимость всплывающей карточки.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Получает запрос на открытие или закрытие карточки.`}]}]}),related:(0,u.jsx)(l,{links:[{label:`FormatToolbar`,href:`/components/document-editor/formatting`,description:`Как вызвать правку ссылки для выделенного текста.`},{label:`DocRun`,href:`/components/document-editor/text`,description:`Отображение упоминания или ссылки внутри строки.`}]}),children:(0,u.jsx)(r,{id:`address`,label:`Проверка адреса`,description:`В примере кнопка «Открыть» показывает выбранный адрес без внешнего перехода. В приложении проверь допустимую схему URL перед сохранением и перед переходом.`,children:(0,u.jsx)(i,{label:`События поля ссылки`,columns:[{label:`Действие`},{label:`Поведение`}],rows:[[`Ввод адреса`,`Обнови черновик. Убери старую ошибку, чтобы пользователь мог исправить адрес.`],[`Enter`,`Проверь адрес в onSubmitUrl. Если он некорректен, оставь поле открытым и передай пояснение в error.`],[`Открыть`,`При пустом адресе или наличии ошибки кнопка недоступна. В остальных случаях обработай onOpenLink.`],[`Убрать ссылку`,`Сначала приходит onValueChange с пустой строкой, затем onRemoveLink.`]]})})})}export{p as default};