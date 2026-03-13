<script setup lang="ts">
interface Props {
  modelValue?: string | number;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  hint?: string;
  size?: "S" | "M" | "L";
}

const props = withDefaults(defineProps<Props>(), {
  size: "M",
});

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const slots = useSlots();

const classes = computed(() => [
  "ui-input",
  `ui-input_size_${props.size}`,
  {
    "ui-input_disabled": props.disabled,
    "ui-input_error": props.error,
  },
]);

const onInput = (e: Event) => {
  const target = e.target as HTMLInputElement;
  emit("update:modelValue", target.value);
};
</script>

<template>
  <div :class="classes">
    <label v-if="label" class="ui-input__label">
      {{ label }}
    </label>

    <div class="ui-input__wrapper">
      <slot name="leftIcon" />

      <input
        class="ui-input__field"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        @input="onInput"
      />

      <slot name="rightIcon" />
    </div>

    <div v-if="error" class="ui-input__error">
      {{ error }}
    </div>

    <div v-else-if="hint" class="ui-input__hint">
      {{ hint }}
    </div>
  </div>
</template>

<style scoped lang="scss">
.ui-input {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;

  &__label {
    font-size: 14px;
    color: var(--main-on-surface);
  }

  &__wrapper {
    display: flex;
    align-items: center;
    gap: 8px;

    background: var(--main-surface);
    border: 1px solid var(--grayscale-light);
    border-radius: 4px;

    transition: 0.2s;
  }

  &__field {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;

    font-size: 14px;
    color: var(--main-on-surface);

    &::placeholder {
      color: var(--grayscale-hard);
    }
  }

  &__hint {
    font-size: 12px;
    color: var(--grayscale-hardest);
  }

  &__error {
    font-size: 12px;
    color: var(--pallete-error);
  }

  /* sizes */

  &_size_S {
    .ui-input__wrapper {
      padding: 4px 8px;
    }

    .ui-input__field {
      height: 28px;
    }
  }

  &_size_M {
    .ui-input__wrapper {
      padding: 8px 12px;
    }

    .ui-input__field {
      height: 36px;
    }
  }

  &_size_L {
    .ui-input__wrapper {
      padding: 12px 16px;
    }

    .ui-input__field {
      height: 44px;
    }
  }

  /* states */

  &:focus-within {
    .ui-input__wrapper {
      border-color: var(--main-primary);
      box-shadow: var(--shadow-primary-xs);
    }
  }

  &_error {
    .ui-input__wrapper {
      border-color: var(--pallete-error);
    }
  }

  &_disabled {
    opacity: 0.6;

    .ui-input__wrapper {
      background: var(--grayscale-lightest);
      cursor: not-allowed;
    }
  }
}
</style>
