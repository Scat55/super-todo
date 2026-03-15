import { mountSuspended } from '@nuxt/test-utils/runtime'
import { Checkbox } from '@/components/UI/checkbox/'

describe('Checkbox', () => {

  // -------------------
  // CSS классы
  // -------------------
  describe('классы', () => {
    it('всегда имеет базовый класс ui-checkbox', async () => {
      const wrapper = await mountSuspended(Checkbox)
      expect(wrapper.classes()).toContain('ui-checkbox')
    })

    it('добавляет _disabled если disabled', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { disabled: true }
      })
      expect(wrapper.classes()).toContain('ui-checkbox_disabled')
    })

    it('добавляет _error если error', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { error: true }
      })
      expect(wrapper.classes()).toContain('ui-checkbox_error')
    })

    it('не добавляет модификаторы по умолчанию', async () => {
      const wrapper = await mountSuspended(Checkbox)
      expect(wrapper.classes()).not.toContain('ui-checkbox_disabled')
      expect(wrapper.classes()).not.toContain('ui-checkbox_error')
    })
  })

  // -------------------
  // modelValue
  // -------------------
  describe('modelValue', () => {
    it('чекбокс отмечен если modelValue = true', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { modelValue: true }
      })
      expect(wrapper.find('input').element.checked).toBe(true)
    })

    it('чекбокс не отмечен если modelValue = false', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { modelValue: false }
      })
      expect(wrapper.find('input').element.checked).toBe(false)
    })

    it('чекбокс не отмечен если modelValue не передан', async () => {
      const wrapper = await mountSuspended(Checkbox)
      expect(wrapper.find('input').element.checked).toBe(false)
    })

    it('эмитит true при чекании', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { modelValue: false }
      })

      const input = wrapper.find('input')
      input.element.checked = true  // ← сначала меняем состояние
      await input.trigger('change') // ← потом триггерим событие

      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')![0]).toEqual([true])
    })

        it('эмитит false при снятии чека', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { modelValue: true }
      })

      const input = wrapper.find('input')
      input.element.checked = false // ← сначала меняем состояние
      await input.trigger('change') // ← потом триггерим событие

      expect(wrapper.emitted('update:modelValue')![0]).toEqual([false])
    })
  })

  // -------------------
  // галочка SVG
  // -------------------
  describe('иконка галочки', () => {
    it('показывает SVG если modelValue = true', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { modelValue: true }
      })
      expect(wrapper.find('.ui-checkbox__icon').exists()).toBe(true)
    })

    it('скрывает SVG если modelValue = false', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { modelValue: false }
      })
      expect(wrapper.find('.ui-checkbox__icon').exists()).toBe(false)
    })

    it('скрывает SVG если modelValue не передан', async () => {
      const wrapper = await mountSuspended(Checkbox)
      expect(wrapper.find('.ui-checkbox__icon').exists()).toBe(false)
    })
  })

  // -------------------
  // label
  // -------------------
  describe('label', () => {
    it('рендерит label если передан', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { label: 'Согласен с условиями' }
      })
      expect(wrapper.find('.ui-checkbox__label').text()).toBe('Согласен с условиями')
    })

    it('не рендерит label если не передан', async () => {
      const wrapper = await mountSuspended(Checkbox)
      expect(wrapper.find('.ui-checkbox__label').exists()).toBe(false)
    })
  })

  // -------------------
  // disabled
  // -------------------
  describe('disabled', () => {
    it('передаёт disabled на input', async () => {
      const wrapper = await mountSuspended(Checkbox, {
        props: { disabled: true }
      })
      expect(wrapper.find('input').attributes('disabled')).toBeDefined()
    })

    it('не выставляет disabled по умолчанию', async () => {
      const wrapper = await mountSuspended(Checkbox)
      expect(wrapper.find('input').attributes('disabled')).toBeUndefined()
    })
  })

  // -------------------
  // input type
  // -------------------
  describe('input', () => {
    it('имеет type="checkbox"', async () => {
      const wrapper = await mountSuspended(Checkbox)
      expect(wrapper.find('input').attributes('type')).toBe('checkbox')
    })
  })
})
