import { defineStore } from "pinia";
import { v4 as uuid } from "uuid";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export interface Note {
  id: string;
  title: string;
  todos: Todo[];
}

export const useNotesStore = defineStore("notes", {
  state: () => ({
    notes: [] as Note[],
    history: [] as Note[][], // для undo всех изменений
    future: [] as Note[][], // для redo
    loaded: false,
  }),

  actions: {
    init() {
      if (process.server) return;
      const saved = localStorage.getItem("notes");
      if (saved) this.notes = JSON.parse(saved);
      this.loaded = true;
    },

    save() {
      localStorage.setItem("notes", JSON.stringify(this.notes));
    },

    // -------------------
    // История изменений
    // -------------------
    pushHistory() {
      this.history.push(JSON.parse(JSON.stringify(this.notes)));
      this.future = [];
    },

    undo() {
      if (!this.history.length) return;
      this.future.push(JSON.parse(JSON.stringify(this.notes)));
      this.notes = this.history.pop()!;
      this.save();
    },

    redo() {
      if (!this.future.length) return;
      this.history.push(JSON.parse(JSON.stringify(this.notes)));
      this.notes = this.future.pop()!;
      this.save();
    },

    // -------------------
    // Работа с заметками
    // -------------------
    createNote() {
      const note: Note = {
        id: uuid(),
        title: "Новая заметка",
        todos: [
          { id: uuid(), text: "Первое дело", completed: false },
          { id: uuid(), text: "Второе дело", completed: false },
          { id: uuid(), text: "Третье дело", completed: false },
        ],
      };
      this.pushHistory();
      this.notes.push(note);
      this.save();
      return note.id;
    },

    deleteNote(id: string) {
      this.pushHistory();
      this.notes = this.notes.filter((n) => n.id !== id);
      this.save();
    },

    updateNoteTitle(noteId: string, title: string) {
      const note = this.notes.find((n) => n.id === noteId);
      if (!note) return;
      this.pushHistory();
      note.title = title;
      this.save();
    },

    // -------------------
    // Работа с todo
    // -------------------
    addTodo(noteId: string, text: string) {
      const note = this.notes.find((n) => n.id === noteId);
      if (!note) return;
      this.pushHistory();
      note.todos.push({ id: uuid(), text, completed: false });
      this.save();
    },

    removeTodo(noteId: string, todoId: string) {
      const note = this.notes.find((n) => n.id === noteId);
      if (!note) return;
      this.pushHistory();
      note.todos = note.todos.filter((t) => t.id !== todoId);
      this.save();
    },

    toggleTodo(noteId: string, todoId: string) {
      const note = this.notes.find((n) => n.id === noteId);
      if (!note) return;
      const todo = note.todos.find((t) => t.id === todoId);
      if (!todo) return;
      this.pushHistory();
      todo.completed = !todo.completed;
      this.save();
    },

    updateTodoText(noteId: string, todoId: string, text: string) {
      const note = this.notes.find((n) => n.id === noteId);
      if (!note) return;
      const todo = note.todos.find((t) => t.id === todoId);
      if (!todo) return;
      this.pushHistory();
      todo.text = text;
      this.save();
    },
  },
});
