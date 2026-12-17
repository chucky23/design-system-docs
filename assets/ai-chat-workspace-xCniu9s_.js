import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Di as t,Ib as n}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as r,G as i,J as a,K as o,Wa as s,Wi as c,Y as l,_r as u,ei as d,et as f,fi as p,q as m,ua as h}from"./index-CxmXYwmG.js";var g=e();function _(){return(0,g.jsxs)(d,{kind:`component`,route:`/components/ai-chat-workspace`,description:`Рабочее пространство ИИ-чата: выбор модели и режима, переключение инструментов, параметры генерации, системная инструкция, токены, окно контекста и стоимость, список разговоров, папки и проекты с базой знаний, публикация, экспорт, стартовый экран и библиотека промптов.`,usage:(0,g.jsx)(s,{use:[`Настройка модели, режима, инструментов, температуры, системной инструкции и отслеживание токенов/стоимости.`,`Навигация по разговорам, поиск, создание нового чата через callback владельца, папки, проекты и материалы знаний.`,`Опубликованный просмотр только для чтения, экспорт разговора, стартовый экран, продолжения и библиотека промптов.`],avoid:[{text:`Командный мессенджер, каналы и видеозвонки.`,instead:{href:`/components/messaging`,label:`Messaging`}},{text:`Умная автопрокрутка истории без панелей рабочего пространства ИИ.`,instead:{href:`/components/message-scroller`,label:`MessageScroller`}}]}),example:(0,g.jsx)(r,{layout:`block`,code:`<TokenCounter tokens={4280} limit={128_000} />
<CostEstimator inputTokens={100_000} outputTokens={20_000} inputPricePer1M={1.25} outputPricePer1M={5} />`,children:(0,g.jsxs)(h,{gap:`sm`,children:[(0,g.jsx)(n,{tokens:4280,limit:128e3}),(0,g.jsx)(t,{inputTokens:1e5,outputTokens:2e4,inputPricePer1M:1.25,outputPricePer1M:5})]})}),imports:(0,g.jsx)(u,{code:`import {
  CapabilityCards,
  ChatFolderList,
  ContextWindowMeter,
  ConversationExport,
  ConversationItem,
  ConversationList,
  ConversationSearch,
  CostEstimator,
  FollowUpSuggestions,
  Greeting,
  ModeSelector,
  ModelSelector,
  NewChatButton,
  ParameterPanel,
  ProjectKnowledgePanel,
  ProjectList,
  PromptLibrary,
  PromptTemplateMenu,
  SharedConversationView,
  StarterPrompts,
  SuggestionChips,
  SystemPromptEditor,
  TemperatureSlider,
  TokenCounter,
  ToolToggleMenu,
  WelcomeScreen,
} from "@chucky23/design-system/react"`}),api:(0,g.jsx)(f,{items:[{name:`ModelSelector / ModeSelector / ToolToggleMenu / PromptTemplateMenu`,props:[{name:`models / modes / tools / templates`,type:`readonly arrays`,required:!0,description:`Модели с группировкой и доступностью, режимы, инструменты и шаблоны промптов.`},{name:`selectedId / onSelect / onToggle`,type:`string / callbacks`,description:`Активный выбор и переключение состояния инструментов.`}]},{name:`TemperatureSlider / ParameterPanel / SystemPromptEditor / TokenCounter / ContextWindowMeter / CostEstimator`,props:[{name:`value / onChange / onSave`,type:`number | AiChatGenerationParams`,description:`Ограниченный диапазон температуры, согласованные параметры генерации и системная инструкция.`},{name:`usedTokens / maxTokens / inputPricePer1M / outputPricePer1M`,type:`number`,description:`Счётчик токенов, заполнение контекстного окна и расчёт стоимости.`}]},{name:`ConversationList / ConversationItem / ConversationSearch / NewChatButton / ChatFolderList / ProjectList / ProjectKnowledgePanel`,props:[{name:`conversations / activeId / onCreate`,type:`readonly AiChatConversationSummary[]`,description:`Управление списком разговоров: NewChatButton отправляет ровно одно действие владельцу.`},{name:`folders / projects / items`,type:`readonly arrays`,description:`Папки разговоров ChatFolderList (без коллизии с FolderList), проекты и материалы знаний.`}]},{name:`SharedConversationView / ConversationExport / WelcomeScreen / Greeting / SuggestionChips / StarterPrompts / CapabilityCards / FollowUpSuggestions / PromptLibrary`,props:[{name:`messages / onExport / templates / onSelect`,type:`typed models`,description:`Просмотр только для чтения, экспорт формата, стартовый экран и фильтруемый каталог промптов.`}]}]}),related:(0,g.jsx)(p,{links:[{href:`/components/messaging`,label:`Messaging`,description:`Каналы, сообщения, треды и звонки мессенджера.`},{href:`/components/message-scroller`,label:`MessageScroller`,description:`Автопрокрутка ленты сообщений с паузой.`},{href:`/components/collaboration`,label:`Collaboration`,description:`Совместное редактирование и комментарии.`}]}),children:[(0,g.jsx)(c,{id:`ai-chat-models`,label:`Модели, режимы, инструменты и шаблоны`,description:`ModelSelector, ModeSelector, ToolToggleMenu и PromptTemplateMenu.`,children:(0,g.jsx)(r,{fragment:!0,layout:`block`,code:`<ModelSelector models={models} selectedId={modelId} onSelect={setModelId} />
<ToolToggleMenu tools={tools} onToggle={toggleTool} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let ms = DsModelSelector::new("ms", models, "g-pro");
let tools = DsToolToggleMenu::new("tools", tools);`,children:(0,g.jsx)(o,{})})}),(0,g.jsx)(c,{id:`ai-chat-parameters`,label:`Параметры генерации, токены и стоимость`,description:`TemperatureSlider, ParameterPanel, SystemPromptEditor, TokenCounter, ContextWindowMeter и CostEstimator.`,children:(0,g.jsx)(r,{fragment:!0,layout:`block`,code:`<ParameterPanel value={params} onChange={setParams} />
<ContextWindowMeter usedTokens={64000} maxTokens={128000} />
<CostEstimator inputTokens={100000} outputTokens={20000} inputPricePer1M={1.25} outputPricePer1M={5} />`,gpuiCode:`let pp = DsParameterPanel::new("pp", DsAiChatGenerationParams::default());
let ctx = DsContextWindowMeter::new("ctx", 64_000, 128_000);
let cost = DsCostEstimator::new("cost", 100_000, 20_000, 1.25, 5.0);`,children:(0,g.jsx)(m,{})})}),(0,g.jsx)(c,{id:`ai-chat-conversations`,label:`Разговоры, папки, проекты и база знаний`,description:`ConversationList, ConversationItem, ConversationSearch, NewChatButton, ChatFolderList, ProjectList и ProjectKnowledgePanel.`,children:(0,g.jsx)(r,{fragment:!0,layout:`block`,code:`<NewChatButton onCreate={createChat} />
<ConversationList conversations={conversations} activeId={activeId} onSelect={setActiveId} />
<ChatFolderList folders={folders} selectedId={folderId} onSelect={setFolderId} />`,gpuiCode:`let btn = DsNewChatButton::new("new");
let list = DsConversationList::new("cl", conversations).active_id("A");
let folders = DsChatFolderList::new("fl", folders).selected_id("work");`,children:(0,g.jsx)(i,{})})}),(0,g.jsx)(c,{id:`ai-chat-share-export`,label:`Опубликованный разговор и экспорт`,description:`SharedConversationView и ConversationExport.`,children:(0,g.jsx)(r,{fragment:!0,layout:`block`,code:`<SharedConversationView title="Разбор" sharedAt="01.12.2026" messages={messages} />
<ConversationExport onExport={exportChat} />`,gpuiCode:`let shared = DsSharedConversationView::new("sv", "Разбор", "01.12.2026", messages);
let exp = DsConversationExport::new("exp", DsAiChatExportFormat::Markdown);`,children:(0,g.jsx)(a,{})})}),(0,g.jsx)(c,{id:`ai-chat-welcome-library`,label:`Стартовый экран, предложения и библиотека промптов`,description:`WelcomeScreen, Greeting, SuggestionChips, StarterPrompts, CapabilityCards, FollowUpSuggestions и PromptLibrary.`,children:(0,g.jsx)(r,{fragment:!0,layout:`block`,code:`<WelcomeScreen headline="Рабочее пространство" subtitle="Выберите сценарий" capabilities={caps} starterPrompts={starters} suggestions={chips} />
<FollowUpSuggestions suggestions={followUps} onSelect={pick} />
<PromptLibrary templates={templates} onSelect={pickTemplate} />`,gpuiCode:`let ws = DsWelcomeScreen::new("ws", "Рабочее пространство", "Выберите сценарий", caps, chips);
let lib = DsPromptLibrary::new("lib", templates).category("all");`,children:(0,g.jsx)(l,{})})})]})}export{_ as default};