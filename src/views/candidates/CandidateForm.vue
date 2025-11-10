<template>
  <!-- Form  -->
  <form
    id="candidateForm"
    class="candidate-form d-flex gap-2"
    method="post"
    enctype="multipart/form-data"
    @submit.prevent="emitSubmit"
  >
    <div class="form-header">
        <h3>{{ isEdit ? "Sửa ứng viên" : "Thêm ứng viên" }}</h3>
        <MsButton native-type="button" class="form-close" @click="emit('closeForm')">×</MsButton>
    </div>

    <div class="form-body" ref="formBody">
      <div class="form-avatar" @click="uploadAvatar">
        <div class="form-group avatar-group">
          <label>Ảnh</label>
          <div class="avatar-upload">
            <i class="fas fa-camera"></i>
            <input
              ref="avatarInput"
              type="file"
              name="avatar"
              id="avatar-input"
              accept="image/*"
              hidden
            />
          </div>
        </div>
      </div>

      <div class="form-list">
      <div class="form-row single">
        <div class="form-group flex-1">
          <MsInput 
          ref="nameInput"
            v-model="candidateName"
            label="Họ và tên"
            placeholder="Họ và tên"
            :required="true"
            :errorMessage=" errors.candidateName||''"
            :autofocus="true"
          />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <MsDatePicker
            v-model="birthday"
            label="Ngày sinh"
            placeholder="dd/MM/yyyy"
            :max-date="new Date()"
            :error-message="errors.birthday || ''"
          />
        </div>
        <div class="form-group">
          <MsSelect
            v-model="gender"
            label="Giới tính"
            placeholder="Chọn giới tính"
            :options="genderOptions"
            :error-message="errors.gender || ''"
          />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <MsSelect
            v-model="areaName"
            label="Khu vực"
            placeholder="Chọn giá trị"
            :options="areaOptions"
            :error-message="errors.areaName || ''"
          />
        </div>
        <div class="form-group">
          <MsInput
            v-model="mobile"
            type="tel"
            label="Số điện thoại"
            placeholder="Nhập số điện thoại"
            :error-message="errors.mobile || ''"
          />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <MsInput
            v-model="email"
            type="email"
            label="Email"
            placeholder="Nhập Email"
            :error-message="errors.email || ''"
          />
        </div>
        <div class="form-group">
          <MsInput
            v-model="address"
            label="Địa chỉ"
            placeholder="Nhập địa chỉ"
            :error-message="errors.address || ''"
          />
        </div>
      </div>

      <!-- Học vấn -->
      <div class="section-title">HỌC VẤN</div>

      <div class="form-row single">
        <div class="form-group">
          <label>Trình độ học vấn</label>
          <div class="input-with-buttons">
            <MsInput
              v-model="educationDegreeName"
              placeholder="Nhập trình độ đào tạo"
              :error-message="errors.educationDegreeName || ''"
            />
            <MsButton class="btn-dropdown" native-type="button">
              <i class="fas fa-chevron-down"></i>
            </MsButton>
          </div>
        </div>
      </div>
      <div class="form-row single">
        <div class="form-group">
          <label>Nơi đào tạo</label>
          <div class="input-with-buttons">
            <MsInput
              v-model="educationPlaceName"
              placeholder="Nhập nơi đào tạo"
              :error-message="errors.educationPlaceName || ''"
            />
            <MsButton native-type="button" class="btn-dropdown">
              <i class="fas fa-chevron-down"></i>
            </MsButton>
          </div>
        </div>
      </div>
      <div class="form-row single">
        <div class="form-group">
          <label>Chuyên ngành</label>
          <div class="input-with-buttons">
            <MsInput
              v-model="educationMajorName"
              placeholder="Nhập chuyên ngành"
              :error-message="educationMajorName || ''"
            />
            <MsButton native-type="button" class="btn-dropdown">
              <i class="fas fa-chevron-down"></i>
            </MsButton>
          </div>
        </div>
      </div>

        <MsButton native-type="button" class="btn-add-education">+ Thêm học vấn</MsButton>

        <!-- Thông tin tuyển dụng -->
        <div class="form-row">
          <div class="form-group">
            <MsDatePicker
              v-model="applyDate"
              label="Ngày ứng tuyển"
              :required="true"
              :error-message="errors.applyDate || ''"
              :max-date="new Date()"
            />
          </div>
          <div class="form-group">
            <MsInput
              v-model="channelName"
              label="Nguồn ứng viên"
              placeholder="Nguồn ứng viên"
              :error-message="errors.channelName || ''"
            />
          </div>
        </div>

      <div class="form-row">
        <div class="form-group">
          <MsSelect
            v-model="collaboratorName"
            label="Nhân sự khai thác"
            placeholder="Chọn giá trị"
            :options="collaboratorOptions"
          />
        </div>
        <div class="form-group">
          <MsInput
            v-model="collaboratorName"
            label="Cộng tác viên"
            placeholder="Cộng tác viên"
          />
        </div>
      </div>

        <div class="form-row single">
          <div class="form-group">
            <label class="checkbox-inline">
              <input type="checkbox" name="quickAddReferrer" />
              Thêm nhanh người tham chiếu vào kho ứng viên
            </label>
          </div>
        </div>

        <MsButton native-type="button" class="btn-add-education">
          + Thêm người giới thiệu
        </MsButton>
        <div class="form-row single">
          <div class="form-group">
            <MsInput
              v-model="workPlaceRecent"
              label="Nơi làm việc gần đây"
              placeholder="Nhập nơi làm việc gần đây"
            />
          </div>
        </div>

        <!-- Kinh nghiệm làm việc -->
        <MsButton native-type="button" class="btn-add-education">
          + Thêm kinh nghiệm làm việc
        </MsButton>
        <div class="form-row single">
          <div class="form-group">
            <MsInput
              v-model="workPlaceName"
              label="Nơi làm việc"
              placeholder="Nhập nơi làm việc gần đây"
            />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <MsDatePicker
              v-model="startDate"
              label="Thời gian bắt đầu"
              :max-date="new Date()"
              :error-message="errors.startDate || ''"
            />
          </div>
          <div class="form-group">
            <MsDatePicker
              v-model="endDate"
              label="Thời gian kết thúc"
              :max-date="new Date()"
              :error-message="errors.endDate || ''"
            />
          </div>
        </div>

        <div class="form-row single">
          <div class="form-group">
            <MsInput
              v-model="position"
              label="Vị trí công việc"
              placeholder="Nhập vị trí công việc"
            />
          </div>
        </div>

        <div class="form-row single">
          <div class="form-group">
            <label>Mô tả công việc</label>
            <textarea
              name="description"
              rows="4"
              placeholder="Nhập mô tả công việc"
            ></textarea>
          </div>
        </div>
      </div>
    </div>

    <div class="form-actions">
      <MsButton btn-type="secondary" native-type="button" @click="emit('closeForm')">
        Hủy
      </MsButton>
      <MsButton btn-type="primary" native-type="submit">
        {{ submitLabel }}
      </MsButton>
    </div>
  </form>
</template>
<script setup>
import { ref, watch, nextTick, useTemplateRef } from "vue";
import MsButton from "@/components/MsButton/MsButton.vue";
import MsInput from "@/components/MsInput/MsInput.vue";
import MsDatePicker from "@/components/MsDatePicker/MsDatePicker.vue";
import MsSelect from "@/components/MsSelect/MsSelect.vue";
import { validateRequiredField, isEmail, isValid } from "@/utils/validator";
import {useForm, useField} from "vee-validate";
import { candidateSchema } from "@/utils/candidateValidator";
import { formatDate } from "@/utils/formatter";

const props = defineProps({
  candidate: {
    type: Object,
    default: null,
  },
  submitLabel: {
    type: String,
    default: "Lưu",
  },
  isOpen: {
    type: Boolean,
    default: false,
  },
  isEdit: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["closeForm", "submit"]);

const avatarInput = ref(null);
const nameInput = useTemplateRef('nameInput');
const formBody = useTemplateRef('formBody');



const { handleSubmit, errors, resetForm } = useForm({
  validationSchema: candidateSchema,
});
const { value: candidateName } = useField("candidateName");
const { value: birthday } = useField("birthday");
const { value: mobile } = useField("mobile");
const { value: email } = useField("email");
const { value: address } = useField("address");
const { value: educationDegreeName } = useField("educationDegreeName");
const { value: educationPlaceName } = useField("educationPlaceName");
const { value: educationMajorName } = useField("educationMajorName");
const { value: applyDate } = useField("applyDate");
const { value: channelName } = useField("channelName");
const { value: collaboratorName } = useField("collaboratorName");
const { value: workPlaceRecent } = useField("workPlaceRecent");
const { value: workPlaceName } = useField("workPlaceName");
const { value: startDate } = useField("startDate");
const { value: endDate } = useField("endDate");
const { value: gender } = useField("gender");
const { value: areaName } = useField("areaName");
const { value: description } = useField("description");
const { value: position } = useField("position");

// Options for MsSelect components
const genderOptions = [
  { label: 'Nam', value: '1' },
  { label: 'Nữ', value: '0' },
];

const areaOptions = [
  { label: 'Miền Bắc', value: '1' },
  { label: 'Miền Trung', value: '2' },
  { label: 'Miền Nam', value: '3' },
];

const collaboratorOptions = [
  { label: 'Đinh Nga QTHT', value: '1' },
];

// Helper function để convert ISO date string sang YYYY-MM-DD format cho date picker
const convertToDatePickerFormat = (dateValue) => {
  if (!dateValue) return null;
  
  // Nếu đã là string YYYY-MM-DD, trả về luôn
  if (typeof dateValue === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateValue)) {
    return dateValue.split('T')[0]; // Lấy phần date trước T nếu có time
  }
  
  // Parse date và convert sang YYYY-MM-DD
  const date = new Date(dateValue);
  if (isNaN(date.getTime())) return null;
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Populate form khi edit
watch([() => props.isOpen, () => props.isEdit, () => props.candidate], ([isOpen, isEdit, candidate]) => {
  if (isOpen && isEdit && candidate) {
    nextTick(() => {
      // Populate form fields với dữ liệu candidate
      candidateName.value = candidate.fullName|| candidate.CandidateName || '';
      mobile.value = candidate.mobile || candidate.Mobile || '';
      email.value = candidate.email || candidate.Email || '';
      address.value = candidate.address || candidate.Address || '';
      educationDegreeName.value = candidate.educationDegreeName || candidate.EducationDegreeName || '';
      educationPlaceName.value = candidate.educationPlaceName || candidate.EducationPlaceName || '';
      educationMajorName.value = candidate.educationMajorName || candidate.EducationMajorName || '';
      applyDate.value = convertToDatePickerFormat(candidate.applyDate || candidate.ApplyDate);
      channelName.value = candidate.channelName || candidate.ChannelName || '';
      collaboratorName.value = candidate.collaboratorName || candidate.CollaboratorName || '';
      workPlaceRecent.value = candidate.workPlaceRecent || candidate.WorkPlaceRecent || '';
      position.value = candidate.jobPositionName || candidate.JobPositionName || '';
      birthday.value = convertToDatePickerFormat(candidate.birthday || candidate.Birthday);
      areaName.value = candidate.areaName || candidate.AreaName || '';
      gender.value = candidate.gender || candidate.Gender || '';
      
      // Focus vào input đầu tiên
      if (nameInput.value) {
        nameInput.value.focus();
      }
    });
  } else if (!isOpen) {
    // Reset form khi đóng modal
    resetForm();
  }
}, { immediate: true });

// Hàm scroll đến trường lỗi đầu tiên
const scrollToFirstError = () => {
  nextTick(() => {
    if (!formBody.value) return;
    
    const errorMessages = formBody.value.querySelectorAll('.error-message');
    
    for (const errorMsg of errorMessages) {
      if (errorMsg.textContent && errorMsg.textContent.trim()) {
        const errorField = errorMsg.closest('.form-group') || 
                          errorMsg.closest('.input-group') || 
                          errorMsg.closest('.date-group');
        
        if (errorField) {
          errorField.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
          break;
        }
      }
    }
  });
};

const emitSubmit = handleSubmit(
  (values) => {
    console.log('Form values:', values);
    const formData = new FormData();
    Object.entries(values).forEach(([key, val]) => {
      // Chuyển đổi giá trị thành string, giữ nguyên null/undefined
      if (val !== null && val !== undefined) {
        // Xử lý Date object
        if (val instanceof Date) {
          formData.append(key, val.toISOString());
        } else {
          formData.append(key, String(val));
        }
      } else {
        // Vẫn thêm vào FormData với giá trị rỗng để có thể xóa field nếu cần
        formData.append(key, '');
      }
    });
    emit("submit", formData);
  },
  (errors) => {
    console.log('Validation errors:', errors);
    scrollToFirstError();
  }
);

</script>
<style scoped>
.candidate-form {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow: hidden;
}

.form-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color-light);
}

.form-header h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: var(--text-color-gray-dark);
}

.form-close {
  background: transparent;
  border: none;
  font-size: 26px;
  color: var(--text-color-gray);
  cursor: pointer;
  line-height: 1;
  padding: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
}

.form-close:hover,
.form-close:focus {
  color: var(--text-color-primary);
}

.form-body {
  display: flex;
  gap: 24px;
  align-items: flex-start;
  flex: 1;
  overflow-y: auto;
  /* min-height: 0;
  padding-right: 24px;
  margin-right: -24px; */
  padding-right: 24px;
  /* margin-right: -20px; */
  scrollbar-width: thin;
  scrollbar-color: #c1c1c1 #f1f1f1;
}

/* Custom scrollbar styling - giống job-table-container */
.form-body::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.form-body::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.form-body::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

.form-body::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.form-avatar {
  flex-shrink: 0;
}

.avatar-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.avatar-upload {
  width: 84px;
  height: 84px;
  border: 2px dashed var(--border-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.3s, color 0.3s;
  color: var(--text-color-gray);
}

.avatar-upload:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.avatar-upload i {
  font-size: 26px;
}

.form-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-row.single {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-bottom: 16px;
  max-width: 100%;
}

.form-group {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.form-group.flex-1 {
  flex: 1;
  min-width: 0;
}

.form-group label {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: var(--text-color-gray-dark);
}

.required {
  color: var(--error-color);
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 10px 12px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s;
  font-family: inherit;
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--primary-color);
}

/* Error states */
.form-group input.error,
.form-group select.error,
.form-group textarea.error {
  border-color: var(--error-color);
  box-shadow: 0 0 0 2px rgba(220, 53, 69, 0.1);
}

.error-message {
  color: var(--error-color);
  font-size: 12px;
  margin-top: 4px;
  display: block;
}

/* Avatar Group */
.avatar-group {
  align-items: center;
}

.avatar-upload {
  width: 80px;
  height: 80px;
  border: 2px solid var(--border-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.3s;
}

.avatar-upload:hover {
  border-color: var(--primary-color);
}

.btn-dropdown,
.btn-add-education {
  background-color: #f3f4f6;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  color: #6b7280;
  padding: 8px 12px;
}

.btn-add-education {
  background: transparent;
  border: none;
  color: var(--primary-color);
  justify-content: flex-start;
  padding: 0;
}

.btn-add-education:hover {
  text-decoration: underline;
}

.checkbox-inline {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
}

.input-with-button,
.input-with-buttons {
  display: flex;
  align-items: center;
  gap: 8px;
}

.input-with-button select,
.input-with-buttons .input-group {
  flex: 1;
  min-width: 0;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color-light);
  flex-shrink: 0;
}

.form-group select {
  height: 32px;
}
.section-title{
  font-weight: 700;
}

</style>
