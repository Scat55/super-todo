<script setup lang="ts">
import { onMounted } from "vue";
import { Container } from "@/components/container";
import { Typography } from "@/components/typography";
import { Button } from "@/components/UI/button";
import TodoList from "@/components/todo-list.vue";
import { useNotesStore } from "@/stores/useNotesStore";

import { useRouter } from "vue-router";

const notesStore = useNotesStore();
const router = useRouter();

const createList = () => {
  // Создаём новый список
  const id = notesStore.createNote();

  // Переходим на страницу редактирования заметки
  router.push(`/note/${id}`);
};

onMounted(() => {
  notesStore.init();
});
</script>

<template>
  <Container>
    <main>
      <div class="main">
        <!-- Заголовок и кнопка -->
        <div class="main-top">
          <div class="main-top__text">
            <Typography tag-name="h3">Список дел</Typography>
            <Typography
              v-if="notesStore.loaded && notesStore.notes.length === 0"
              tag-name="span"
            >
              У вас нет дел! Отдыхайте ☺️
            </Typography>
          </div>

          <Button color="secondary" @click="createList">
            Создать список дел +
          </Button>
        </div>

        <!-- Списки заметок -->
        <div
          v-if="notesStore.loaded && notesStore.notes.length > 0"
          class="todo-page__lists"
        >
          <TodoList
            v-for="note in notesStore.notes"
            :key="note.id"
            :noteId="note.id"
            :preview="true"
          />
        </div>
      </div>
    </main>
  </Container>
</template>

<style scoped lang="scss">
.main {
  &-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;

    @media (max-width: 767px) {
      flex-direction: column;
      gap: 12px;
    }

    &__text {
      @media (max-width: 767px) {
        text-align: center;
      }
    }
  }

  .todo-page__lists {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }
}
</style>
