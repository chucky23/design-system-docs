import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{C as t,w as n}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{B as r,Fn as i,H as a,V as o,W as s,Wa as c,Wi as l,_i as u,_r as d,ei as f,et as p,fi as m,ua as h}from"./index-CxmXYwmG.js";var g=e();function _(){return(0,g.jsxs)(f,{kind:`component`,route:`/components/agent-ui`,description:`Агентный интерфейс: вызовы инструментов, подтверждения, шаги и субагенты, диффы, терминал, управляемый браузер и артефакты, MCP, память, откат, прерывание, токены, трассировка и оценки.`,usage:(0,g.jsx)(c,{use:[`Прозрачное отображение вызовов инструментов, шагов, планов, прогресса, субагентов и диалогов подтверждения действий агента.`,`Ревью изменений файлов, вывода терминальных команд, управляемых кадров браузера и версионированных артефактов без внешних сетевых запросов.`,`Управление MCP-серверами, коннекторами, памятью, контрольными точками, откатом, прерыванием запуска, расходом токенов, стоимостью, трассировкой и оценками.`],avoid:[{text:`Обычный мессенджер пользователей без инструментов и трассировки.`,instead:{href:`/components/messaging`,label:`Messaging`}},{text:`Отладчик кода и терминал разработки вне агентного сценария.`,instead:{href:`/components/debug-terminal`,label:`Debug & Terminal`}}]}),example:(0,g.jsx)(i,{layout:`block`,code:`<AgentStatus state="running" label="Агент проверяет дифф" />
<AgentStatus state="done" label="Тесты пройдены" />
<AgentProgress phase="Проверка изменений" completed={3} total={4} />`,children:(0,g.jsxs)(h,{gap:`sm`,children:[(0,g.jsxs)(u,{align:`center`,gap:`sm`,children:[(0,g.jsx)(n,{state:`running`,label:`Агент проверяет дифф`}),(0,g.jsx)(n,{state:`done`,label:`Тесты пройдены`})]}),(0,g.jsx)(t,{phase:`Проверка изменений`,completed:3,total:4})]})}),imports:(0,g.jsx)(d,{code:`import {
  AgentPlan,
  AgentProgress,
  AgentStatus,
  AgentStepList,
  AgentTodoList,
  ArtifactPanel,
  ArtifactVersionSwitcher,
  BrowserPreview,
  CheckpointList,
  CommandExecutionCard,
  ComputerUseViewer,
  ConnectorList,
  CostBreakdown,
  EvalResultTable,
  FileChangeCard,
  HumanInputRequest,
  InterruptButton,
  LivePreview,
  MCPServerList,
  MemoryPanel,
  MultiFileDiffReview,
  PermissionPrompt,
  RewindControl,
  SandboxStatus,
  ScreenshotStream,
  SubAgentTree,
  TaskTimeline,
  TokenUsageChart,
  ToolApprovalDialog,
  ToolCallCard,
  ToolCallGroup,
  ToolRegistryPanel,
  TraceViewer,
  computeAgentProgressPercent,
  computeCostBreakdownTotal,
  computeTokenUsageTotals,
  filterToolRegistry,
  flattenTraceSpans,
  resolveBrowserFrame,
  sortEvalResults,
  summarizeFileChanges,
} from "@chucky23/design-system/react"`}),api:(0,g.jsx)(p,{items:[{name:`ToolCallCard / ToolCallGroup / ToolApprovalDialog / PermissionPrompt`,props:[{name:`call / calls`,type:`ToolCallRecord | readonly ToolCallRecord[]`,description:`Записи вызовов инструментов с аргументами, результатом и статусом.`},{name:`callId / toolName / argsJson / onResolve`,type:`string / (callId, approved) => void`,description:`Строго одно решение на каждое открытие диалога подтверждения (Выполнить, Отклонить, Escape, фон).`},{name:`requestId / description / onDecision`,type:`string / (decision, requestId) => void`,description:`Выбор уровня разрешения (once, always, deny) ровно один раз на запрос.`}]},{name:`AgentStepList / TaskTimeline / AgentPlan / AgentTodoList / AgentStatus / AgentProgress / SubAgentTree`,props:[{name:`steps / stages / events / nodes`,type:`readonly AgentStepItem[] | TaskTimelineEvent[] | SubAgentNode[]`,description:`Структурированный ход выполнения, хронология, план и дерево субагентов.`},{name:`completed / total`,type:`number`,description:`Счётчики для расчёта процента готовности через computeAgentProgressPercent.`}]},{name:`FileChangeCard / MultiFileDiffReview / CommandExecutionCard / BrowserPreview / ScreenshotStream / ComputerUseViewer / ArtifactPanel / ArtifactVersionSwitcher / LivePreview / SandboxStatus`,props:[{name:`frames / selectedIndex / loading / onSelectIndex`,type:`readonly AgentPreviewFrame[] / number / boolean`,description:`Управляемые кадры без сетевых запросов и захвата ОС; при пустых кадрах и loading=true устаревший снимок скрывается.`},{name:`files / artifacts / versions`,type:`readonly AgentFileChangeItem[] | AgentArtifactItem[] | string[]`,description:`Ревью диффов, терминальный вывод, артефакты, переключение версий и статус песочницы.`}]},{name:`MCPServerList / ConnectorList / ToolRegistryPanel / MemoryPanel / CheckpointList / RewindControl / InterruptButton / HumanInputRequest`,props:[{name:`runId / status / onInterrupt`,type:`string / 'running' | 'stopped' / (runId) => void`,description:`Одиночное событие прерывания активного запуска с переходом в остановленное состояние.`},{name:`servers / connectors / tools / entries / checkpoints`,type:`Управляемые коллекции`,description:`Подключения MCP, внешние коннекторы, поиск по реестру, память, контрольные точки и откат.`}]},{name:`TokenUsageChart / CostBreakdown / TraceViewer / EvalResultTable`,props:[{name:`entries`,type:`readonly TokenUsageEntry[]`,description:`Составные столбцы токенов (входные, выходные, кэш) с расчётом суммы через computeTokenUsageTotals.`},{name:`rows / defaultSortDirection`,type:`readonly EvalResultRow[] / 'asc' | 'desc'`,description:`Числовая сортировка оценок через sortEvalResults с сохранением статуса и полосы заполнения у исходного ID.`}]}]}),related:(0,g.jsx)(m,{links:[{href:`/components/messaging`,label:`Messaging`,description:`Компоненты мессенджера, тредов, реакций и статусов присутствия.`},{href:`/components/debug-terminal`,label:`Debug & Terminal`,description:`Инструменты отладки, логов и встроенного терминала.`},{href:`/components/collaboration`,label:`Collaboration`,description:`Совместная работа, комментарии, аннотации и журнал активности.`}]}),children:[(0,g.jsx)(l,{id:`agent-execution`,label:`Выполнение, подтверждения и субагенты`,description:`ToolCallCard, ToolCallGroup, ToolApprovalDialog, PermissionPrompt, AgentStepList, TaskTimeline, AgentPlan, AgentTodoList, AgentStatus, AgentProgress и SubAgentTree.`,children:(0,g.jsx)(i,{fragment:!0,layout:`block`,code:`<ToolApprovalDialog callId="call-7" toolName="write_file" argsJson='{"path":"notes.md"}' open onResolve={onResolve} />
<PermissionPrompt requestId="perm-1" description="Запись изменений" onDecision={onDecision} />
<SubAgentTree nodes={nodes} selectedId={selectedId} onSelectNode={setSelectedId} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let dlg = DsToolApprovalDialog::new("dlg", "call-7", "write_file", r#"{"path":"notes.md"}"#);
let perm = DsPermissionPrompt::new("perm", "perm-1", "Запись изменений");`,children:(0,g.jsx)(a,{})})}),(0,g.jsx)(l,{id:`agent-workspace`,label:`Файлы, команды, браузер и артефакты`,description:`FileChangeCard, MultiFileDiffReview, CommandExecutionCard, BrowserPreview, ScreenshotStream, ComputerUseViewer, ArtifactPanel, ArtifactVersionSwitcher, LivePreview и SandboxStatus.`,children:(0,g.jsx)(i,{fragment:!0,layout:`block`,code:`<BrowserPreview url="https://example.test" frames={frames} selectedIndex={1} onSelectIndex={setIndex} />
<MultiFileDiffReview files={files} onAcceptFile={acceptFile} onAcceptAll={acceptAll} />
<ArtifactVersionSwitcher versions={["v1", "v2", "v3"]} currentVersion={ver} onVersionChange={setVer} />`,gpuiCode:`let preview = DsBrowserPreview::new("bp", "https://example.test", frames).selected_index(1);
let diff = DsMultiFileDiffReview::new("diff", files);`,children:(0,g.jsx)(s,{})})}),(0,g.jsx)(l,{id:`agent-connectors-state`,label:`Коннекторы, память, откат и прерывание`,description:`MCPServerList, ConnectorList, ToolRegistryPanel, MemoryPanel, CheckpointList, RewindControl, InterruptButton и HumanInputRequest.`,children:(0,g.jsx)(i,{fragment:!0,layout:`block`,code:`<InterruptButton runId="run-2" status={status} onInterrupt={stopRun} />
<CheckpointList checkpoints={checkpoints} selectedId={cpId} onSelectCheckpoint={setCpId} />
<RewindControl targetCheckpoint={activeCp} onConfirmRewind={rewindTo} />`,gpuiCode:`let interrupt = DsInterruptButton::new("int", "run-2", true);
let rewind = DsRewindControl::new("rw", "cp-1", "После генерации токенов");`,children:(0,g.jsx)(o,{})})}),(0,g.jsx)(l,{id:`agent-analytics`,label:`Токены, стоимость, трассировка и оценки`,description:`TokenUsageChart, CostBreakdown, TraceViewer и EvalResultTable.`,children:(0,g.jsx)(i,{fragment:!0,layout:`block`,code:`<TokenUsageChart entries={[{ id: "tok-1", label: "Шаг 1", input: 10, output: 5, cache: 2 }]} />
<EvalResultTable rows={evalRows} defaultSortDirection="asc" />`,gpuiCode:`let tokens = DsTokenUsageChart::new("tok", entries);
let evals = DsEvalResultTable::new("evals", rows).ascending(true);`,children:(0,g.jsx)(r,{})})})]})}export{_ as default};