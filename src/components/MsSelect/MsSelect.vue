<template>
  <div class="select-group">
    <label v-if="label" class="select-label">
      {{ label }}
      <span v-if="required" class="required">*</span>
    </label>

    <div class="select-wrapper">
      <Select
        v-model="modelValue"
        :options="options"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="['select-field', { 'p-invalid': hasError, error: hasError }]"
        optionLabel="label"
        optionValue="value"
      >
        <template #dropdownicon>
          <span class="icon icon-dropdown"></span>
        </template>
      </Select>
    </div>

    <span v-if="errorMessage" class="error-message">{{ errorMessage }}</span>
  </div>
</template>

<script setup>
import { computed } from "vue";
import Select from "primevue/select";

const modelValue = defineModel({
  type: [String, Number, Object, Array],
  default: null,
});

const props = defineProps({
  label: {
    type: String,
    default: "",
  },
  options: {
    type: Array,
    default: () => [],
  },
  placeholder: {
    type: String,
    default: "Chọn giá trị",
  },
  required: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  errorMessage: {
    type: String,
    default: "",
  },
});

const hasError = computed(() => !!props.errorMessage);
</script>

<style>
.select-group {
  display: flex;
  flex-direction: column;
}

.select-label {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 8px;
  color: var(--text-color-gray-dark);
}

.required {
  color: var(--error-color);
}

/* .select-wrapper {
  width: 100%;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  line-height: 1.5;
  height: 32px;
  transition: border-color 0.3s;
  font-family: inherit;
  background-color: white;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
} */


/* PrimeVue Select */
.select-group .p-select {
  width: 100%;
  height: 32px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  line-height: 1.5;
  transition: border-color 0.3s;
  font-family: inherit;
  background-color: white;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}

.select-group .p-select:not(.p-disabled):hover {
  border-color: var(--primary-color);
}

.select-group .p-select:not(.p-disabled).p-focus {
  border-color: var(--primary-color);
  outline: none;
}

.select-group .p-select .p-select-label {
  padding: 10px 40px 10px 12px;
  font-size: 14px;
  width: 100%;
  height: 100%;
  border: none;
  background-color: transparent;
  display: flex;
  align-items: center;
  line-height: 1.5;
}

.select-group .p-select .p-placeholder {
  color: #9e9e9e;
}

.select-group .p-select:not(.p-disabled).p-focus .p-select-dropdown .icon-dropdown {
  background-color: var(--primary-color);
}

.select-group .p-select.p-disabled {
  background-color: #f9fafb;
  cursor: not-allowed;
}

.select-group .p-select.p-disabled .p-select-label {
  cursor: not-allowed;
}

.select-group .p-select.p-invalid,
.select-group .p-select.error {
  border-color: var(--error-color);
  box-shadow: 0 0 0 2px rgba(220, 53, 69, 0.1);
}

.select-group .p-select.p-invalid:not(.p-disabled):hover,
.select-group .p-select.error:not(.p-disabled):hover {
  border-color: var(--error-color);
}

.error-message {
  color: var(--error-color);
  font-size: 12px;
  margin-top: 4px;
  display: block;
}

.p-select-overlay {
  border: 1px solid var(--border-color, #e0e0e0) !important;
  border-radius: 6px !important;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important;
  background-color: #fff !important;
  margin-top: 4px !important;
}


.p-select-option:hover {
  background-color: #e1eeff !important;
}


.p-select-option.p-select-option-selected {
  background-color: #e1eeff !important;
  color: var(--text-color-gray-dark, #333) !important;
}
</style>
