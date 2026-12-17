import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{gp as t,yx as n}from"./chunk-7G5QIKRF-C6bEEIH8.js";import{Fn as r,Fr as i,Ir as a,Lr as o,Pr as s,Rr as c,Wa as l,Wi as u,_i as d,_r as f,ei as p,et as m,fi as h,ua as g,zr as _}from"./index-CxmXYwmG.js";var v=e();function y(){return(0,v.jsxs)(p,{kind:`component`,route:`/components/messaging`,description:`Компоненты мессенджера, присутствия, звонков и локальных медиа-пикеров: списки каналов и личных диалогов, сообщения с реакциями, тредами и каноническим TypingIndicator, статусы присутствия, панель звонка, видеосетка, управляемый просмотр экрана, входящий вызов, стикеры и GIF.`,usage:(0,v.jsx)(l,{use:[`Навигация по каналам и личным диалогам с непрочитанными счётчиками, шапкой канала и закреплёнными сообщениями.`,`Лента сообщений с реакциями, отметками доставки, разделителем новых сообщений, тредами и каноническим TypingIndicator.`,`Статусы присутствия, список участников, карточка профиля, аудиокомнаты, видеосетка, входящий вызов и локальные каталоги стикеров/GIF.`],avoid:[{text:`Лента автопрокрутки без доменных блоков мессенджера.`,instead:{href:`/components/message-scroller`,label:`MessageScroller`}},{text:`Комментарии и правки в документах совместного редактирования.`,instead:{href:`/components/collaboration`,label:`Collaboration`}}]}),example:(0,v.jsx)(r,{layout:`block`,code:`<OnlineStatus presence="online" />
<OnlineStatus presence="dnd" />
<TypingIndicator label="Алина Орлова печатает" />`,children:(0,v.jsxs)(g,{gap:`sm`,children:[(0,v.jsxs)(d,{align:`center`,gap:`sm`,children:[(0,v.jsx)(t,{presence:`online`}),(0,v.jsx)(t,{presence:`dnd`})]}),(0,v.jsx)(n,{label:`Алина Орлова печатает`})]})}),imports:(0,v.jsx)(f,{code:`import {
  CallControls,
  ChannelHeader,
  ChannelItem,
  ChannelList,
  ChatList,
  ChatMessage,
  DirectMessageItem,
  GifPicker,
  HuddleIndicator,
  IncomingCallDialog,
  MemberList,
  MessageReactions,
  MessageThread,
  OnlineStatus,
  ParticipantTile,
  PinnedMessages,
  ReadReceipt,
  ScreenShareView,
  StatusSetter,
  StickerPicker,
  ThreadPanel,
  TypingIndicator,
  UnreadDivider,
  UserProfileCard,
  VideoCallGrid,
  VoiceCallBar,
} from "@chucky23/design-system/react"`}),api:(0,v.jsx)(m,{items:[{name:`ChannelList / ChatList / ChannelItem / DirectMessageItem / ChannelHeader / PinnedMessages`,props:[{name:`channels / directChats`,type:`readonly MessagingChannel[] | MessagingDirectChat[]`,description:`Списки каналов и личных диалогов с единым ключом activeId.`},{name:`activeId / onSelect`,type:`string | null / (id: string) => void`,description:`Активный канал или личный диалог и обработчик переключения.`},{name:`messages / onJump / onUnpin`,type:`readonly MessagingMessage[]`,description:`Закреплённые сообщения с переходом к контексту и снятием закрепления.`}]},{name:`ChatMessage / UnreadDivider / MessageReactions / ReadReceipt / TypingIndicator / MessageThread / ThreadPanel`,props:[{name:`message / replies`,type:`MessagingMessage / readonly MessagingMessage[]`,description:`Корневое сообщение, цепочка ответов и канонический TypingIndicator.`},{name:`reactions / onToggle`,type:`readonly MessagingReaction[] / (emoji: string) => void`,description:`Переключаемые реакции сообщения с подсчётом и флагом reactedByMe.`},{name:`state`,type:`MessagingDeliveryState`,description:`Состояние доставки (sending, sent, delivered, read) с нецветовой отметкой.`}]},{name:`OnlineStatus / MemberList / UserProfileCard / StatusSetter`,props:[{name:`presence`,type:`MessagingPresence`,required:!0,description:`Статус присутствия (online, away, dnd, offline) с цветной точкой и словом.`},{name:`members / selectedMemberId / onSelect`,type:`readonly MessagingMember[]`,description:`Список участников канала и карточка профиля.`},{name:`onSave / onClear`,type:`(next) => void / () => void`,description:`Сохранение статуса присутствия, подписи и длительности.`}]},{name:`CallControls / VoiceCallBar / HuddleIndicator / ParticipantTile / VideoCallGrid / ScreenShareView / IncomingCallDialog / StickerPicker / GifPicker`,props:[{name:`muted / cameraOn / screenSharing`,type:`boolean`,defaultValue:`false`,description:`Управляемое состояние устройств звонка и аудиокомнаты.`},{name:`participants / presenter / sourceTitle`,type:`readonly MessagingCallParticipant[] / string`,description:`Сетка участников видеозвонка и управляемый кадр экрана без захвата ОС.`},{name:`stickers / items / onSelect`,type:`readonly MessagingSticker[] | MessagingGifItem[]`,description:`Локальные управляемые каталоги стикеров и GIF без встроенных сетевых запросов.`}]}]}),related:(0,v.jsx)(h,{links:[{href:`/components/message-scroller`,label:`MessageScroller`,description:`Умная автопрокрутка истории сообщений.`},{href:`/components/collaboration`,label:`Collaboration`,description:`Комментарии, реакции и присутствие в совместных документах.`},{href:`/components/spinner`,label:`Spinner и TypingIndicator`,description:`Канонический индикатор набора текста и загрузки с поддержкой reduced motion.`}]}),children:[(0,v.jsx)(u,{id:`messaging-channels`,label:`Каналы и диалоги`,description:`ChannelList, ChatList, ChannelItem, DirectMessageItem, ChannelHeader и PinnedMessages.`,children:(0,v.jsx)(r,{fragment:!0,layout:`block`,code:`<ChatList channels={channels} directChats={dms} activeId={activeId} onSelect={setActiveId} />
<PinnedMessages messages={pinned} onJump={jumpTo} onUnpin={unpin} />`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let list = DsChatList::new("chats", channels, dms).active_id("user-7");
let pins = DsPinnedMessages::new("pins", pinned_messages);`,children:(0,v.jsx)(i,{})})}),(0,v.jsx)(u,{id:`messaging-messages`,label:`Сообщения, реакции и треды`,description:`ChatMessage, UnreadDivider, MessageReactions, ReadReceipt, канонический TypingIndicator, MessageThread и ThreadPanel.`,children:(0,v.jsx)(r,{fragment:!0,layout:`block`,code:`<UnreadDivider count={3} />
<ChatMessage message={msg} onToggleReaction={toggle} />
<TypingIndicator label={formatTypingParticipants(["Алина Орлова"])} />
<ThreadPanel rootMessage={msg} replies={replies} onSendReply={send} />`,gpuiCode:`let msg = DsChatMessage::new("m1", root_message);
let typing = DsTypingIndicator::new("typing").label(format_typing_participants(&["Алина Орлова"]));
let panel = DsThreadPanel::new("thread", root_message, replies);`,children:(0,v.jsx)(a,{})})}),(0,v.jsx)(u,{id:`messaging-presence`,label:`Присутствие, участники и статус`,description:`OnlineStatus, MemberList, UserProfileCard и StatusSetter.`,children:(0,v.jsx)(r,{fragment:!0,layout:`block`,code:`<OnlineStatus presence="online" />
<MemberList members={members} selectedMemberId={id} onSelect={select} />
<UserProfileCard member={selected} onMessage={openDm} onCall={startCall} />
<StatusSetter presence={presence} statusText={text} onSave={saveStatus} />`,gpuiCode:`let status = DsOnlineStatus::new("st", DsMessagingPresence::Online);
let members = DsMemberList::new("members", items).selected_member_id("user-7");
let setter = DsStatusSetter::new("setter", DsMessagingPresence::Dnd).status_text("На встрече");`,children:(0,v.jsx)(c,{})})}),(0,v.jsx)(u,{id:`messaging-calls`,label:`Голосовые звонки и аудиокомнаты`,description:`CallControls, VoiceCallBar и HuddleIndicator.`,children:(0,v.jsx)(r,{fragment:!0,layout:`block`,code:`<VoiceCallBar channelName="team-sync" duration="08:42" muted={muted} onToggleMute={toggleMute} />
<CallControls muted={muted} cameraOn={cameraOn} onToggleMute={toggleMute} onLeave={leave} />
<HuddleIndicator title="design-ops" participants={["Алина", "Илья"]} joined={joined} onJoinToggle={toggle} />`,gpuiCode:`let bar = DsVoiceCallBar::new("bar", "team-sync", "08:42");
let ctrl = DsCallControls::new("ctrl").camera_on(true);
let huddle = DsHuddleIndicator::new("huddle", "design-ops", participants);`,children:(0,v.jsx)(s,{})})}),(0,v.jsx)(u,{id:`messaging-video`,label:`Видеосетка, экран и входящий звонок`,description:`ParticipantTile, VideoCallGrid, управляемый ScreenShareView и IncomingCallDialog.`,children:(0,v.jsx)(r,{fragment:!0,layout:`block`,code:`<VideoCallGrid participants={participants} selectedId={selectedId} onSelectParticipant={setSelectedId} />
<ScreenShareView presenter="Илья Соколов" sourceTitle="Neutral Zed Tokens" resolution="2560×1440" />
<IncomingCallDialog callerName="Алина Орлова" callKind="video" onAccept={accept} onDecline={decline} />`,gpuiCode:`let grid = DsVideoCallGrid::new("grid", participants).selected_id("p-1");
let share = DsScreenShareView::new("share", "Илья Соколов", "Neutral Zed Tokens");
let incoming = DsIncomingCallDialog::new("inc", "Алина Орлова", DsMessagingCallKind::Video);`,children:(0,v.jsx)(_,{})})}),(0,v.jsx)(u,{id:`messaging-pickers`,label:`Стикеры и локальный каталог GIF`,description:`StickerPicker и GifPicker работают строго по управляемым локальным каталогам без встроенных сетевых запросов.`,children:(0,v.jsx)(r,{fragment:!0,layout:`block`,code:`<StickerPicker stickers={stickers} onSelect={insertSticker} />
<GifPicker items={gifs} onSelect={insertGif} />`,gpuiCode:`let stickers = DsStickerPicker::new("stickers", catalog).category("all");
let gifs = DsGifPicker::new("gifs", gif_catalog);`,children:(0,v.jsx)(o,{})})})]})}export{y as default};