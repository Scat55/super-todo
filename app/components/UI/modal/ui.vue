<script setup lang="ts">
import { toRefs } from "vue";
import { Button } from "@/components/UI/button";

interface Props {
  modelValue: boolean;
  title?: string;
  confirmText?: string;
  cancelText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  confirmText: "Ок",
  cancelText: "Отмена",
});

const { modelValue, title, confirmText, cancelText } = toRefs(props);

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
  (e: "confirm"): void;
  (e: "cancel"): void;
}>();

const close = () => {
  emit("update:modelValue", false);
};

const onCancel = () => {
  emit("cancel");
  close();
};

const onConfirm = () => {
  emit("confirm");
  close();
};
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="ui-modal">
      <div class="ui-modal__backdrop" @click="onCancel" />

      <div class="ui-modal__dialog">
        <h3 v-if="title" class="ui-modal__title">
          {{ title }}
        </h3>

        <div class="ui-modal__content">
          <slot />
        </div>

        <div class="ui-modal__actions">
          <Button color="grayscale" size="S" @click="onCancel">
            {{ cancelText }}
          </Button>
          <Button color="error" size="S" @click="onConfirm">
            {{ confirmText }}
          </Button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped lang="scss">
.ui-modal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;

  &__backdrop {
    position: absolute;
    inset: 0;
    background: rgb(0 0 0 / 40%);
  }

  &__dialog {
    position: relative;
    z-index: 1;
    max-width: 360px;
    width: 100%;
    margin: 0 16px;
    padding: 16px 18px;
    border-radius: 8px;
    background: var(--grayscale-lightest);
    box-shadow: 0 10px 40px rgb(0 0 0 / 25%);
  }

  &__title {
    margin-bottom: 8px;
    font-size: 18px;
    font-weight: 600;
  }

  &__content {
    font-size: 14px;
    margin-bottom: 16px;
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
}
</style>

