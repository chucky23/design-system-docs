import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{$i as t,Fn as n,Wa as r,Wi as i,Zr as a,_r as o,ea as s,ei as c,et as l,fi as u,xa as d}from"./index-zicqrgCX.js";var f=e();function p(){return(0,f.jsxs)(c,{kind:`component`,route:`/components/sidebar`,description:`Боковая панель из частей: провайдер хранит состояние, группы и меню собирают пункты. Бери её для своей панели, а навигацию приложения строит WorkspaceShell.`,usage:(0,f.jsx)(r,{use:[`Своя боковая панель, которую нельзя собрать из оболочки приложения.`],avoid:[{text:`Навигация приложения: её строит WorkspaceShell по группам.`,instead:{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`}},{text:`Свойства выбранной записи.`,instead:{href:`/components/detail-panel`,label:`DetailPanel`}}]}),example:(0,f.jsx)(n,{code:`<SidebarProvider>
  <Sidebar collapsible="none">
    <SidebarHeader>Sprint</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Работа</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton label="Обзор" icon={DashboardIcon} isActive />
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton label="Задачи" icon={ListIcon} />
              <SidebarMenuBadge>12</SidebarMenuBadge>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton label="Проекты" icon={FolderIcon} />
              <SidebarMenuSub>
                <SidebarMenuSubItem><SidebarMenuSubButton>Платформа</SidebarMenuSubButton></SidebarMenuSubItem>
                <SidebarMenuSubItem><SidebarMenuSubButton>Мобильное приложение</SidebarMenuSubButton></SidebarMenuSubItem>
              </SidebarMenuSub>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem><SidebarMenuButton label="Настройки" icon={SettingsIcon} /></SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  </Sidebar>
</SidebarProvider>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let sidebar = DsSidebar::new("app-sidebar")
    .left()
    .header(DsHeading::h5("Sprint"))
    .group(
        DsSidebarGroup::new("work")
            .label("Работа")
            .item(DsSidebarItem::new("overview", "Обзор").icon(IconName::LayoutDashboard).active(true))
            .item(DsSidebarItem::new("tasks", "Задачи").icon(IconName::Inbox).badge("12")),
    )
    .footer(DsSidebarItem::new("settings", "Настройки").icon(IconName::Settings));`,children:(0,f.jsx)(t,{})}),imports:(0,f.jsx)(o,{code:`import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarGroupAction,
  SidebarInput,
  SidebarMenuAction,
  SidebarMenuSkeleton,
  SidebarSeparator,
} from "@chucky23/design-system/extended/sidebar"
import {
  Anchor,
  AnchorRegistryProvider,
  NavigationMenu,
  TableOfContents,
  useAnchorRegistry,
} from "@chucky23/design-system/react"
import { AddIcon, DashboardIcon, FolderIcon, ListIcon, MoreIcon, SettingsIcon } from "@chucky23/design-system/icons"`}),api:(0,f.jsx)(l,{items:[{name:`SidebarProvider`,props:[{name:`defaultOpen`,type:`boolean`,defaultValue:`true`,description:`Начальное состояние раскрытия.`},{name:`open`,type:`boolean`,description:`Раскрытие в управляемом режиме. Работает вместе с onOpenChange.`},{name:`onOpenChange`,type:`(open: boolean) => void`,description:`Вызывается при смене раскрытия.`},{name:`sidebarWidth`,type:`string`,defaultValue:`"16rem"`,description:`Ширина раскрытой панели.`}]},{name:`Sidebar`,props:[{name:`side`,type:`"left" | "right"`,defaultValue:`"left"`,description:`Сторона окна.`},{name:`variant`,type:`"sidebar" | "floating" | "inset"`,defaultValue:`"sidebar"`,description:`Обычная, плавающая или встроенная панель.`},{name:`collapsible`,type:`"offcanvas" | "icon" | "none"`,defaultValue:`"offcanvas"`,description:`Сворачивание за край окна, до полосы значков или без сворачивания. none кладёт панель в поток, как в образце.`}]},{name:`SidebarMenuButton`,props:[{name:`label`,type:`string`,description:`Подпись пункта. С ней кнопка сама рисует пункт в размерах навигации.`},{name:`icon`,type:`ComponentType<{ className?: string }>`,description:`Значок пункта. Бери семантические значки пакета.`},{name:`isActive`,type:`boolean`,defaultValue:`false`,description:`Выбранный пункт.`},{name:`tooltip`,type:`string`,description:`Подсказка в свёрнутой полосе значков.`}]},{name:`SidebarMenuAction`,props:[{name:`showOnHover`,type:`boolean`,defaultValue:`false`,description:`Кнопка справа от пункта видна при наведении.`}]},{name:`useSidebar`,props:[{name:`open`,type:`boolean`,description:`Панель раскрыта.`},{name:`state`,type:`"expanded" | "collapsed"`,description:`Состояние для стилей.`},{name:`toggleSidebar`,type:`() => void`,description:`Раскрывает или сворачивает панель, на узком окне открывает лист.`},{name:`isMobile`,type:`boolean`,description:`Окно уже порога мобильного режима.`}]},{name:`NavigationMenu`,props:[{name:`items`,type:`readonly NavigationMenuItem[]`,required:!0,description:`Верхние разделы со структурированными ссылками и описаниями.`},{name:`onSelect`,type:`(link: { itemId: string; linkId: string; href?: string }) => void`,description:`Вызывается при выборе ссылки из раскрытой панели.`}]},{name:`Anchor`,props:[{name:`id`,type:`string`,required:!0,description:`Идентификатор секции документа.`},{name:`label`,type:`string`,required:!0,description:`Заголовок секции; обновление автоматически перерисовывает TableOfContents через AnchorRegistryProvider и useAnchorRegistry.`},{name:`level`,type:`number`,defaultValue:`1`,description:`Уровень вложенности в оглавлении.`}]},{name:`TableOfContents`,props:[{name:`items`,type:`TableOfContentsItem[]`,description:`Явный список разделов, если не используется AnchorRegistryProvider.`},{name:`containerRef`,type:`RefObject<HTMLElement | null>`,description:`Прокручиваемый контейнер документа для отслеживания активного раздела.`},{name:`activeId`,type:`string`,description:`Активный раздел в управляемом режиме.`},{name:`onActiveChange`,type:`(id: string) => void`,description:`Событие смены активного раздела.`}]}]}),related:(0,f.jsx)(u,{links:[{href:`/screens/shell`,label:`WorkspaceShell и WorkspacePage`,description:`Навигация приложения с иконками, счётчиками и меню действий.`},{href:`/examples/sprint/registry`,label:`Реестр задач`,description:`Экран Sprint с боковой навигацией.`},{href:`/components/tooltip`,label:`Tooltip`,description:`Подсказки пунктов свёрнутой панели.`}]}),children:[(0,f.jsx)(i,{id:`parts`,label:`Остальные части`,description:`Когда панели нужны поиск, действие у группы или у пункта, заглушка загрузки и разделитель. SidebarInset, SidebarRail и SidebarTrigger закрывают остальные случаи.`,children:(0,f.jsx)(n,{code:`<SidebarHeader><SidebarInput placeholder="Найти задачу" aria-label="Найти задачу" /></SidebarHeader>
<SidebarSeparator />
<SidebarGroup>
  <SidebarGroupLabel>Избранное</SidebarGroupLabel>
  <SidebarGroupAction aria-label="Добавить в избранное"><AddIcon /></SidebarGroupAction>
  <SidebarGroupContent>
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton label="Входящие" icon={ListIcon} />
        <SidebarMenuAction showOnHover aria-label="Другие действия"><MoreIcon /></SidebarMenuAction>
      </SidebarMenuItem>
      <SidebarMenuItem aria-hidden="true"><SidebarMenuSkeleton showIcon /></SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroupContent>
</SidebarGroup>`,children:(0,f.jsx)(s,{})})}),(0,f.jsx)(i,{id:`navigation-menu`,label:`Верхнее меню разделов`,description:`NavigationMenu открывает структурированные панели ссылок с описаниями, переключается стрелками и возвращает фокус на триггер по Escape.`,children:(0,f.jsx)(n,{fragment:!0,layout:`block`,code:`<NavigationMenu
  items={[
    {
      id: "product",
      label: "Продукт",
      links: [
        { id: "registry", label: "Реестр", description: "Единый список задач и фильтры." },
        { id: "board", label: "Доска", description: "Колонки по этапам работы." },
      ],
    },
  ]}
  onSelect={({ linkId }) => setSelected(linkId)}
/>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let menu = DsNavigationMenu::new("top-nav")
    .item(
        DsNavigationMenuItem::new("product", "Продукт")
            .link(DsNavigationMenuLink::new("registry", "Реестр").description("Единый список задач.")),
    );`,children:(0,f.jsx)(a,{})})}),(0,f.jsx)(i,{id:`table-of-contents`,label:`Якоря и оглавление документа`,description:`Anchor регистрирует секции внутри AnchorRegistryProvider и обновляет подписи в TableOfContents при редактировании заголовков, сохраняя точный выбор даже для короткого последнего раздела.`,children:(0,f.jsx)(n,{fragment:!0,layout:`block`,code:`<AnchorRegistryProvider>
  <TableOfContents containerRef={scrollRef} />
  <div ref={scrollRef}>
    <Anchor id="intro" label="Введение">...</Anchor>
    <Anchor id="architecture" label="Архитектура">...</Anchor>
    <Anchor id="summary" label="Итог">...</Anchor>
  </div>
</AnchorRegistryProvider>`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let mut registry = DsAnchorRegistry::new();
registry.register(DsAnchorEntry::new("intro", "Введение").level(1));
registry.register(DsAnchorEntry::new("summary", "Итог").level(1));
let toc = DsTableOfContents::new("doc-toc")
    .entries(registry.entries().to_vec())
    .active_id("summary");`,children:(0,f.jsx)(d,{})})})]})}export{p as default};