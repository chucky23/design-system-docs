import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ga as t,Pa as n,Qa as r,Ra as i,ja as a,ka as o}from"./chunk-C3GUITPO-D03fdxoB.js";import{Fn as s,Ki as c,et as l,mi as u,ni as d,qa as f,vr as p}from"./index-C2krkJy9.js";var m=e(),h=`/design-system-docs/demo/staging-chart.svg`,g=`Число повторных уведомлений за сутки выросло к вечеру и резко снизилось после исправления`,_=[`Период`,`Повторы`,`Всего`],v=[[`До правки`,48,1200],[`После`,6,1200]],y=`<DocumentView>
  <DocColumns columns={[
    <DocImage key="chart"
      src="/demo/staging-chart.svg"
      alt="Число повторных уведомлений за сутки выросло к вечеру и резко снизилось после исправления"
      caption="Повторные уведомления за сутки"
    />,
    <DocTable key="values"
      caption="Число повторов в двух выборках"
      headers={["Период", "Повторы", "Всего"]}
      rows={[["До правки", 48, 1200], ["После", 6, 1200]]}
    />,
  ]} />
</DocumentView>`,b=String.raw`p = \frac{6}{1200} \times 100\% = 0{,}5\%`,x=`const percent = (duplicates / total) * 100`,S=`use anikin_lab_gpui::prelude::{DsDocColumn, DsDocColumns, DsDocImage, DsDocTable};

let chart = DsDocImage::new(
    "chart", "demo/staging-chart.svg",
    "Число повторных уведомлений выросло к вечеру и снизилось после исправления",
).caption("Повторные уведомления за сутки");
let table = DsDocTable::new()
    .headers_text(["Период", "Повторы", "Всего"])
    .row_text(["До правки", "48", "1200"])
    .row_text(["После", "6", "1200"]);
let comparison = DsDocColumns::new()
    .column(DsDocColumn::new([]).child(chart))
    .column(DsDocColumn::new([]).child(table));`,C=`use anikin_lab_gpui::prelude::{DsDocCodeBlock, DsDocMath};

let formula = DsDocMath::new("share", r"${b}")
    .label("Доля повторов после исправления равна половине процента");
let code = DsDocCodeBlock::new("${x}").language("typescript");`;function w(){return(0,m.jsx)(d,{kind:`component`,route:`/components/document-editor/layout`,description:`Сопоставь график с таблицей в соседних колонках. Под ними покажи формулу расчёта и код, который читатель сможет скопировать.`,example:(0,m.jsx)(s,{layout:`block`,code:y,gpuiCode:S,children:(0,m.jsx)(r,{children:(0,m.jsx)(a,{columns:[(0,m.jsx)(n,{src:h,alt:g,caption:`Повторные уведомления за сутки`},`chart`),(0,m.jsx)(t,{caption:`Число повторов в двух выборках`,headers:_,rows:v},`values`)]})})}),imports:(0,m.jsx)(p,{from:`@chucky23/design-system/react`,names:[`DocumentView`,`DocColumns`,`DocImage`,`DocTable`,`DocMath`,`DocCodeBlock`]}),usage:(0,m.jsx)(f,{use:[`Размести рядом связанные данные. При ширине DocumentView меньше 24 rem колонки выстраиваются в один столбец в порядке массива.`,`Замени путь к графику на адрес своего изображения. Укажи главный вывод в alt, а в caption добавь контекст, например период наблюдения.`,`Для таблицы задай заголовки и передай в каждой строке по ячейке на столбец. Горизонтальная прокрутка остаётся внутри таблицы.`],avoid:[{text:`Одна команда или имя переменной в середине предложения.`,instead:{href:`/components/document-editor/text`,label:`DocRun с code`}},{text:`Миниатюра вложения с индикатором загрузки и заменой при ошибке.`,instead:{href:`/components/image#placeholder`,label:`Image`}},{text:`Сортировка, фильтрация и выбор строк в рабочем реестре.`,instead:{href:`/components/table`,label:`Table`}}]}),api:(0,m.jsx)(l,{items:[{name:`DocColumns`,props:[{name:`columns`,type:`readonly ReactNode[]`,required:!0,description:`Содержимое колонок в порядке чтения. Сетка рассчитана на 2–4 столбца. В DocumentBlockSpec каждой колонке соответствует массив блоков.`},{name:`dropColumnIndex`,type:`number`,description:`Индекс с нуля. Показывает линию вставки у левого края колонки. Перемещение данных выполняет приложение.`}]},{name:`DocImage`,props:[{name:`src`,type:`string`,description:`Адрес изображения. Если адрес не задан, появится область с иконкой и текстом alt.`},{name:`alt`,type:`string`,required:!0,description:`Текстовая замена изображения. Для графика опиши тренд и значимые изменения.`},{name:`caption`,type:`ReactNode`,description:`Видимая подпись в figcaption под изображением.`}]},{name:`DocTable`,props:[{name:`headers`,type:`readonly ReactNode[]`,required:!0,description:`Заголовки столбцов. При пустом массиве строка заголовков отсутствует.`},{name:`rows`,type:`readonly (readonly ReactNode[])[]`,required:!0,description:`Строки таблицы. Каждый вложенный массив содержит ячейки одной строки.`},{name:`caption`,type:`string`,description:`Доступное имя таблицы. Если таблица шире колонки, Tab переводит фокус на область прокрутки с тем же именем. Прокручивай её стрелками.`}]}]}),related:(0,m.jsx)(u,{links:[{href:`/components/latex#api-docmath`,label:`DocMath`,description:`Формула в документе и словесное описание для скринридера.`},{href:`/components/code-block#api-doccodeblock`,label:`DocCodeBlock`,description:`Язык подсветки и копирование кода из документа.`},{href:`/components/document-editor/gutter`,label:`DocBlockRow`,description:`Выделение, перетаскивание и линии вставки.`}]}),children:(0,m.jsx)(c,{id:`calculation`,label:`Формула и код`,description:`После исправления повторились 6 уведомлений из 1200. Формула показывает подстановку чисел, а код позволяет повторить расчёт для другой выборки.`,children:(0,m.jsx)(s,{layout:`block`,gpuiCode:C,code:`<DocumentView>
  <DocMath
    formula={String.raw\`${b}\`}
    label="Доля повторов после исправления равна половине процента"
  />
  <DocCodeBlock
    language="typescript"
    code="${x}"
    codeLabel="Расчёт доли повторов в процентах"
  />
</DocumentView>`,children:(0,m.jsxs)(r,{children:[(0,m.jsx)(i,{formula:b,label:`Доля повторов после исправления равна половине процента`}),(0,m.jsx)(o,{language:`typescript`,code:x,codeLabel:`Расчёт доли повторов в процентах`})]})})})})}export{w as default};