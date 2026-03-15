import { setActivePinia, createPinia } from 'pinia'
import { useNotesStore } from "@/stores/useNotesStore";

// Мокаем localStorage глобально для всего файла
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value }),
    clear: () => { store = {} }
  }
})()

vi.stubGlobal('localStorage', localStorageMock)

describe('useNotesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  // -------------------
  // init
  // -------------------
  describe('init', () => {
    it('загружает заметки из localStorage', () => {
      const saved = [{ id: '1', title: 'Test', todos: [] }]
      localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(saved))

      const store = useNotesStore()
      store.init()

      expect(store.notes).toEqual(saved)
      expect(store.loaded).toBe(true)
    })

    it('не падает если localStorage пуст', () => {
      const store = useNotesStore()
      store.init()

      expect(store.notes).toEqual([])
      expect(store.loaded).toBe(true)
    })
  })

  // -------------------
  // createNote
  // -------------------
  describe('createNote', () => {
    it('добавляет заметку с дефолтными todo', () => {
      const store = useNotesStore()
      store.createNote()

      expect(store.notes).toHaveLength(1)
      expect(store.notes[0].title).toBe('Новая заметка')
      expect(store.notes[0].todos).toHaveLength(3)
    })

    it('возвращает id созданной заметки', () => {
      const store = useNotesStore()
      const id = store.createNote()

      expect(store.notes[0].id).toBe(id)
    })

    it('сохраняет в localStorage', () => {
      const store = useNotesStore()
      store.createNote()

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'notes',
        expect.any(String)
      )
    })

    it('пушит в историю перед созданием', () => {
      const store = useNotesStore()
      store.createNote()

      // history содержит снимок ДО создания (пустой массив)
      expect(store.history).toHaveLength(1)
      expect(store.history[0]).toEqual([])
    })
  })

  // -------------------
  // deleteNote
  // -------------------
  describe('deleteNote', () => {
    it('удаляет заметку по id', () => {
      const store = useNotesStore()
      const id = store.createNote()
      store.deleteNote(id)

      expect(store.notes).toHaveLength(0)
    })

    it('не падает если id не существует', () => {
      const store = useNotesStore()
      expect(() => store.deleteNote('nonexistent')).not.toThrow()
    })
  })

  // -------------------
  // updateNoteTitle
  // -------------------
  describe('updateNoteTitle', () => {
    it('обновляет заголовок', () => {
      const store = useNotesStore()
      const id = store.createNote()
      store.updateNoteTitle(id, 'Новый заголовок')

      expect(store.notes[0].title).toBe('Новый заголовок')
    })

    it('не делает ничего если заметка не найдена', () => {
      const store = useNotesStore()
      store.createNote()
      const historySizeBefore = store.history.length

      store.updateNoteTitle('wrong-id', 'Title')

      // history не должен был обновиться — значит action прервался до pushHistory
      expect(store.history.length).toBe(historySizeBefore)
    })
  })

  // -------------------
  // todo actions
  // -------------------
  describe('addTodo', () => {
    it('добавляет todo в нужную заметку', () => {
      const store = useNotesStore()
      const id = store.createNote()
      store.addTodo(id, 'Новое дело')

      expect(store.notes[0].todos).toHaveLength(4)
      expect(store.notes[0].todos.at(-1)?.text).toBe('Новое дело')
    })
  })

  describe('removeTodo', () => {
    it('удаляет todo по id', () => {
      const store = useNotesStore()
      const noteId = store.createNote()
      const todoId = store.notes[0].todos[0].id

      store.removeTodo(noteId, todoId)

      expect(store.notes[0].todos).toHaveLength(2)
      expect(store.notes[0].todos.find(t => t.id === todoId)).toBeUndefined()
    })
  })

  describe('toggleTodo', () => {
    it('переключает completed', () => {
      const store = useNotesStore()
      const noteId = store.createNote()
      const todo = store.notes[0].todos[0]

      store.toggleTodo(noteId, todo.id)
      expect(store.notes[0].todos[0].completed).toBe(true)

      store.toggleTodo(noteId, todo.id)
      expect(store.notes[0].todos[0].completed).toBe(false)
    })
  })

  // -------------------
  // undo / redo
  // -------------------
  describe('undo / redo', () => {
    it('undo отменяет последнее действие', () => {
      const store = useNotesStore()
      store.createNote()
      store.undo()

      expect(store.notes).toHaveLength(0)
    })

    it('redo возвращает отменённое действие', () => {
      const store = useNotesStore()
      store.createNote()
      store.undo()
      store.redo()

      expect(store.notes).toHaveLength(1)
    })

    it('undo не падает на пустой истории', () => {
      const store = useNotesStore()
      expect(() => store.undo()).not.toThrow()
    })

    it('redo не падает на пустом future', () => {
      const store = useNotesStore()
      expect(() => store.redo()).not.toThrow()
    })

    it('новое действие после undo сбрасывает redo-стек', () => {
      const store = useNotesStore()
      store.createNote()    // действие 1
      store.undo()          // откатили
      store.createNote()    // новое действие — future должен очиститься

      expect(store.future).toHaveLength(0)
    })

    it('undo/redo сохраняют в localStorage', () => {
      const store = useNotesStore()
      store.createNote()
      vi.clearAllMocks()

      store.undo()
      expect(localStorageMock.setItem).toHaveBeenCalledTimes(1)

      store.redo()
      expect(localStorageMock.setItem).toHaveBeenCalledTimes(2)
    })
  })
})
