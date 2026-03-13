<script lang="ts" setup>
import { Typography } from "@/components/typography";

interface Props {
  color?: "primary" | "secondary" | "secondary-2" | "grayscale" | "error";
  decoration?: "default" | "outline" | "none";
  size?: "L" | "M" | "S";
  disabled?: boolean;
  count?: number;
}

const slots = useSlots();
const props = withDefaults(defineProps<Props>(), {
  count: 0,
});

const classes = computed(() => [
  "button",
  `size_${props.size || "M"}`,
  `decoration_${props.decoration}`,
  `color_${props.color}`,
]);
</script>

<template>
  <button :class="classes" :disabled="props.disabled">
    <slot name="leftIcon"></slot>
    <Typography v-if="slots.default" class="button__text" tagName="p" size="s">
      <slot v-if="count <= 0"></slot>
      <span v-else>{{ count }}</span>
    </Typography>
    <slot name="rightIcon"></slot>
  </button>
</template>

<style scoped lang="scss">
.button {
  display: flex;
  align-items: center;
  height: 32px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: 0.3s ease-in-out;

  &__text {
    width: 100%;
    text-align: center;
  }

  /* sizes */

  &.size_S {
    gap: 8px;
    padding: 4px 8px;
  }

  &.size_M {
    gap: 8px;
    padding: 8px;
  }

  /* colors */

  &.color_grayscale {
    background-color: var(--grayscale-lightest);

    .button__text {
      color: var(--grayscale-hardest);
    }
  }

  &.color_secondary {
    background-color: var(--main-secondary);

    .button__text {
      color: var(--main-on-secondary);
    }

    &:hover {
      background-color: var(--pallete-success);
    }
  }

  &.color_secondary-2 {
    background-color: var(--secondary-muted);

    .button__text {
      color: var(--main-secondary);
    }

    &:hover {
      background-color: var(--pallete-success);

      .button__text {
        color: var(--main-on-secondary);
      }
    }
  }

  &.color_primary {
    background: var(--main-primary);

    .button__text {
      color: var(--main-on-primary);
    }
  }

  &.color_error {
    background-color: var(--pallete-error);

    .button__text {
      color: var(--main-on-primary);
    }
  }

  /* decorations */

  &.decoration_none {
    background-color: unset;
    border-color: unset;

    :deep(path) {
      fill: var(--main-on-surface);
    }
  }

  &.decoration_none.color_error {
    background-color: unset;
    border-color: unset;

    .button__text {
      color: var(--pallete-error);
    }
  }

  &.decoration_outline {
    background-color: unset;

    &.color_secondary {
      border: 1px solid var(--main-secondary);

      .button__text {
        color: var(--main-secondary);
      }
    }
  }
}
</style>
