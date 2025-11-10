<template>
  <div class="ms-table-container flex-1 flex-column justify-between">
    <div class="ms-table-wrapper flex-1">
      <!-- Một scroll container duy nhất -->
      <div class="ms-table-scroll-wrapper">
        <!-- Một table duy nhất -->
        <table class="ms-table">
          <thead class="ms-table-header-sticky">
            <tr>
              <th v-for="field in fields" :key="field.key">{{ field.label }}</th>
              <th class="actions-header"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, rowIndex) in paginatedRows" :key="rowIndex">
              <td v-for="field in fields" :key="field.key">
                <!-- Custom type with slot -->
                <template v-if="field.type === 'custom'">
                  <slot 
                    :name="field.key"
                    :row="row"
                    :field="field"
                    :value="row[field.key]"
                  >
                    {{ handleFormat(row[field.key], 'text') }}
                  </slot>
                </template>
                
                <!-- Other types -->
                <template v-else>
                  {{ handleFormat(row[field.key], field.type || 'text') }}
                </template>
              </td>
              <!-- Actions cell -->
              <td class="actions-cell">
                <button @click="handleEdit(row)" class="btn-edit">Edit</button>
                <button @click="handleDelete(row)" class="btn-delete">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Pagination Controls -->
    <div class="ms-table-pagination" v-if="enablePagination">
      <div class="pagination-records">
        Tong: <span class="totalRecords">{{ total }}</span> ban ghi
      </div>
      <div class="d-flex justify-center items-center gap-2">
        <div class="pagination-control-top">
          <label for="pageSizeSelect">Số bản ghi/trang:</label>
          <select 
            id="pageSizeSelect" 
            :value="pageSize"
            class="page-size-select"
            @change="handlePageSizeChange"
          >
            <option :value="15">15</option>
            <option :value="25">25</option>
            <option :value="50">50</option>
          </select>
        </div>
        <div class="pagination-info">
          <span>{{ paginationInfo }}</span>
        </div>
        <div class="pagination-controls">
          <button 
            class="pagination-btn"
            :disabled="currentPage === 1"
            @click="goToPage(currentPage - 1)"
          >
            &lt;
          </button>
          <button 
            class="pagination-btn"
            :disabled="currentPage === totalPages"
            @click="goToPage(currentPage + 1)"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { formatNumber, formatDate, formatText } from '@/utils/formatter';

//#region Props
const props = defineProps({
  fields: {
    type: Array,
    required: true,
    validator: (value) => {
      return value.every(field => {
        const validTypes = ['text', 'number', 'date', 'custom'];
        return field.key && 
               field.label && 
               validTypes.includes(field.type || 'text');
      });
    }
  },
  rows: {
    type: Array,
    required: true
  },
  enablePagination: {
    type: Boolean,
    default: false
  },
  total: {
    type: Number,
    default: 0
  },
  currentPage: {
    type: Number,
    default: 1
  },
  pageSize: {
    type: Number,
    default: 15
  }
});

const emit = defineEmits(['edit', 'delete', 'page-change', 'page-size-change']);


/**
 * Hàm định dạng giá trị dựa trên kiểu
 * @param value 
 * @param type 
 * @returns 
 * 
 */
const handleFormat = (value, type) => {
  switch (type) {
    case 'number':
      return formatNumber(value);
    case 'date':
      return formatDate(value);
    case 'text':
      return formatText(value);
    default:
      return formatText(value);
  }
};

/**
 * Hàm xử lý sửa bản ghi
 * @param row 
 * 
 */
const handleEdit = (row) => {
  emit('edit', row);
};

/**
 * Hàm xử lý xóa bản ghi
 * @param row 
 * 
 */
const handleDelete = (row) => {
  emit('delete', row);
};

//#region Pagination
// Computed: Tính toán dữ liệu phân trang
const paginatedRows = computed(() => {
  if (!props.enablePagination) {
    return props.rows;
  }
  const start = (props.currentPage - 1) * props.pageSize;
  const end = start + props.pageSize;
  return props.rows.slice(start, end);
});

// Computed: Tổng số trang
const totalPages = computed(() => {
  if (!props.enablePagination) return 1;
  return Math.ceil(props.total / props.pageSize);
});

// Computed: Thông tin pagination
const paginationInfo = computed(() => {
  if (!props.enablePagination) return '';
  const start = (props.currentPage - 1) * props.pageSize + 1;
  const end = Math.min(props.currentPage * props.pageSize, props.total);
  return `${start} - ${end} bản ghi`;
});

// Hàm chuyển trang
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    emit('page-change', page);
  }
};

// Hàm xử lý thay đổi page size
const handlePageSizeChange = (event) => {
  const newPageSize = parseInt(event.target.value, 15);
  emit('page-size-change', newPageSize);
};
//#endregion
</script>

<style scoped>
/* Table container */
.ms-table-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}

/* Table wrapper */
.ms-table-wrapper {
  background-color: #fff;
  /* border: 1px solid var(--border-color-light); */
  border-radius: 6px;
  width: 100%;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}


/* Scroll wrapper - MỘT scroll container duy nhất cho cả header và body */
.ms-table-scroll-wrapper {
  max-height: 600px;
  overflow-x: auto;
  overflow-y: auto;
  min-height: 0;
}

/* Custom scrollbar styling */
.ms-table-scroll-wrapper::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.ms-table-scroll-wrapper::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.ms-table-scroll-wrapper::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

.ms-table-scroll-wrapper::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* Table */
.ms-table {
  width: 100%;
  min-width: 1200px;
  border-collapse: collapse;
  table-layout: auto;
}

/* Header - Sticky khi scroll Y, scroll X cùng với body */
.ms-table-header-sticky {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #fff;
}

.ms-table th {
  text-align: left;
  padding: 12px;
  background-color: #f9fafb;
  font-weight: 600;
  border-bottom: 2px solid var(--background-main-color);
  white-space: nowrap;
  min-width: 150px;
}

.ms-table td {
  padding: 12px;
  border-bottom: 1px solid #eee;
  white-space: nowrap; 
  min-width: 150px;
}

.ms-table tbody tr:hover {
  background-color: #E1EEFF;
}

/* Edit button - chỉ hiện khi hover vào row */
.btn-edit,
.btn-delete {
  display: none;
  background: none;
  border: none;
  color: var(--text-color-primary);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.2s;
  font-size: 14px;
  margin-right: 8px;
}

.btn-delete {
  color: #f44336;
}

/* Hiện button khi hover vào row */
.ms-table tbody tr:hover .btn-edit,
.ms-table tbody tr:hover .btn-delete {
  display: inline-block;
}

.btn-edit:hover {
  background-color: rgba(38, 128, 235, 0.1);
}

.btn-delete:hover {
  background-color: rgba(244, 67, 54, 0.1);
}

/* Actions cell - sticky ở cuối khi scroll ngang */
.actions-cell {
  position: sticky;
  right: 0;
  background-color: inherit;
  width: auto;
  text-align: center;
  z-index: 100;
  min-width: 120px;
}

.ms-table tbody tr:hover .actions-cell {
  background-color: #E1EEFF;
}

/* Actions header - sticky ở góc trên bên phải */
.actions-header {
  position: sticky;
  right: 0;
  background-color: #f9fafb;
  width: auto;
  z-index: 11;
  min-width: 120px;
}

/* Pagination */
.ms-table-pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
}

.pagination-records {
  font-size: 14px;
  color: var(--text-color-gray);
}

.pagination-records .totalRecords {
  font-weight: 600;
  color: #333;
}

.pagination-control-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pagination-control-top label {
  font-size: 14px;
  color: var(--text-color-gray);
  white-space: nowrap;
}

.page-size-select {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: var(--background-white);
  cursor: pointer;
  font-size: 14px;
  min-width: 60px;
}

.page-size-select:focus {
  outline: none;
  border-color: #007bff;
}

.pagination-info {
  flex: 1;
  text-align: center;
  font-size: 14px;
  color: var(--text-color-gray);
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pagination-btn {
  padding: 6px 12px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  background-color: var(--background-white);
  color: var(--text-color-gray-dark);
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
  min-width: 36px;
}

.pagination-btn:hover:not(:disabled) {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination-page-info {
  font-size: 14px;
  color: var(--text-color-gray-dark);
  min-width: 100px;
  text-align: center;
}

/* Giữ CSS cũ nếu cần */
.btn-filter:hover {
  border-color: 2px solid var(--primary-color);
  background-color: #e2efff;
}
.btn-filter:hover .icon {
  background-color: var(--primary-color);
}
</style>
