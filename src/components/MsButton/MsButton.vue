<template>
  <button
    class="btn"
    :class="[`btn-${btnType}`]"
    :type="nativeType"
    :disabled="disabled"
    @click="handleClick"
  >
 
  <slot></slot>

  </button>
</template>
<script setup>
const emit = defineEmits(['click'])

const props = defineProps({
  btnType: {
    type: String,
    default: 'primary',
  },
  nativeType: {
    type: String,
    default: 'button',
    validator: (value) => ['button', 'submit', 'reset'].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const handleClick = (event) => {
  if (props.disabled) return

  emit('click', event)
}
</script>

<style scoped>
.btn {
  font-family: var(--font-family-button);
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 4px;
  white-space: nowrap;
}
.ms-button__content {
  font-weight: 700;
  font-size: 14px;
}


.btn-filter {
    height: 35px;
    padding: 8px;
    border: 1px solid #e0e6ec;
    background-color: #fff;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--icon-color);
}
.btn-primary {
    background-color: #2680EB;
    color: #fff;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
}

.btn-secondary {
    background-color: #6B7280;
    color: #fff;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
}

.btn-secondary:hover {
    background-color: #4B5563;
}
.btn-collapse {
    background-color: transparent;
    color: #fff;
    border: 1px solid #fff;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
}

.btn-collapse:hover {
    background-color: rgba(255, 255, 255, 0.1);
}

</style>
