import { mountSuspended } from '@nuxt/test-utils/runtime'
import { Input } from '@/components/UI/input/'

describe('Input', () => {

  // -------------------
  // CSS классы
  // -------------------
  describe('классы', () => {
    it('всегда имеет базовый класс ui-input', async () => {
      const wrapper = await mountSuspended(Input)
      expect(wrapper.classes()).toContain('ui-input')
    })

    it('применяет дефолтный размер M', async () => {
      const wrapper = await mountSuspended(Input)
      expect(wrapper.classes()).toContain('ui-input_size_M')
    })

    it('применяет переданный размер', async () => {
      for (const size of ['S', 'M', 'L'] as const) {
        const wrapper = await mountSuspended(Input, { props: { size } })
        expect(wrapper.classes()).toContain(`ui-input_size_${size}`)
      }
    })

    it('добавляет класс _error если передан error', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { error: 'Обязательное поле' }
      })
      expect(wrapper.classes()).toContain('ui-input_error')
    })

    it('добавляет класс _disabled если disabled', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { disabled: true }
      })
      expect(wrapper.classes()).toContain('ui-input_disabled')
    })

    it('не добавляет _error без ошибки', async () => {
      const wrapper = await mountSuspended(Input)
      expect(wrapper.classes()).not.toContain('ui-input_error')
    })
  })

  // -------------------
  // label
  // -------------------
  describe('label', () => {
    it('рендерит label если передан', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { label: 'Email' }
      })
      expect(wrapper.find('.ui-input__label').text()).toBe('Email')
    })

    it('не рендерит label если не передан', async () => {
      const wrapper = await mountSuspended(Input)
      expect(wrapper.find('.ui-input__label').exists()).toBe(false)
    })
  })

  // -------------------
  // modelValue
  // -------------------
  describe('modelValue', () => {
    it('отображает переданное значение в input', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { modelValue: 'test@mail.com' }
      })
      const input = wrapper.find('input')
      expect(input.element.value).toBe('test@mail.com')
    })

    it('эмитит update:modelValue при вводе', async () => {
      const wrapper = await mountSuspended(Input)
      const input = wrapper.find('input')

      await input.setValue('новый текст')

      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')![0]).toEqual(['новый текст'])
    })

    it('эмитит строку даже если modelValue number', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { modelValue: 42 }
      })
      const input = wrapper.find('input')
      await input.setValue('43')

      const emitted = wrapper.emitted('update:modelValue')![0][0]
      expect(typeof emitted).toBe('string')
    })
  })

  // -------------------
  // placeholder
  // -------------------
  describe('placeholder', () => {
    it('передаёт placeholder в input', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { placeholder: 'Введите email' }
      })
      expect(wrapper.find('input').attributes('placeholder')).toBe('Введите email')
    })
  })

  // -------------------
  // disabled
  // -------------------
  describe('disabled', () => {
    it('передаёт disabled атрибут на input', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { disabled: true }
      })
      expect(wrapper.find('input').attributes('disabled')).toBeDefined()
    })

    it('не выставляет disabled по умолчанию', async () => {
      const wrapper = await mountSuspended(Input)
      expect(wrapper.find('input').attributes('disabled')).toBeUndefined()
    })
  })

  // -------------------
  // error / hint
  // -------------------
  describe('error и hint', () => {
    it('показывает error если передан', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { error: 'Поле обязательно' }
      })
      expect(wrapper.find('.ui-input__error').text()).toBe('Поле обязательно')
    })

    it('показывает hint если нет error', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { hint: 'Минимум 8 символов' }
      })
      expect(wrapper.find('.ui-input__hint').text()).toBe('Минимум 8 символов')
    })

    it('error приоритетнее hint — hint не рендерится если есть error', async () => {
      const wrapper = await mountSuspended(Input, {
        props: { error: 'Ошибка', hint: 'Подсказка' }
      })
      expect(wrapper.find('.ui-input__error').exists()).toBe(true)
      expect(wrapper.find('.ui-input__hint').exists()).toBe(false)
    })

    it('не рендерит error и hint если оба не переданы', async () => {
      const wrapper = await mountSuspended(Input)
      expect(wrapper.find('.ui-input__error').exists()).toBe(false)
      expect(wrapper.find('.ui-input__hint').exists()).toBe(false)
    })
  })

  // -------------------
  // slots
  // -------------------
  describe('slots', () => {
    it('рендерит leftIcon slot', async () => {
      const wrapper = await mountSuspended(Input, {
        slots: { leftIcon: '<svg data-testid="left-icon" />' }
      })
      expect(wrapper.find('[data-testid="left-icon"]').exists()).toBe(true)
    })

    it('рендерит rightIcon slot', async () => {
      const wrapper = await mountSuspended(Input, {
        slots: { rightIcon: '<svg data-testid="right-icon" />' }
      })
      expect(wrapper.find('[data-testid="right-icon"]').exists()).toBe(true)
    })
  })
})
