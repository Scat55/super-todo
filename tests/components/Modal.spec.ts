import { mountSuspended } from '@nuxt/test-utils/runtime'
import { Modal } from '@/components/UI/modal/'

describe('Modal', () => {
  // -------------------
  // видимость
  // -------------------
  describe('видимость', () => {
    it('рендерит контент если modelValue = true', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true }
      })
      expect(document.querySelector('.ui-modal')).not.toBeNull()
      wrapper.unmount()
    })

    it('не рендерит контент если modelValue = false', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: false }
      })
      expect(document.querySelector('.ui-modal')).toBeNull()
      wrapper.unmount()
    })
  })

  // -------------------
  // title
  // -------------------
  describe('title', () => {
    it('рендерит заголовок если передан', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true, title: 'Удалить заметку?' }
      })
      expect(document.querySelector('.ui-modal__title')?.textContent?.trim()).toBe('Удалить заметку?')
      wrapper.unmount()
    })

    it('не рендерит заголовок если не передан', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true }
      })
      expect(document.querySelector('.ui-modal__title')).toBeNull()
      wrapper.unmount()
    })
  })

  // -------------------
  // тексты кнопок
  // -------------------
  describe('тексты кнопок', () => {
    it('показывает дефолтные тексты кнопок', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true }
      })
      const buttons = document.querySelectorAll('.ui-modal__actions button')
      expect(buttons[0].textContent?.trim()).toBe('Отмена')
      expect(buttons[1].textContent?.trim()).toBe('Ок')
      wrapper.unmount()
    })

    it('показывает кастомные тексты кнопок', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true, confirmText: 'Удалить', cancelText: 'Назад' }
      })
      const buttons = document.querySelectorAll('.ui-modal__actions button')
      expect(buttons[0].textContent?.trim()).toBe('Назад')
      expect(buttons[1].textContent?.trim()).toBe('Удалить')
      wrapper.unmount()
    })
  })

  // -------------------
  // slot
  // -------------------
  describe('slot', () => {
    it('рендерит контент слота', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true },
        slots: { default: '<p data-testid="modal-content">Вы уверены?</p>' }
      })
      expect(document.querySelector('[data-testid="modal-content"]')).not.toBeNull()
      wrapper.unmount()
    })
  })

  // -------------------
  // эмиты
  // -------------------
  describe('эмиты', () => {
    it('эмитит cancel и update:modelValue=false при клике на backdrop', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true }
      })
      await (document.querySelector('.ui-modal__backdrop') as HTMLElement).click()

      expect(wrapper.emitted('cancel')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
      wrapper.unmount()
    })

    it('эмитит cancel и update:modelValue=false при клике на кнопку Отмена', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true }
      })
      const buttons = document.querySelectorAll('.ui-modal__actions button')
      await (buttons[0] as HTMLElement).click()

      expect(wrapper.emitted('cancel')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
      wrapper.unmount()
    })

    it('эмитит confirm и update:modelValue=false при клике на кнопку Ок', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: true }
      })
      const buttons = document.querySelectorAll('.ui-modal__actions button')
      await (buttons[1] as HTMLElement).click()

      expect(wrapper.emitted('confirm')).toBeTruthy()
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
      wrapper.unmount()
    })

    it('не эмитит ничего если модалка закрыта', async () => {
      const wrapper = await mountSuspended(Modal, {
        attachTo: document.body,
        props: { modelValue: false }
      })
      expect(wrapper.emitted('confirm')).toBeFalsy()
      expect(wrapper.emitted('cancel')).toBeFalsy()
      wrapper.unmount()
    })
  })
})
