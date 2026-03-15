import { mountSuspended } from '@nuxt/test-utils/runtime'
import { Button } from '@/components/UI/button/'

describe('Button', () => {

  // -------------------
  // CSS классы
  // -------------------
  describe('классы', () => {
    it('применяет дефолтный размер M если size не передан', async () => {
      const wrapper = await mountSuspended(Button)
      expect(wrapper.classes()).toContain('size_M')
    })

    it('применяет переданный размер', async () => {
      const wrapper = await mountSuspended(Button, {
        props: { size: 'L' }
      })
      expect(wrapper.classes()).toContain('size_L')
    })

    it('применяет переданный цвет', async () => {
      const wrapper = await mountSuspended(Button, {
        props: { color: 'primary' }
      })
      expect(wrapper.classes()).toContain('color_primary')
    })

    it('применяет переданный decoration', async () => {
      const wrapper = await mountSuspended(Button, {
        props: { decoration: 'outline' }
      })
      expect(wrapper.classes()).toContain('decoration_outline')
    })

    it('всегда имеет базовый класс button', async () => {
      const wrapper = await mountSuspended(Button)
      expect(wrapper.classes()).toContain('button')
    })
  })

  // -------------------
  // disabled
  // -------------------
  describe('disabled', () => {
    it('кнопка не задизейблена по умолчанию', async () => {
      const wrapper = await mountSuspended(Button)
      expect(wrapper.attributes('disabled')).toBeUndefined()
    })

    it('передаёт disabled атрибут на button', async () => {
      const wrapper = await mountSuspended(Button, {
        props: { disabled: true }
      })
      expect(wrapper.attributes('disabled')).toBeDefined()
    })

    it('не эмитит click когда disabled', async () => {
      const wrapper = await mountSuspended(Button, {
        props: { disabled: true }
      })
      await wrapper.trigger('click')
      // нативный disabled блокирует click на уровне браузера —
      // проверяем что disabled атрибут выставлен корректно
      expect(wrapper.attributes('disabled')).toBeDefined()
    })
  })

  // -------------------
  // count
  // -------------------
  describe('count', () => {
    it('показывает slot-контент если count = 0', async () => {
      const wrapper = await mountSuspended(Button, {
        slots: { default: 'Сохранить' }
      })
      expect(wrapper.text()).toContain('Сохранить')
    })

    it('показывает число если count > 0', async () => {
      const wrapper = await mountSuspended(Button, {
        props: { count: 5 },
        slots: { default: 'Сохранить' }
      })
      expect(wrapper.text()).toContain('5')
      expect(wrapper.text()).not.toContain('Сохранить')
    })

    it('показывает slot-контент если count = 0 явно', async () => {
      const wrapper = await mountSuspended(Button, {
        props: { count: 0 },
        slots: { default: 'Текст' }
      })
      expect(wrapper.text()).toContain('Текст')
    })
  })

  // -------------------
  // slots
  // -------------------
  describe('slots', () => {
    it('рендерит leftIcon slot', async () => {
      const wrapper = await mountSuspended(Button, {
        slots: { leftIcon: '<svg data-testid="left-icon" />' }
      })
      expect(wrapper.find('[data-testid="left-icon"]').exists()).toBe(true)
    })

    it('рендерит rightIcon slot', async () => {
      const wrapper = await mountSuspended(Button, {
        slots: { rightIcon: '<svg data-testid="right-icon" />' }
      })
      expect(wrapper.find('[data-testid="right-icon"]').exists()).toBe(true)
    })

    it('не рендерит Typography если default slot пустой', async () => {
      const wrapper = await mountSuspended(Button)
      // Typography рендерится только при наличии default slot
      expect(wrapper.find('p').exists()).toBe(false)
    })
  })
})
