<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useNotesStore } from "@/stores/useNotesStore";
import { Typography } from "@/components/typography";
import { Button } from "@/components/UI/button";
import { Modal } from "@/components/UI/modal";
import { Checkbox } from "@/components/UI/checkbox";

interface Props {
  noteId: string;
  preview?: boolean;
}

const props = withDefaults(defineProps<Props>(), { preview: true });

const store = useNotesStore();
const router = useRouter();

// Вычисляемая заметка — если текущей нет, берём первую доступную
const note = computed(() => {
  const found = store.notes.find((n) => n.id === props.noteId);
  return found ?? store.notes[0] ?? null;
});

const completedCount = computed(
  () => note.value?.todos.filter((t) => t.completed).length ?? 0,
);
const totalCount = computed(() => note.value?.todos.length ?? 0);

const visibleTodos = computed(() => {
  if (!note.value) return [];
  return props.preview ? note.value.todos.slice(0, 3) : note.value.todos;
});

// Модалка подтверждения удаления карточки
const showRemoveNoteModal = ref(false);

const askRemoveNote = () => {
  if (!note.value) return;
  showRemoveNoteModal.value = true;
};

const confirmRemoveNote = () => {
  if (!note.value) return;
  store.pushHistory(); // фиксируем текущее состояние для undo
  store.deleteNote(note.value.id);
  showRemoveNoteModal.value = false;
};

// Открыть заметку
const openNote = () => {
  if (!note.value) return;
  router.push(`/note/${note.value.id}`);
};

// Undo / Redo
const undoAction = () => {
  store.undo();
  // После undo проверяем, есть ли заметка, иначе редирект
  if (
    store.notes.length > 0 &&
    !store.notes.find((n) => n.id === props.noteId)
  ) {
    router.push(`/note/${store.notes[0].id}`);
  } else if (store.notes.length === 0) {
    router.push("/");
  }
};

const redoAction = () => {
  store.redo();
  if (
    store.notes.length > 0 &&
    !store.notes.find((n) => n.id === props.noteId)
  ) {
    router.push(`/note/${store.notes[0].id}`);
  } else if (store.notes.length === 0) {
    router.push("/");
  }
};

// Клавиши undo/redo
onMounted(() => {
  const listener = (e: KeyboardEvent) => {
    const ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && e.key.toLowerCase() === "z" && !e.shiftKey) {
      undoAction();
    } else if (ctrl && e.shiftKey && e.key.toLowerCase() === "z") {
      redoAction();
    }
  };
  window.addEventListener("keydown", listener);
  onUnmounted(() => window.removeEventListener("keydown", listener));
});
</script>

<template>
  <div v-if="note" class="todo-card">
    <div class="todo-card__header">
      <div class="todo-card__title-wrap">
        <Typography tag-name="h3" class="todo-card__title">{{
          note.title
        }}</Typography>
        <Typography tag-name="span" class="todo-card__counter">
          {{ completedCount }} / {{ totalCount }}
        </Typography>
      </div>

      <Button
        size="S"
        color="error"
        decoration="none"
        class="todo-card__remove"
        @click.stop="askRemoveNote"
      >
        ✕
      </Button>
    </div>

    <ul class="todo-card__list">
      <li v-for="todo in visibleTodos" :key="todo.id" class="todo-card__item">
        <Checkbox
          class="todo-card__checkbox"
          :model-value="todo.completed"
          disabled
        />
        <Typography
          tag-name="span"
          class="todo-card__text"
          :class="{ 'todo-card__text--done': todo.completed }"
        >
          {{ todo.text }}
        </Typography>
      </li>
    </ul>

    <div class="todo-card__footer">
      <Button size="S" color="secondary-2" @click="openNote">Открыть</Button>
    </div>

    <Modal
      v-model="showRemoveNoteModal"
      title="Удалить заметку?"
      confirm-text="Удалить"
      cancel-text="Отмена"
      @confirm="confirmRemoveNote"
    >
      Вся информация по этой заметке будет удалена.
    </Modal>
  </div>
</template>

<style scoped lang="scss">
.todo-card {
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--surface-primary);
  box-shadow: 0 1px 4px rgb(0 0 0 / 24%);
  width: 100%;
  max-width: 360px;

  &__header {
    display: flex;
    align-items: flex-start;
    margin-bottom: 8px;
    gap: 12px;
  }

  &__title-wrap {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  &__title {
    font-size: 15px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__counter {
    font-size: 12px;
    color: var(--grayscale-dark);
    white-space: nowrap;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  &__checkbox {
    flex-shrink: 0;
  }

  &__text {
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    &--done {
      text-decoration: line-through;
      color: var(--grayscale-dark);
    }
  }

  &__footer {
    margin-top: 8px;
    display: flex;
    justify-content: flex-end;
  }

  &__remove :deep(p) {
    font-size: 14px;
    line-height: 1;
  }

  &__remove {
    margin-top: 2px;
    padding-inline: 6px;
  }
}
</style>
