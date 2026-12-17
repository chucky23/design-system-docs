import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Ma as t,Oa as n,Qa as r,Ua as i,Wa as a}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as o,Wa as s,Wi as c,_n as l,_r as u,ei as d,et as f,fi as p}from"./index-CxmXYwmG.js";import{t as m}from"./typography-context-CzjUM0aB.js";var h=e(),g=`<DocumentView>
  <DocQuote>
    Мне нужно видеть дату последней правки, когда я открываю отчёт.
  </DocQuote>
  <DocDivider />
  <DocCallout tone="tip">
    <DocRun bold>Решение. </DocRun>
    Показывай дату рядом с автором в шапке отчёта.
  </DocCallout>
</DocumentView>`,_=`<DocumentView>
  <DocCallout>Время указано по Москве.</DocCallout>
  <DocCallout tone="info">Отчёт обновляется каждый час.</DocCallout>
  <DocCallout tone="tip">Сохрани фильтры для следующей проверки.</DocCallout>
  <DocCallout tone="warning">За сегодня собраны данные только до полудня.</DocCallout>
  <DocCallout tone="danger">После удаления восстановить отчёт нельзя.</DocCallout>
</DocumentView>`,v=`use anikin_lab_gpui::prelude::{
    DsCalloutTone, DsDocCallout, DsDocDivider, DsDocQuote, DsDocRun,
};

let quote = DsDocQuote::new(
    "Мне нужно видеть дату последней правки, когда я открываю отчёт.",
);
let divider = DsDocDivider::new();
let tip = DsDocCallout::from_runs(DsCalloutTone::Tip, [
    DsDocRun::bold("Решение. "),
    DsDocRun::text("Показывай дату рядом с автором в шапке отчёта."),
]);`,y=`use anikin_lab_gpui::prelude::{DsCalloutTone, DsDocCallout};

let notes = [
    (DsCalloutTone::Neutral, "Время указано по Москве."),
    (DsCalloutTone::Info, "Отчёт обновляется каждый час."),
    (DsCalloutTone::Tip, "Сохрани фильтры для следующей проверки."),
    (DsCalloutTone::Warning, "За сегодня собраны данные только до полудня."),
    (DsCalloutTone::Danger, "После удаления восстановить отчёт нельзя."),
].map(|(tone, text)| DsDocCallout::new(tone, text));`;function b(){return(0,h.jsx)(d,{kind:`component`,route:`/components/document-editor/callouts`,description:`Отдели слова собеседника от авторского вывода. Цитата сохраняет реплику, разделитель обозначает переход к новой мысли, а выноска привлекает внимание к решению.`,example:(0,h.jsx)(o,{layout:`block`,code:g,gpuiCode:v,children:(0,h.jsxs)(r,{children:[(0,h.jsx)(i,{children:`Мне нужно видеть дату последней правки, когда я открываю отчёт.`}),(0,h.jsx)(t,{}),(0,h.jsxs)(n,{tone:`tip`,children:[(0,h.jsx)(a,{bold:!0,children:`Решение. `}),`Показывай дату рядом с автором в шапке отчёта.`]})]})}),imports:(0,h.jsx)(u,{from:`@chucky23/design-system/react`,names:[`DocumentView`,`DocQuote`,`DocDivider`,`DocCallout`,`DocRun`]}),usage:(0,h.jsx)(s,{use:[`Приводи дословную реплику в DocQuote. Подпиши автора или дай видимую ссылку на источник рядом с цитатой.`,`В DocCallout назови действие и его последствие словами. Цвет и значок помогают найти выноску при беглом просмотре.`],avoid:[{text:`Разделить группы кнопок или пункты меню линией.`,instead:{href:`/components/separator`,label:`Separator`}},{text:`Показать дополнительное пояснение в интерфейсе только по запросу читателя.`,instead:{href:`/components/popover#extended-overlays`,label:`Callout`}},{text:`Подтверждение удаления документа перед необратимым действием.`,instead:{href:`/components/alert-dialog`,label:`AlertDialog`}},{text:`Подсветка нескольких слов внутри абзаца.`,instead:{href:`/components/document-editor/text`,label:`DocRun`}}]}),api:(0,h.jsx)(f,{items:[{name:`DocDivider`,props:[{name:`id`,type:`string`,description:`Идентификатор разделителя. Компонент выводит hr и принимает его стандартные атрибуты. Вложенное содержимое не требуется.`}]},{name:`DocCallout`,props:[{name:`tone`,type:`"neutral" | "info" | "tip" | "warning" | "danger"`,defaultValue:`"neutral"`,description:`Задаёт фон и значок для заметки, справки, совета, предупреждения или сообщения об опасности.`},{name:`icon`,type:`ReactNode`,description:`Заменяет стандартный значок. Значок скрыт от скринридеров, поэтому продублируй смысл в тексте.`},...m]}]}),related:(0,h.jsx)(p,{links:[{href:`/components/document-editor/formatting`,label:`FormatToolbar`,description:`Выбор цвета текста и фона фрагмента.`},{href:`/components/blockquote`,label:`Blockquote`,description:`Обычная цитата и её вариант DocQuote с форматированием.`}]}),children:(0,h.jsx)(c,{id:`document-callouts-palette`,label:`Пять видов выносок`,description:`Оставь нейтральный фон для примечаний. Выбирай warning для ограничений, а danger для необратимых действий. Ниже показаны и цвета отдельных фрагментов текста.`,children:(0,h.jsx)(o,{layout:`block`,code:_,gpuiCode:y,children:(0,h.jsx)(l,{})})})})}export{b as default};