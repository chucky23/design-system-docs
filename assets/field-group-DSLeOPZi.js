import{t as e}from"./jsx-runtime-dBoqvwbd.js";import{Dr as t,Fn as n,Mr as r,Wa as i,Wi as a,_r as o,ai as s,cr as c,ei as l,et as u,fi as d,ir as f,kr as p,sr as m,vr as h}from"./index-CxmXYwmG.js";var g=e(),_=`import { useRef, useState, type FormEvent } from "react"
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, FieldGroup, Input } from "@chucky23/design-system/react"
import { DatePicker } from "@chucky23/design-system/extended/date-picker"
import { FeedbackRecipe, FieldRecipe } from "@chucky23/design-system/recipes"
import { useFocusFirstInvalid } from "@chucky23/design-system/hooks"

type SprintErrors = { name?: string; ends?: string }

export function SprintCreateDialog({ onCreate }: { onCreate: (name: string, ends: Date) => Promise<void> }) {
  const formRef = useRef<HTMLFormElement>(null)
  const focusFirstInvalid = useFocusFirstInvalid(formRef)
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState("")
  const [ends, setEnds] = useState<Date>()
  const [errors, setErrors] = useState<SprintErrors>({})
  const [pending, setPending] = useState(false)
  const [failure, setFailure] = useState<string>()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const next: SprintErrors = {}
    if (!name.trim()) next.name = "Укажи название спринта"
    if (!ends) next.ends = "Выбери дату окончания"
    setErrors(next)
    setFailure(undefined)
    if (!ends || next.name) return focusFirstInvalid()
    setPending(true)
    try {
      await onCreate(name.trim(), ends)
      setIsOpen(false)
    } catch (error) {
      // Ввод остаётся, причина видна в форме, повтор — та же кнопка.
      setFailure(error instanceof Error ? error.message : "Сервер не ответил. Отправь форму ещё раз.")
    } finally {
      setPending(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(next) => { if (!pending) setIsOpen(next) }}>
      <DialogTrigger render={<Button />}>Новый спринт</DialogTrigger>
      <DialogContent>
        <form ref={formRef} noValidate onSubmit={submit}>
          <DialogHeader>
            <DialogTitle>Новый спринт</DialogTitle>
            <DialogDescription>Заполни сведения о спринте.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <FieldRecipe label="Название" htmlFor="sprint-name" error={errors.name}>
              <Input id="sprint-name" name="name" required value={name}
                onChange={(event) => { setName(event.target.value); setErrors((current) => ({ ...current, name: undefined })) }} />
            </FieldRecipe>
            <FieldRecipe label="Окончание" htmlFor="sprint-ends" error={errors.ends}>
              <DatePicker id="sprint-ends" name="ends" required value={ends}
                onChange={(date) => { setEnds(date); setErrors((current) => ({ ...current, ends: undefined })) }} />
            </FieldRecipe>
            {failure && <FeedbackRecipe size="compact" tone="err" title="Спринт не создан" description={failure} />}
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" type="button" disabled={pending} />}>Отменить</DialogClose>
            <Button type="submit" loading={pending}>Создать</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}`;function v(){return(0,g.jsxs)(l,{kind:`component`,route:`/components/field-group`,description:`Колонка полей формы и сводка ошибок. Вместе с FieldRecipe и useFocusFirstInvalid задают одно поведение формы: проверка при отправке, ошибка под полем, фокус на первой ошибке.`,usage:(0,g.jsx)(i,{use:[`Форма в диалоге или листе.`,`Форма на странице вне SettingsWorkspace.`,`Сводка ошибок длинной формы, где первая ошибка может уйти за экран.`],avoid:[{text:`Длинная форма настроек: ритм полей задаёт тип экрана.`,instead:{href:`/screens/settings`,label:`SettingsWorkspace`}},{text:`Ошибка проверки тостом: тост исчезает и не ведёт к полю.`}]}),example:(0,g.jsx)(n,{layout:`stack`,code:_,children:(0,g.jsx)(f,{})}),imports:(0,g.jsx)(o,{code:`import { useState } from "react"
import {
  EditableText,
  FieldGroup,
  FormErrorSummary,
  InlineEdit,
  MaskedInput,
  OTPInput,
  PHONE_COUNTRIES,
  PhoneInput,
  PinInput,
  applyInputMask,
  extractUnmaskedValue,
  sanitizePinValue,
} from "@chucky23/design-system/react"
import { FieldRecipe } from "@chucky23/design-system/recipes"
import { useFocusFirstInvalid } from "@chucky23/design-system/hooks"`}),api:(0,g.jsx)(u,{items:[{name:`FieldGroup`,props:[{name:`children`,type:`ReactNode`,description:`Поля FieldRecipe, сводка ошибок, сообщение о сбое записи.`},{name:`label`,type:`string`,description:`Видимая подпись, по которой группу находят при чтении формы.`},{name:`aria-label`,type:`string`,description:`Имя группы: с ним или с aria-labelledby колонка получает роль group.`}]},{name:`FormErrorSummary`,props:[{name:`errors`,type:`ReadonlyArray<{ fieldId: string; message: ReactNode }>`,required:!0,description:`Ошибки в порядке полей. Пустой список сводку не рисует.`},{name:`title`,type:`ReactNode`,defaultValue:`"Исправь ошибки в форме"`,description:`Заголовок сводки.`}]},{name:`useFocusFirstInvalid`,props:[{name:`rootRef`,type:`RefObject<ParentNode | null>`,required:!0,description:`Форма или её часть. Возвращает функцию: вызови её в submit после записи ошибок, фокус перейдёт после отрисовки.`}]},{name:`MaskedInput / PhoneInput`,props:[{name:`mask`,type:`string`,required:!0,description:`Шаблон маски (# цифра, A буква, * буква/цифра) для applyInputMask и extractUnmaskedValue.`},{name:`country / countries`,type:`string / PhoneCountryPreset[]`,defaultValue:`PHONE_COUNTRIES`,description:`Код страны и набор пресетов для PhoneInput.`},{name:`onValueChange`,type:`(formatted: string, raw: string) => void`,description:`Отформатированное и очищенное значения.`}]},{name:`PinInput / OTPInput`,props:[{name:`length`,type:`number`,defaultValue:`4`,description:`Число ячеек кода; очистка ввода через sanitizePinValue.`},{name:`mode / masked`,type:`"numeric" | "alphanumeric" / boolean`,defaultValue:`"numeric" / false`,description:`Набор символов и маскирование точкой.`},{name:`attempt`,type:`number`,defaultValue:`0`,description:`Смена номера попытки очищает ячейки и сбрасывает защёлку onComplete.`},{name:`onComplete`,type:`(code: string) => void`,description:`Вызывается один раз при полном заполнении всех ячеек.`}]},{name:`InlineEdit / EditableText`,props:[{name:`value / defaultValue`,type:`string`,defaultValue:`""`,description:`Текущее сохранённое значение.`},{name:`onCommit`,type:`(nextValue: string) => void`,description:`Вызывается один раз по Enter или потере фокуса (при commitOnBlur).`},{name:`commitOnBlur`,type:`boolean`,defaultValue:`true`,description:`Сохранять ли черновик при переводе фокуса.`}]}]}),related:(0,g.jsx)(d,{links:[{href:`/recipes/field`,label:`FieldRecipe`,description:`Подпись, подсказка, контрол и ошибка одного поля.`},{href:`/components/dialog`,label:`Dialog`,description:`Окно короткой формы.`},{href:`/components/date-picker`,label:`DatePicker`,description:`Поле даты с теми же состояниями, что у Input.`}]}),children:[(0,g.jsx)(a,{id:`behavior`,label:`Как форма ведёт себя при ошибке`,description:`Одно поведение для всех полей: Input, Textarea, Select, DatePicker, Checkbox, RadioGroup и Switch.`,children:(0,g.jsxs)(t,{children:[(0,g.jsx)(p,{children:`Обязательность не помечается ни звёздочкой, ни словом «необязательно». Контрол получает required для программ экранного доступа, а пустое обязательное поле после отправки получает ошибку.`}),(0,g.jsx)(p,{children:`Проверка идёт при отправке и не блокирует кнопку: «Создать» доступна всегда, неполная форма отвечает ошибками, а не молчанием.`}),(0,g.jsx)(p,{children:`Ошибка стоит под полем текстом FieldRecipe error и красит рамку контрола. Тост для ошибки проверки не используется.`}),(0,g.jsx)(p,{children:`После отправки фокус переходит на первое неверное поле, в длинной форме — на сводку ошибок.`}),(0,g.jsx)(p,{children:`Пока идёт запись, главная кнопка показывает загрузку, ввод не теряется. Сбой записи — сообщение в форме, повтор — та же кнопка.`})]})}),(0,g.jsx)(a,{id:`errors`,label:`Ошибка у каждого вида поля`,description:`Рамка цвета ошибки у контрола и текст под полем. У отметок рамку получает неотмеченный контрол.`,children:(0,g.jsx)(n,{fragment:!0,layout:`stack`,code:`import { Checkbox, Input } from "@chucky23/design-system/react"

<FieldRecipe label="Название" htmlFor="name" error="Укажи название"><Input id="name" /></FieldRecipe>
<FieldRecipe label="Условия" htmlFor="terms" error="Подтверди условия"><Checkbox id="terms" /></FieldRecipe>`,children:(0,g.jsx)(m,{})})}),(0,g.jsx)(a,{id:`summary`,label:`Сводка ошибок длинной формы`,description:`Когда первая ошибка может оказаться за экраном: сводка над полями получает фокус, ссылки ведут к полям.`,children:(0,g.jsx)(n,{fragment:!0,layout:`stack`,code:`import { Input } from "@chucky23/design-system/react"

<FieldGroup>
  <FormErrorSummary errors={[{ fieldId: "key", message: "Укажи ключ проекта" }]} />
  <FieldRecipe label="Ключ" htmlFor="key" error={errors.key}><Input id="key" name="key" required /></FieldRecipe>
</FieldGroup>`,children:(0,g.jsx)(c,{})})}),(0,g.jsx)(a,{id:`masked-input`,label:`Маска и номер телефона`,description:`MaskedInput и PhoneInput автоматически вставляют литералы, корректно обрабатывают вставку из буфера и Backspace через разделители.`,children:(0,g.jsx)(n,{layout:`block`,code:`function MaskedDemo() {
  const [date, setDate] = useState(() => applyInputMask("12052026", "##/##/####"))
  const [country, setCountry] = useState(PHONE_COUNTRIES[0].code)
  const raw = extractUnmaskedValue(date, "##/##/####")

  return (
    <>
      <MaskedInput mask="##/##/####" value={date} onValueChange={(formatted) => setDate(formatted)} ariaLabel={raw || "Дата"} />
      <PhoneInput country={country} onCountryChange={setCountry} />
    </>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let masked = DsMaskedInput::new("date", "##/##/####", "12/05/2026");
let phone = DsPhoneInput::new("phone", "US", "(415) 555-0199");`,children:(0,g.jsx)(r,{})})}),(0,g.jsx)(a,{id:`pin-input`,label:`Поле PIN и одноразового кода`,description:`PinInput и OTPInput связывают один доступный ввод с визуальными ячейками, поддерживают вставку всего кода, Backspace, маскирование и сброс при смене попытки.`,children:(0,g.jsx)(n,{layout:`block`,code:`function PinDemo() {
  const [code, setCode] = useState(() => sanitizePinValue("", 4, "numeric"))

  return (
    <>
      <PinInput length={4} value={code} onValueChange={setCode} onComplete={setCode} />
      <OTPInput length={4} masked />
    </>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let pin = DsPinInput::new("otp", 4)
    .attempt(0)
    .on_complete(|code, _, _| {
        let _ = code;
    });`,children:(0,g.jsx)(s,{})})}),(0,g.jsx)(a,{id:`inline-edit`,label:`Редактирование на месте`,description:`InlineEdit и EditableText переключаются между чтением и редактированием: Escape отменяет ввод без сохранения, Enter и перевод фокуса сохраняют изменение ровно один раз.`,children:(0,g.jsx)(n,{layout:`block`,code:`function InlineEditDemo() {
  const [title, setTitle] = useState("Заголовок")

  return (
    <>
      <InlineEdit value={title} onCommit={setTitle} />
      <EditableText defaultValue="Примечание" />
    </>
  )
}`,gpuiCode:`use anikin_lab_gpui::prelude::*;

let title = DsInlineEdit::new("title", "Заголовок")
    .on_commit(|next, _, _| {
        let _ = next;
    });`,children:(0,g.jsx)(h,{})})})]})}export{v as default};