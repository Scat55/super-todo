import { mountSuspended } from '@nuxt/test-utils/runtime'
import { Typography } from '@/components/Typography/'

describe('Typography', () => {

  // -------------------
  // тег
  // -------------------
  describe('tagName', () => {
    const tags = ['span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5'] as const

    for (const tag of tags) {
      it(`рендерит тег <${tag}>`, async () => {
        const wrapper = await mountSuspended(Typography, {
          props: { tagName: tag }
        })
        expect(wrapper.element.tagName.toLowerCase()).toBe(tag)
      })
    }

    it(`добавляет класс tag_h1 для h1`, async () => {
      const wrapper = await mountSuspended(Typography, {
        props: { tagName: 'h1' }
      })
      expect(wrapper.classes()).toContain('tag_h1')
    })
  })

  // -------------------
  // базовый класс
  // -------------------
  describe('базовый класс', () => {
    it('всегда имеет класс typography', async () => {
      const wrapper = await mountSuspended(Typography, {
        props: { tagName: 'p' }
      })
      expect(wrapper.classes()).toContain('typography')
    })
  })

  // -------------------
  // size
  // -------------------
  describe('size', () => {
    const sizes = ['xs', 's', 'm', 'l', 'xl'] as const

    for (const size of sizes) {
      it(`применяет класс size_${size}`, async () => {
        const wrapper = await mountSuspended(Typography, {
          props: { tagName: 'p', size }
        })
        expect(wrapper.classes()).toContain(`size_${size}`)
      })
    }

    it('не добавляет size-класс если size не передан', async () => {
      const wrapper = await mountSuspended(Typography, {
        props: { tagName: 'p' }
      })
      const sizeClasses = wrapper.classes().filter(c => c.startsWith('size_'))
      expect(sizeClasses).toHaveLength(0)
    })
  })

  // -------------------
  // bold
  // -------------------
  describe('bold', () => {
    it('добавляет класс bold если bold = true', async () => {
      const wrapper = await mountSuspended(Typography, {
        props: { tagName: 'p', bold: true }
      })
      expect(wrapper.classes()).toContain('bold')
    })

    it('не добавляет класс bold по умолчанию', async () => {
      const wrapper = await mountSuspended(Typography, {
        props: { tagName: 'p' }
      })
      expect(wrapper.classes()).not.toContain('bold')
    })

    it('не добавляет класс bold если bold = false', async () => {
      const wrapper = await mountSuspended(Typography, {
        props: { tagName: 'p', bold: false }
      })
      expect(wrapper.classes()).not.toContain('bold')
    })
  })

  // -------------------
  // slot
  // -------------------
  describe('slot', () => {
    it('рендерит текст из слота', async () => {
      const wrapper = await mountSuspended(Typography, {
        props: { tagName: 'p' },
        slots: { default: 'Привет мир' }
      })
      expect(wrapper.text()).toBe('Привет мир')
    })

    it('рендерит HTML из слота', async () => {
      const wrapper = await mountSuspended(Typography, {
        props: { tagName: 'p' },
        slots: { default: '<strong data-testid="bold-text">Жирный</strong>' }
      })
      expect(wrapper.find('[data-testid="bold-text"]').exists()).toBe(true)
    })
  })
})
