import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{ci as t}from"./chunk-PH5ZQ5PR-DB3jpCfn.js";import{ew as n,hh as r}from"./chunk-C3GUITPO-D03fdxoB.js";import{a as i,i as a,n as o,o as s,r as c,s as l,t as u}from"./chunk-2LWONE6V-BJz0UONJ.js";import{Bo as d,Fn as f,Ki as p,et as m,mi as h,ni as g,qa as _,vr as v}from"./index-C9Nott8Z.js";var y=e(),b=`"ok" | "warn" | "err" | "info"`;function x(){return(0,y.jsxs)(g,{kind:`component`,route:`/components/card`,description:`Собирает связанное содержимое в отдельный блок: шапка, тело, подвал. Бери её для сводки или настройки на странице без типа экрана.`,usage:(0,y.jsx)(_,{use:[`Отдельный блок связанного содержимого на странице без типа экрана: сводка, настройка, превью.`],avoid:[{text:`Содержимое слота типа экрана: слот уже задаёт поверхность.`,instead:{href:`/screens`,label:`Как устроен экран`}},{text:`Карточка задачи на доске.`,instead:{href:`/recipes/board-card`,label:`BoardCardRecipe`}},{text:`Показатель с числом.`,instead:{href:`/recipes/metric`,label:`MetricRecipe`}}]}),example:(0,y.jsx)(f,{layout:`stack`,code:`<Card>
  <CardHeader>
    <CardTitle>Сводка по инцидентам</CardTitle>
    <CardDescription>Последние 24 часа</CardDescription>
  </CardHeader>
  <CardContent>Решено 12, активно 3, критичный 1.</CardContent>
  <CardFooter>
    <Button tone="neutral" variant="outline" size="xs">Показать все</Button>
  </CardFooter>
</Card>`,gpuiCode:`use anikin_lab_gpui::prelude::*;
use gpui::div;

let card = DsCard::new()
    .title("Сводка по инцидентам")
    .description("Последние 24 часа")
    .chrome_header(true)
    .action(DsBadge::counter(3))
    .child(div().child("Решено 12, активно 3, критичный 1."))
    .footer(
        DsButton::new("show-all")
            .label("Показать все")
            .variant(DsButtonVariant::Outline)
            .size(DsSize::Xs),
    );`,children:(0,y.jsxs)(u,{children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{children:`Сводка по инцидентам`}),(0,y.jsx)(a,{children:`Последние 24 часа`})]}),(0,y.jsx)(c,{children:`Решено 12, активно 3, критичный 1.`}),(0,y.jsx)(i,{children:(0,y.jsx)(t,{tone:`neutral`,variant:`outline`,size:`xs`,children:`Показать все`})})]})}),imports:(0,y.jsx)(v,{code:`import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, PropertyField } from "@chucky23/design-system/react"
import { SeverityRecipe } from "@chucky23/design-system/recipes/severity"`}),api:(0,y.jsx)(m,{items:[{name:`Card`,props:[{name:`size`,type:`"default" | "sm"`,defaultValue:`"default"`,description:`sm уменьшает отступы и промежутки.`},{name:`signal`,type:b,description:`Сигнальный контур рамки для статуса блока.`}]},{name:`CardHeader`,props:[{name:`variant`,type:`"default" | "chrome"`,defaultValue:`"default"`,description:`chrome — полоса фона оболочки (--chrome) с рамкой снизу, высота от 32 px, название и действия в одну строку.`}]},{name:`CardTitle`,props:[{name:`size`,type:`"default" | "display"`,defaultValue:`"default"`,description:`display — число метрики: 32/40, вес 500, tabular-nums.`},{name:`signal`,type:b,description:`Окрашивает заголовок в тон сигнала. Обычно совпадает с signal у Card.`}]},{name:`CardDescription`,props:[{name:`children`,type:`ReactNode`,description:`Приглушённая строка под заголовком.`}]},{name:`CardAction`,props:[{name:`children`,type:`ReactNode`,description:`Действие или Badge в правом верхнем углу шапки.`}]},{name:`CardContent`,props:[{name:`children`,type:`ReactNode`,description:`Основное содержимое.`}]},{name:`CardFooter`,props:[{name:`children`,type:`ReactNode`,description:`Действия под телом, рамка сверху.`}]}]}),related:(0,y.jsx)(h,{links:[{href:`/recipes/metric`,label:`MetricRecipe`,description:`Готовая карточка метрики вместо ручной.`},{href:`/recipes/meta-cluster`,label:`MetaClusterRecipe`,description:`Ряд статуса и действий в подвале.`},{href:`/patterns/kpi-grid`,label:`KpiGrid`,description:`Сетка карточек метрик.`},{href:`/components/badge`,label:`Badge`,description:`Статус в CardAction.`}]}),children:[(0,y.jsx)(p,{id:`metric`,label:`Метрика`,description:`Когда главное в блоке — одно число. CardTitle size=display набирает его крупно.`,children:(0,y.jsxs)(f,{layout:`grid`,code:`<Card>
  <CardHeader>
    <CardDescription>Активные инциденты</CardDescription>
    <CardTitle size="display">7</CardTitle>
  </CardHeader>
  <CardContent><CardDescription>на 2 больше, чем вчера</CardDescription></CardContent>
</Card>`,children:[(0,y.jsxs)(u,{children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(a,{children:`Активные инциденты`}),(0,y.jsx)(l,{size:`display`,children:`7`})]}),(0,y.jsx)(c,{children:(0,y.jsx)(a,{children:`на 2 больше, чем вчера`})})]}),(0,y.jsxs)(u,{children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(a,{children:`Среднее время решения`}),(0,y.jsx)(l,{size:`display`,children:`14 мин`})]}),(0,y.jsx)(c,{children:(0,y.jsx)(a,{children:`на 3 мин быстрее`})})]})]})}),(0,y.jsx)(p,{id:`signal`,label:`Сигнал`,description:`Когда блок сообщает итог проверки: сервис работает, квота кончается. Рамка Card и заголовок CardTitle берут один тон, а вторичный сигнал красит только заголовок.`,children:(0,y.jsxs)(f,{layout:`grid`,code:`<Card signal="ok">
  <CardHeader>
    <CardTitle signal="ok">Всё работает</CardTitle>
    <CardDescription>Проверено в 14:23</CardDescription>
  </CardHeader>
  <CardContent>42 сервиса, 0 инцидентов</CardContent>
</Card>
<Card signal="warn">…</Card>
<Card signal="err">…</Card>
<Card signal="info">…</Card>
<Card>
  <CardHeader><CardTitle signal="warn">Квота почти исчерпана</CardTitle></CardHeader>
</Card>`,children:[(0,y.jsxs)(u,{signal:`ok`,children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{signal:`ok`,children:`Всё работает`}),(0,y.jsx)(a,{children:`Проверено в 14:23`})]}),(0,y.jsx)(c,{children:`42 сервиса, 0 инцидентов`})]}),(0,y.jsxs)(u,{signal:`warn`,children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{signal:`warn`,children:`Деградация`}),(0,y.jsx)(a,{children:`auth-service, eu-west-1`})]}),(0,y.jsx)(c,{children:`p99 340 мс, на 280 % выше нормы`})]}),(0,y.jsxs)(u,{signal:`err`,children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{signal:`err`,children:`Связь потеряна`}),(0,y.jsx)(a,{children:`api-gateway, us-east-1`})]}),(0,y.jsx)(c,{children:`Открыт инцидент SEV-2`})]}),(0,y.jsxs)(u,{signal:`info`,children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{signal:`info`,children:`Плановые работы`}),(0,y.jsx)(a,{children:`Сегодня в 02:00`})]}),(0,y.jsx)(c,{children:`Простой около 12 минут`})]}),(0,y.jsxs)(u,{children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{signal:`warn`,children:`Квота почти исчерпана`}),(0,y.jsx)(a,{children:`Хранилище assets-prod`})]}),(0,y.jsx)(c,{children:`Занято 8,4 из 10 ГБ`})]})]})}),(0,y.jsx)(p,{id:`compact`,label:`Компактная`,description:`Для плотной сетки из многих карточек: size=sm уменьшает отступы.`,children:(0,y.jsxs)(f,{layout:`grid`,code:`<Card size="sm" signal="ok">
  <CardHeader>
    <CardTitle>Иконки</CardTitle>
    <CardDescription>Боковая навигация</CardDescription>
  </CardHeader>
  <CardContent><CardDescription>Штрих 1,5, круглые окончания.</CardDescription></CardContent>
</Card>`,children:[(0,y.jsxs)(u,{size:`sm`,signal:`ok`,children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{children:`Иконки`}),(0,y.jsx)(a,{children:`Боковая навигация`})]}),(0,y.jsx)(c,{children:(0,y.jsx)(a,{children:`Штрих 1,5, круглые окончания.`})})]}),(0,y.jsxs)(u,{size:`sm`,signal:`info`,children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{children:`Семантические значки`}),(0,y.jsx)(a,{children:`Область содержимого`})]}),(0,y.jsx)(c,{children:(0,y.jsx)(a,{children:`Таблицы, формы и панели инструментов.`})})]})]})}),(0,y.jsx)(p,{id:`status`,label:`Статус в шапке`,description:`Когда итог проверки нужно видеть рядом с названием: Badge в CardAction.`,children:(0,y.jsxs)(f,{layout:`grid`,code:`<Card>
  <CardHeader>
    <CardTitle>api-gateway</CardTitle>
    <CardAction><Badge variant="ok">Исправен</Badge></CardAction>
    <CardDescription>us-east-1, рабочая среда</CardDescription>
  </CardHeader>
  <CardContent><CardDescription>p99 45 мс, ошибок 0,02 %</CardDescription></CardContent>
</Card>`,children:[(0,y.jsxs)(u,{children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{children:`api-gateway`}),(0,y.jsx)(o,{children:(0,y.jsx)(n,{variant:`ok`,children:`Исправен`})}),(0,y.jsx)(a,{children:`us-east-1, рабочая среда`})]}),(0,y.jsx)(c,{children:(0,y.jsx)(a,{children:`p99 45 мс, ошибок 0,02 %`})})]}),(0,y.jsxs)(u,{children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{children:`auth-service`}),(0,y.jsx)(o,{children:(0,y.jsx)(n,{variant:`warn`,children:`Деградация`})}),(0,y.jsx)(a,{children:`eu-west-1, рабочая среда`})]}),(0,y.jsx)(c,{children:(0,y.jsx)(a,{children:`p99 340 мс, ошибок 2,4 %`})})]})]})}),(0,y.jsx)(p,{id:`chrome`,label:`Шапка-полоса`,description:`Когда у карточки есть действие в шапке: полоса фона оболочки отделяет шапку от тела, как заголовок окна.`,children:(0,y.jsx)(f,{layout:`stack`,code:`<Card>
  <CardHeader variant="chrome">
    <CardTitle>Решение</CardTitle>
    <CardAction><Button tone="neutral" variant="ghost" size="xs">Изменить</Button></CardAction>
  </CardHeader>
  <CardContent>Перенести релиз на четверг.</CardContent>
</Card>`,children:(0,y.jsxs)(u,{children:[(0,y.jsxs)(s,{variant:`chrome`,children:[(0,y.jsx)(l,{children:`Решение`}),(0,y.jsx)(o,{children:(0,y.jsx)(t,{tone:`neutral`,variant:`ghost`,size:`xs`,children:`Изменить`})})]}),(0,y.jsx)(c,{children:`Перенести релиз на четверг.`})]})})}),(0,y.jsx)(p,{id:`full`,label:`Полная карточка`,description:`Образец со всеми частями: шапка с меткой, свойства в теле, действия в подвале.`,children:(0,y.jsx)(f,{layout:`stack`,code:`<Card>
  <CardHeader>
    <CardTitle>INC-4012</CardTitle>
    <CardAction><SeverityRecipe level={2} /></CardAction>
    <CardDescription>Таймаут шлюза API в us-east-1</CardDescription>
  </CardHeader>
  <CardContent>
    <PropertyField label="Длительность">14 мин 32 с</PropertyField>
    <PropertyField label="Затронуто">3 сервиса</PropertyField>
    <PropertyField label="Командир">Алиса</PropertyField>
  </CardContent>
  <CardFooter>
    <Button tone="neutral" variant="ghost" size="xs">Эскалировать</Button>
    <Button size="xs">Закрыть</Button>
  </CardFooter>
</Card>`,children:(0,y.jsxs)(u,{children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{children:`INC-4012`}),(0,y.jsx)(o,{children:(0,y.jsx)(d,{level:2})}),(0,y.jsx)(a,{children:`Таймаут шлюза API в us-east-1`})]}),(0,y.jsxs)(c,{children:[(0,y.jsx)(r,{label:`Длительность`,children:`14 мин 32 с`}),(0,y.jsx)(r,{label:`Затронуто`,children:`3 сервиса`}),(0,y.jsx)(r,{label:`Командир`,children:`Алиса`})]}),(0,y.jsxs)(i,{children:[(0,y.jsx)(t,{tone:`neutral`,variant:`ghost`,size:`xs`,children:`Эскалировать`}),(0,y.jsx)(t,{size:`xs`,children:`Закрыть`})]})]})})})]})}export{x as default};