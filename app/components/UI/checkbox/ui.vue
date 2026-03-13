<script setup lang="ts">
interface Props {
  modelValue?: boolean;
  label?: string;
  disabled?: boolean;
  error?: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
}>();

const classes = computed(() => [
  "ui-checkbox",
  {
    "ui-checkbox_disabled": props.disabled,
    "ui-checkbox_error": props.error,
  },
]);

const onChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  emit("update:modelValue", target.checked);
};
</script>

<template>
  <label :class="classes">
    <input
      class="ui-checkbox__input"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      @change="onChange"
    />

    <span class="ui-checkbox__box">
      <svg v-if="modelValue" class="ui-checkbox__icon" viewBox="0 0 16 16">
        <path
          d="M6.5 11.2L3.3 8l-1.3 1.3 4.5 4.5L14 6.3 12.7 5z"
          fill="currentColor"
        />
      </svg>
    </span>

    <span v-if="label" class="ui-checkbox__label">
      {{ label }}
    </span>
  </label>
</template>

<style scoped lang="scss">
.ui-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;

  &__input {
    display: none;
  }

  &__box {
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 4px;
    border: 1px solid var(--grayscale-light);
    background: var(--main-surface);

    transition: 0.2s;
  }

  &__icon {
    width: 14px;
    height: 14px;
    color: var(--main-on-primary);
  }

  &__label {
    font-size: 14px;
    color: var(--main-on-surface);
  }

  /* checked */

  &__input:checked + &__box {
    background: var(--main-primary);
    border-color: var(--main-primary);
  }

  /* hover */

  &:hover &__box {
    border-color: var(--main-primary);
  }

  /* focus */

  &__input:focus-visible + &__box {
    box-shadow: var(--shadow-primary-xs);
  }

  /* error */

  &_error {
    .ui-checkbox__box {
      border-color: var(--pallete-error);
    }
  }

  /* disabled */

  &_disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}
</style>
