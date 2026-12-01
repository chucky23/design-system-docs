import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{$ as t,Fa as n,Fi as r,Kr as i,On as a,an as o,in as s,lr as c,nn as l,on as u,ri as d,rn as f,tn as p}from"./index-anwOiMyD.js";var m=e();function h(){return(0,m.jsxs)(i,{kind:`component`,route:`/components/devtools`,description:`Инструменты БД, API, структурных форматов, утилит разработчика и инфраструктуры: подключения, схемы и ER-диаграммы, SQL-редактор с историей и планом, Redis, JSON/YAML/XML, HTTP/WebSocket/GraphQL, RegExp, Base64/URL/Hex, WCAG-контраст, контейнеры, pod-ы и монитор ресурсов.`,usage:(0,m.jsx)(n,{use:[`Работа с подключениями к БД, схемами, ER-диаграммами, SQL-запросами, планом EXPLAIN, индексами и ключами Redis.`,`Просмотр и редактирование JSON/BSON, YAML и XML с диагностикой строк и копированием JSONPath.`,`Конструктор HTTP-запросов с переменными окружения, WebSocket-консоль, GraphQL, RegExp, Base64/Encoder, WCAG-контраст и мониторинг контейнеров/pod-ов.`],avoid:[{text:`Отладка процессов, брейкпоинты и эмулятор терминала.`,instead:{href:`/components/debug-terminal`,label:`Debug & Terminal`}},{text:`Полноценный редактор исходного кода с мини-картой и мультикурсором.`,instead:{href:`/components/code-editor`,label:`CodeEditor`}}]}),example:(0,m.jsx)(a,{fragment:!0,layout:`block`,code:`<ConnectionManager connections={connections} activeId={activeId} onConnect={connect} />
<SchemaTree schemas={schemas} onSelect={selectPath} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let cm = DsConnectionManager::new("cm", connections).active_id("pg-1");
let st = DsSchemaTree::new("st", schemas);`,children:(0,m.jsx)(l,{})}),imports:(0,m.jsx)(c,{code:`import {
  ApiRequestBuilder,
  Base64Tool,
  CollectionTree,
  ColorContrastChecker,
  ConnectionForm,
  ConnectionManager,
  ContainerList,
  ERDiagram,
  EncoderTool,
  EnvironmentSelector,
  GraphQLExplorer,
  HeadersTable,
  IndexManager,
  JsonDocumentViewer,
  JsonEditor,
  JsonTree,
  JsonViewer,
  PodList,
  QueryEditor,
  QueryHistory,
  QueryParamsEditor,
  QueryPlanViewer,
  QueryResultGrid,
  RedisKeyBrowser,
  RegexTester,
  ResourceMonitor,
  ResponseViewer,
  SchemaTree,
  TableStructureEditor,
  WebSocketConsole,
  XmlViewer,
  YamlViewer,
} from "@chucky23/design-system/react"`}),api:(0,m.jsx)(t,{items:[{name:`ConnectionManager / ConnectionForm / SchemaTree / ERDiagram`,props:[{name:`connections / schemas / tables / relations`,type:`readonly arrays`,required:!0,description:`Модели подключений к БД, дерева схем и связей внешних ключей.`},{name:`onConnect / onSave / onSelect`,type:`callbacks`,description:`Обработчики подключения, сохранения параметров и выбора объекта схемы.`}]},{name:`QueryEditor / QueryResultGrid / QueryHistory / QueryPlanViewer / TableStructureEditor / IndexManager / RedisKeyBrowser`,props:[{name:`defaultValue / onRun`,type:`string / (sql: string) => void`,description:`SQL-запрос с историей Undo/Redo и явным запуском без автозапуска при рендере.`},{name:`columns / rows / plan / indexes / keys`,type:`typed models`,description:`Результаты SQL с NULL-метками, дерево EXPLAIN, индексы и ключи Redis с glob-фильтром.`}]},{name:`JsonDocumentViewer / JsonViewer / JsonTree / JsonEditor / YamlViewer / XmlViewer`,props:[{name:`source / onCopyPath / onValidChange`,type:`string / callbacks`,description:`Разбор JSON/BSON, YAML и XML с диагностикой строк, поиском и копированием JSONPath.`}]},{name:`ApiRequestBuilder / ResponseViewer / HeadersTable / QueryParamsEditor / EnvironmentSelector / CollectionTree / WebSocketConsole / GraphQLExplorer`,props:[{name:`environmentVariables / onSend / response / messages / schemaTypes`,type:`typed models`,description:`Детерминированные HTTP/WS/GraphQL панели без встроенных сетевых вызовов.`}]},{name:`RegexTester / Base64Tool / EncoderTool / ColorContrastChecker / ContainerList / PodList / ResourceMonitor`,props:[{name:`defaultPattern / defaultInput / defaultForeground / containers / pods / metrics`,type:`typed props`,description:`Утилиты кодирования, регулярных выражений, WCAG 2.1 контраста и мониторинга инфры.`}]}]}),related:(0,m.jsx)(d,{links:[{href:`/components/debug-terminal`,label:`Debug & Terminal`,description:`Отладчик, логи, сетевой инспектор и терминал.`},{href:`/components/code-editor`,label:`CodeEditor`,description:`Базовый редактор кода и встроенные декорации.`},{href:`/components/table`,label:`Table`,description:`Таблицы данных и DataGrid.`}]}),children:[(0,m.jsx)(r,{id:`devtools-db-schema`,label:`Подключения, схемы и ER-диаграмма`,description:`ConnectionManager, ConnectionForm, SchemaTree и ERDiagram.`,children:(0,m.jsx)(a,{fragment:!0,layout:`block`,code:`<ConnectionManager connections={connections} activeId={activeId} onConnect={connect} />
<ERDiagram tables={tables} relations={relations} />`,gpuiCode:`let cm = DsConnectionManager::new("cm", connections).active_id("pg-1");
let er = DsERDiagram::new("er", tables, relations);`,children:(0,m.jsx)(l,{})})}),(0,m.jsx)(r,{id:`devtools-sql-redis`,label:`SQL-запросы, структура, индексы и Redis`,description:`QueryEditor, QueryResultGrid, QueryHistory, QueryPlanViewer, TableStructureEditor, IndexManager и RedisKeyBrowser.`,children:(0,m.jsx)(a,{fragment:!0,layout:`block`,code:`<QueryEditor defaultValue="SELECT 1" onRun={runQuery} />
<QueryResultGrid columns={columns} rows={rows} />
<RedisKeyBrowser keys={redisKeys} />`,gpuiCode:`let qe = DsQueryEditor::new("qe", "SELECT 1");
let redis = DsRedisKeyBrowser::new("redis", keys).pattern("session:*");`,children:(0,m.jsx)(o,{})})}),(0,m.jsx)(r,{id:`devtools-formats`,label:`JSON, BSON, YAML и XML`,description:`JsonDocumentViewer, JsonViewer, JsonTree, JsonEditor, YamlViewer и XmlViewer.`,children:(0,m.jsx)(a,{fragment:!0,layout:`block`,code:`<JsonTree source='{"a":{"b":"needle"},"c":0}' onCopyPath={copyPath} />
<JsonEditor defaultValue='{"ok":true}' />
<YamlViewer source={yaml} />
<XmlViewer source={xml} />`,gpuiCode:`let jt = DsJsonTree::new("jt", json).search("needle");
let yv = DsYamlViewer::new("yv", yaml);
let xv = DsXmlViewer::new("xv", xml);`,children:(0,m.jsx)(f,{})})}),(0,m.jsx)(r,{id:`devtools-api`,label:`API, WebSocket и GraphQL`,description:`ApiRequestBuilder, ResponseViewer, HeadersTable, QueryParamsEditor, EnvironmentSelector, CollectionTree, WebSocketConsole и GraphQLExplorer.`,children:(0,m.jsx)(a,{fragment:!0,layout:`block`,code:`<ApiRequestBuilder defaultUrl="{{baseUrl}}/v1/viewer" environmentVariables={env.variables} onSend={send} />
<ResponseViewer response={response} />
<WebSocketConsole endpoint="wss://stream.anikin.lab/events" status="connected" messages={messages} />`,gpuiCode:`let api = DsApiRequestBuilder::new("api", "GET", "{{baseUrl}}/v1/viewer").env_vars(vars);
let ws = DsWebSocketConsole::new("ws", "wss://stream.anikin.lab/events", true, messages);`,children:(0,m.jsx)(p,{})})}),(0,m.jsx)(r,{id:`devtools-utils`,label:`RegExp, Base64, кодировщик и контраст WCAG`,description:`RegexTester, Base64Tool, EncoderTool и ColorContrastChecker.`,children:(0,m.jsx)(a,{fragment:!0,layout:`block`,code:`<RegexTester />
<Base64Tool defaultInput="foo" />
<EncoderTool defaultMode="hex" defaultInput="hi" />
<ColorContrastChecker />`,gpuiCode:`let b64 = DsBase64Tool::new("b64", "foo", false);
let wcag = DsColorContrastChecker::new("wcag", fg_hex, bg_hex);`,children:(0,m.jsx)(u,{})})}),(0,m.jsx)(r,{id:`devtools-infra`,label:`Контейнеры, pod-ы и монитор ресурсов`,description:`ContainerList, PodList и ResourceMonitor.`,children:(0,m.jsx)(a,{fragment:!0,layout:`block`,code:`<ContainerList containers={containers} onAction={handleAction} />
<PodList pods={pods} />
<ResourceMonitor metrics={metrics} />`,gpuiCode:`let cl = DsContainerList::new("cl", containers);
let pl = DsPodList::new("pl", pods).namespace("prod");
let rm = DsResourceMonitor::new("rm", metrics);`,children:(0,m.jsx)(s,{})})})]})}export{h as default};