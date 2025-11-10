<template>
  <div class="input-group">
    <label v-if="label" class="input-label">
      {{ label }}
      <span v-if="required" class="required">*</span>
    </label>
    <input
      ref="inputRef"
      :type="type"
      v-model="modelValue"
      :placeholder="placeholder"
      :rules="required"
      :class="['input-field', { error: hasError }]"
      :autofocus="autofocus"
    />
    <span v-if="errorMessage" class="error-message">{{ errorMessage }}</span>
  </div>
</template>

<script setup>
import { computed, ref, useTemplateRef } from "vue";

const modelValue = defineModel({
  type: [String, Number],
  default: "",
});
const inPutRef = useTemplateRef('inputRef');

defineExpose({
  focus: () => {
    inPutRef.value?.focus();
  },
});

const props = defineProps({
  label: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "",
  },
  required: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: "text",
    validator: (value) =>
      [
        "text",
        "email",
        "tel",
        "password",
        "date",
        "time",
        "number",
        "search",
        "url",
        "color",
        "file",
        "hidden",
        "image",
        "range",
        "textarea",
      ].includes(value),
  },
  errorMessage: {
    type: String,
    default: "",
  },
  autofocus: {
    type: Boolean,
    default: false,
  }
});

const hasError = computed(() => !!props.errorMessage);
</script>

<style scoped>
.input-group {
  display: flex;
  flex-direction: column;
}

.input-label {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--text-color-gray-dark);
}

.required {
  color: var(--error-color);
}

.input-field {
  padding: 10px 12px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.5;
  transition: border-color 0.3s;
  font-family: inherit;
  width: 100%;
  box-sizing: border-box;
  height: 32px;
  color: var(--text-color-gray-dark);
}

.input-field::placeholder {
  color: #9e9e9e;
}

.input-field:hover, .input-field:focus {
  outline: none;
  border-color: #2970f6;
}


.input-field.error {
  border-color: var(--error-color);
  box-shadow: 0 0 0 2px rgba(220, 53, 69, 0.1);
}

.error-message {
  color: var(--error-color);
  font-size: 12px;
  margin-top: 4px;
  display: block;
}
</style>
