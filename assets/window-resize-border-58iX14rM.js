import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{At as t,Ht as n,Pt as r,Vn as i,gn as a,kt as o,lt as s}from"./index-CZRb4J_a.js";var c=e();function l(){return(0,c.jsxs)(r,{kind:`guide`,route:`/components/window-resize-border`,description:`В системно оформленном окне macOS край и угол принимают перетаскивание, если хост разрешил изменение размера.`,related:(0,c.jsx)(n,{links:[{href:`/components/window-controls`,label:`WindowControls`,description:`Кнопки закрытия, сворачивания и изменения режима окна.`}]}),children:[(0,c.jsxs)(a,{id:`window`,label:`Воспроизведение в окне`,description:`Запусти пример в настольном приложении. В обычной вкладке браузера приложению доступна только область страницы.`,children:[(0,c.jsxs)(o,{children:[(0,c.jsx)(t,{children:`Открой окно со штатным оформлением. В Tauri оставь decorations включённым.`}),(0,c.jsx)(t,{children:`Помести в содержимое две карточки с переносом. Сузь окно до двух рядов, затем потяни нижний правый угол вправо. По мере увеличения ширины карточки должны встать в один ряд.`}),(0,c.jsx)(t,{children:`Повтори с resizable(false) в GPUI или set_resizable(false) в Tauri. Угол сохраняет исходный размер окна.`})]}),(0,c.jsx)(s,{title:`GPUI`,layout:`block`,themeToggle:!1,widthToggle:!1,defaultCodeOpen:!0,gpuiCode:`use anikin_lab_gpui::prelude::DsWindowChrome;

let options = DsWindowChrome::new()
    .title("Предпросмотр проекта")
    .inset_titlebar(false)
    .resizable(true)
    .into_window_options(cx);
// Передай options первым аргументом в cx.open_window.`,children:(0,c.jsx)(i,{children:`Задай параметры перед вызовом open_window.`})}),(0,c.jsx)(s,{title:`Tauri`,layout:`block`,fragment:!0,codeLanguage:`rust`,themeToggle:!1,widthToggle:!1,defaultCodeOpen:!0,code:`// src-tauri/src/lib.rs, внутри setup существующего приложения.
use tauri::Manager as _;

if let Some(window) = app.get_webview_window("main") {
    window.set_resizable(true)?;
}`,children:(0,c.jsx)(i,{children:`Используй метку окна из конфигурации приложения. В примере это main.`})})]}),(0,c.jsx)(a,{id:`limits`,label:`Платформы`,children:(0,c.jsx)(i,{children:`Пример относится к системной рамке macOS. Поведение собственных рамок, Windows и Linux зависит от настроек хоста.`})})]})}export{l as default};