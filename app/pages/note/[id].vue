<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useNotesStore } from "@/stores/useNotesStore";
import { Input } from "@/components/UI/input";
import { Checkbox } from "@/components/UI/checkbox";
import { Button } from "@/components/UI/button";
import { Modal } from "@/components/UI/modal";
import { Typography } from "@/components/typography";
import { Container } from "@/components/container";

// store и router
const store = useNotesStore();
const route = useRoute();
const router = useRouter();

// Берём id заметки из маршрута
const noteId = route.params.id as string;

// Флаг загрузки store
const loaded = ref(false);

// Инициализация store
onMounted(async () => {
  await store.init();
  loaded.value = true;
});

// Находим заметку напрямую в notes
const note = computed(() => store.notes.find((n) => n.id === noteId));

// Новое todo
const newTodo = ref("");

// Модалки подтверждения
const showRemoveTodoModal = ref(false);
const showRemoveNoteModal = ref(false);
const showCancelEditModal = ref(false);
const todoIdToRemove = ref<string | null>(null);

// Удаление todo
const askRemoveTodo = (id: string) => {
  todoIdToRemove.value = id;
  showRemoveTodoModal.value = true;
};
const confirmRemoveTodo = () => {
  if (!note.value || !todoIdToRemove.value) return;
  store.pushHistory();
  store.removeTodo(note.value.id, todoIdToRemove.value);
  todoIdToRemove.value = null;
};

// Добавление todo
const addTodo = () => {
  if (!note.value || !newTodo.value.trim()) return;
  store.pushHistory();
  store.addTodo(note.value.id, newTodo.value);
  newTodo.value = "";
};

// Отметка todo
const toggleTodo = (todoId: string) => {
  if (!note.value) return;
  store.pushHistory();
  store.toggleTodo(note.value.id, todoId);
};

// Изменение текста todo
const updateTodoText = (todoId: string, text: string) => {
  if (!note.value) return;
  store.pushHistory();
  store.updateTodoText(note.value.id, todoId, text);
};

// Видимые todo
const visibleTodos = computed(() => note.value?.todos || []);

// Undo / Redo
const undo = () => store.undo();
const redo = () => store.redo();

// Сохранение изменений (сразу сохраняем notes)
const save = () => {
  store.save();
  router.push("/");
};

// Отмена редактирования
const cancel = () => {
  showCancelEditModal.value = true;
};

// Удаление заметки
const openRemoveNoteModal = () => (showRemoveNoteModal.value = true);
const removeNote = () => {
  if (!note.value) return;
  store.pushHistory();
  store.deleteNote(note.value.id);
  router.push("/");
};

// Keyboard shortcuts: undo / redo
onMounted(() => {
  const listener = (e: KeyboardEvent) => {
    if (
      (e.ctrlKey || e.metaKey) &&
      !e.shiftKey &&
      e.key.toLowerCase() === "z"
    ) {
      e.preventDefault();
      undo();
    }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "z") {
      e.preventDefault();
      redo();
    }
  };
  window.addEventListener("keydown", listener);
  onUnmounted(() => window.removeEventListener("keydown", listener));
});
</script>

<template>
  <Container>
    <div v-if="loaded && note" class="note-page">
      <Typography tag-name="h1" class="note-page__title">
        Редактирование заметки
      </Typography>

      <Input
        v-model="note.title"
        class="note-page__input"
        size="L"
        placeholder="Название заметки"
      />

      <div class="todo-editor">
        <div class="todo-editor__add">
          <Input
            v-model="newTodo"
            class="todo-editor__input"
            size="M"
            placeholder="Новое дело"
            @keyup.enter="addTodo"
          />
          <Button size="S" color="secondary" @click="addTodo">
            Добавить
          </Button>
        </div>

        <ul class="todo-editor__list">
          <li
            v-for="todo in visibleTodos"
            :key="todo.id"
            class="todo-editor__item"
          >
            <Checkbox
              class="todo-editor__checkbox"
              :model-value="todo.completed"
              @update:model-value="() => toggleTodo(todo.id)"
            />
            <Input
              class="todo-editor__text"
              size="S"
              :model-value="todo.text"
              @update:model-value="(value) => updateTodoText(todo.id, value)"
            />
            <Button size="S" color="error" @click="() => askRemoveTodo(todo.id)"
              >✕</Button
            >
          </li>
        </ul>
      </div>

      <div class="actions">
        <Button color="secondary" @click="save">Сохранить</Button>
        <Button color="primary" @click="cancel">Отмена</Button>
        <Button color="error" @click="openRemoveNoteModal">Удалить</Button>
      </div>
    </div>

    <div v-else-if="loaded && !note">
      <Typography tag-name="span">Заметка не найдена</Typography>
    </div>

    <div v-else class="note-page__loading">
      <Typography tag-name="span">Загрузка...</Typography>
    </div>

    <!-- Модалки -->
    <Modal
      v-model="showRemoveTodoModal"
      title="Удалить дело?"
      confirm-text="Удалить"
      cancel-text="Отмена"
      @confirm="confirmRemoveTodo"
    >
      Это действие нельзя будет вернуть.
    </Modal>

    <Modal
      v-model="showRemoveNoteModal"
      title="Удалить заметку?"
      confirm-text="Удалить"
      cancel-text="Отмена"
      @confirm="removeNote"
    >
      Вся информация по этой заметке будет удалена.
    </Modal>

    <Modal
      v-model="showCancelEditModal"
      title="Отменить редактирование?"
      confirm-text="Отменить"
      cancel-text="Продолжить"
      @confirm="() => router.push('/')"
    >
      Все несохранённые изменения будут потеряны.
    </Modal>
  </Container>
</template>

<style scoped lang="scss">
.note-page {
  max-width: 640px;
  margin: 0 auto;

  &__title {
    margin-bottom: 12px;
    font-size: 22px;
    font-weight: 600;
  }

  &__loading {
    text-align: center;
    padding: 24px 0;
  }
}

.actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.todo-editor {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  &__add {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__input {
    flex: 1;
    padding: 6px 8px;
    font-size: 14px;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__checkbox {
    flex-shrink: 0;
  }

  &__text {
    flex: 1;
    padding: 4px 6px;
    font-size: 14px;
  }
}
</style>
