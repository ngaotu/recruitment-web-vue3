<template>
  <div class="container d-flex flex-column">
    <TheHeader />
    <main class="main d-flex flex-row flex-1">
      <Sidebar />
      <div class="main-content d-flex flex-column h-100 flex-1 p-2">
        <div
          class="content-header w-100 d-flex justify-between items-center mb-2"
        >
          <p class="text-bold title-left">Ứng Viên</p>
          <div class="d-flex gap-1">
            <BaseButton btn-type="primary" @click="openCandidateModal">
              <span class="fas fa-plus"></span>
              <span class="ms-1">Thêm ứng viên</span>
            </BaseButton>
          </div>
        </div>
        <!-- Filters -->
        <div class="candidates-table-wrapper flex-1 d-flex flex-column">
          <div class="filters d-flex items-center gap-1 justify-end mb-2">
            <div class="search-quick d-flex items-center gap-2">
              <span class="icon icon-search"></span>
              <input
                type="text"
                placeholder="Tìm kiếm nhanh trong danh sách"
                v-model="searchQuery"
              />
            </div>
            <div class="filters-group d-flex gap-1">
              <BaseButton btn-type="filter">
                <span class="icon icon-filter"></span>
              </BaseButton>
              <BaseButton btn-type="filter">
                <span class="icon icon-export"></span>
              </BaseButton>
              <BaseButton btn-type="filter">
                <span class="icon icon-interactive-history"></span>
              </BaseButton>
              <BaseButton btn-type="filter">
                <span class="icon icon-setting"></span>
              </BaseButton>
            </div>
          </div>
          <MsTable
            class="flex-1"
            :fields="tableFields"
            :rows="allCandidates"
            :enablePagination="true"
            :total="allCandidates.length"
            :currentPage="currentPage"
            :pageSize="pageSize"
            @edit="handleEdit"
            @delete="handleDelete"
            @page-change="handlePageChange"
            @page-size-change="handlePageSizeChange"
          >
            <template #fullName="{row, value}">
              <div class="d-flex items-center gap-2">
                <div 
                  class="candidate-avatar"
                  :style="{ backgroundColor: row.avatarColor || '#9CA3AF' }"
                >
                  {{ getInitials(value) }}
                </div>
                <div class="d-flex flex-column">
                  <strong class="text-decoration">{{ value }}</strong>
                  <div v-if="row.isEmployee" style="color: green;">
                    <span class="icon icon-tick icon-tick-green"></span> Nhân viên
                  </div>
                </div>
              </div>
            </template>
            <template #offerStatus="{ value }">
              <span :class="['status-badge', `status-${value}`]">
                {{ getStatusLabel(value) }}
              </span>
            </template>
          </MsTable>
        </div>
      </div>
    </main>
    <MsModal v-model="showModal">
      <CandidateForm
        :is-edit="isEdit"
        :is-open="showModal"
        :candidate="selectedCandidate"
        @closeForm="closeModal"
        @submit="handleSubmit"
      />
    </MsModal>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, computed, nextTick } from "vue";
import TheHeader from "@/layouts/TheHeader.vue";
import Sidebar from "@/layouts/Sidebar.vue";
import CandidateForm from "@/views/candidates/CandidateForm.vue";
import MsModal from "@/components/MsModal/MsModal.vue";
import MsTable from "@/components/MsTable/MsTable.vue";
import BaseButton from "@/components/MsButton/MsButton.vue";
import { STATUS_LABEL } from "@/const/constant/status";
import MsInput from "@/components/MsInput/MsInput.vue";
import { isValid, isEmail } from "@/utils/validator";
import { createCandidate } from "@/services/createCandidate";
import { fetchCandidates } from "@/services/fetchCandidates";
import { formatDate } from "@/utils/formatter";
import { updateCandidate } from "@/services/updateCandidate";
import { useToastNotification } from "@/composables/useToast";

const showModal = ref(false);
const isEdit = ref(false);
const selectedCandidate = ref(null);
const searchQuery = ref("");
const { showSuccess, showError, showWarning } = useToastNotification();

const tableFields = [
  {
    key: "id",
    tableKey: "CandidateID",
    label: "ID",
    type: "number",
  },
  {
    key: "fullName",
    tableKey: "CandidateName",
    label: "Họ và tên",
    type: "custom",
  },
  {
    key: "mobile",
    tableKey: "Mobile",
    label: "Số điện thoại",
    type: "text",
  },
  {
    key: "email",
    tableKey: "Email",
    label: "Email",
    type: "text",
  },
  {
    key: "recruitmentCampaignNames",
    tableKey: "RecruitmentCampaignNames",
    label: "Chiến dịch tuyển dụng",
    type: "text",
  },
  {
    key: "jobPositionName",
    tableKey: "JobPositionName",
    label: "Vị trí ứng tuyển",
    type: "text",
  },
  {
    key: "recruitmentName",
    tableKey: "RecruitmentName",
    label: "Tên tuyển dụng",
    type: "text",
  },
  {
    key: "recruitmentRoundName",
    tableKey: "RecruitmentRoundName",
    label: "Vòng tuyển dụng",
    type: "text",
  },
  {
    key: "score",
    tableKey: "Score",
    label: "Điểm số",
    type: "number",
  },
  {
    key: "applyDate",
    tableKey: "ApplyDate",
    label: "Ngày ứng tuyển",
    type: "date",
  },
  {
    key: "channelName",
    tableKey: "ChannelName",
    label: "Nguồn ứng viên",
    type: "text",
  },
  {
    key: "educationDegreeName",
    tableKey: "EducationDegreeName",
    label: "Trình độ học vấn",
    type: "text",
  },
  {
    key: "educationPlaceName",
    tableKey: "EducationPlaceName",
    label: "Nơi đào tạo",
    type: "text",
  },
  {
    key: "educationMajorName",
    tableKey: "EducationMajorName",
    label: "Chuyên ngành",
    type: "text",
  },
  {
    key: "workPlaceRecent",
    tableKey: "WorkPlaceRecent",
    label: "Nơi làm việc gần đây",
    type: "text",
  },
  {
    key: "attractivePersonnel",
    tableKey: "AttractivePersonnel",
    label: "Nhân sự khai thác",
    type: "text",
  },
  {
    key: "organizationUnitName",
    tableKey: "OrganizationUnitName",
    label: "Đơn vị tổ chức",
    type: "text",
  },
  {
    key: "overall",
    tableKey: "Overall",
    label: "Tổng quan",
    type: "text",
  },
  {
    key: "areaName",
    tableKey: "AreaName",
    label: "Khu vực",
    type: "text",
  },
  {
    key: "presenterName",
    tableKey: "PresenterName",
    label: "Người giới thiệu",
    type: "text",
  },
  {
    key: "probationInfoStatus",
    tableKey: "ProbationInfoStatus",
    label: "Trạng thái thử việc",
    type: "text",
  },
  {
    key: "isTalentPoolDetail",
    tableKey: "IsTalentPoolDetail",
    label: "Chi tiết kho ứng viên",
    type: "number",
  },
  {
    key: "accountPortal",
    tableKey: "AccountPortal",
    label: "Tài khoản portal",
    type: "text",
  },
  {
    key: "tagInfos",
    tableKey: "TagInfos",
    label: "Thông tin tag",
    type: "text",
  },
  {
    key: "candidateStatusID",
    tableKey: "CandidateStatusID",
    label: "ID trạng thái",
    type: "number",
  },
  {
    key: "gender",
    tableKey: "Gender",
    label: "Giới tính",
    type: "text",
  },
  {
    key: "birthday",
    tableKey: "Birthday",
    label: "Ngày sinh",
    type: "date",
  },
  {
    key: "address",
    tableKey: "Address",
    label: "Địa chỉ",
    type: "text",
  },
  {
    key: "reasonRemoved",
    tableKey: "ReasonRemoved",
    label: "Lý do loại bỏ",
    type: "text",
  },
  {
    key: "collaboratorName",
    tableKey: "CollaboratorName",
    label: "Cộng tác viên",
    type: "text",
  },
  {
    key: "hireDate",
    tableKey: "HireDate",
    label: "Ngày tuyển dụng",
    type: "date",
  },
  {
    key: "offerStatus",
    tableKey: "OfferStatus",
    label: "Trạng thái offer",
    type: "text",
  },
  {
    key: "recruitmentChannelID",
    tableKey: "RecruitmentChannelID",
    label: "ID kênh tuyển dụng",
    type: "number",
  },
  {
    key: "candidateID",
    tableKey: "CandidateID",
    label: "ID",
    type: "number",
  },
  {
    key: "recruitmentID",
    tableKey: "RecruitmentID",
    label: "ID tuyển dụng",
    type: "number",
  },
  {
    key: "avatar",
    tableKey: "Avatar",
    label: "Ảnh đại diện",
    type: "text",
  },
  {
    key: "avatarColor",
    tableKey: "AvatarColor",
    label: "Màu avatar",
    type: "text",
  },
  {
    key: "active",
    tableKey: "Active",
    label: "Hoạt động",
    type: "number",
  },
  {
    key: "candidateStatusName",
    tableKey: "CandidateStatusName",
    label: "Tên trạng thái",
    type: "text",
  },
  {
    key: "isNew",
    tableKey: "IsNew",
    label: "Mới",
    type: "number",
  },
  {
    key: "isSelfUpdate",
    tableKey: "IsSelfUpdate",
    label: "Tự cập nhật",
    type: "number",
  },
  {
    key: "isNewProbationInfo",
    tableKey: "IsNewProbationInfo",
    label: "Thông tin thử việc mới",
    type: "number",
  },
  {
    key: "isSentProbationInfo",
    tableKey: "IsSentProbationInfo",
    label: "Đã gửi thông tin thử việc",
    type: "number",
  },
  {
    key: "recruitmentStatusReal",
    tableKey: "RecruitmentStatusReal",
    label: "Trạng thái tuyển dụng thực",
    type: "text",
  },
  {
    key: "recruitmentStatus",
    tableKey: "RecruitmentStatus",
    label: "Trạng thái tuyển dụng",
    type: "text",
  },
  {
    key: "isOutOfCapcity",
    tableKey: "IsOutOfCapcity",
    label: "Vượt quá công suất",
    type: "text",
  },
  {
    key: "birthdayFormat",
    tableKey: "BirthdayFormat",
    label: "Định dạng ngày sinh",
    type: "number",
  },
  {
    key: "monthOfBirthday",
    tableKey: "MonthOfBirthday",
    label: "Tháng sinh",
    type: "number",
  },
  {
    key: "yearOfBirthday",
    tableKey: "YearOfBirthday",
    label: "Năm sinh",
    type: "number",
  },
  {
    key: "isMultiNews",
    tableKey: "IsMultiNews",
    label: "Nhiều tin tức",
    type: "text",
  },
  {
    key: "isEmployee",
    tableKey: "IsEmployee",
    label: "Là nhân viên",
    type: "number",
  },
  {
    key: "customInforFields",
    tableKey: "CustomInforFields",
    label: "Trường thông tin tùy chỉnh",
    type: "text",
  },
  {
    key: "presenterOUID",
    tableKey: "PresenterOUID",
    label: "ID đơn vị người giới thiệu",
    type: "text"
  },
  {
    key: "presenterOUName",
    tableKey: "PresenterOUName",
    label: "Tên đơn vị người giới thiệu",
    type: "text",
  },
  {
    key: "candidateType",
    tableKey: "CandidateType",
    label: "Loại ứng viên",
    type: "number",
  },
  {
    key: "unreadEmailQuantity",
    tableKey: "UnreadEmailQuantity",
    label: "Số email chưa đọc",
    type: "number",
  },
  {
    key: "employeeBlackListIDs",
    tableKey: "EmployeeBlackListIDs",
    label: "ID danh sách đen nhân viên",
    type: "text",
  },
  {
    key: "recruitmentCampaignIDs",
    tableKey: "RecruitmentCampaignIDs",
    label: "ID chiến dịch tuyển dụng",
    type: "text",
  },
  {
    key: "candidateConvertID",
    tableKey: "CandidateConvertID",
    label: "ID chuyển đổi",
    type: "text",
  },
  {
    key: "sentPropose",
    tableKey: "SentPropose",
    label: "Đã gửi đề xuất",
    type: "text",
  },
  {
    key: "unreadCommentQuantity",
    tableKey: "UnreadCommentQuantity",
    label: "Số bình luận chưa đọc",
    type: "number",
  },
  {
    key: "statusTrain",
    tableKey: "StatusTrain",
    label: "Trạng thái đào tạo",
    type: "text",
  },
  {
    key: "isSendTrain",
    tableKey: "IsSendTrain",
    label: "Đã gửi đào tạo",
    type: "text",
  },
  {
    key: "proposeOfferStatus",
    tableKey: "ProposeOfferStatus",
    label: "Trạng thái đề xuất offer",
    type: "text",
  },
  {
    key: "isDuplicate",
    tableKey: "IsDuplicate",
    label: "Trùng lặp",
    type: "number",
  },
];


const allCandidates = ref([]); // Lưu toàn bộ dữ liệu

// Pagination state
const currentPage = ref(1);
const pageSize = ref(15);


const transformCandidate = (candidate) => {
  const transformed = {};
  
  tableFields.forEach(field => {
    if (field.tableKey && candidate[field.tableKey] !== undefined) {
      transformed[field.key] = candidate[field.tableKey];
    }
  });
  
  return transformed;
};

/**
 * Load danh sách ứng viên từ JSON
 */
const loadCandidates = async () => {
  try {
    const data = await fetchCandidates();
    console.log(data);
    allCandidates.value = data.map(transformCandidate);
    currentPage.value = 1; 
  } catch (error) {
    console.error('Error loading candidates:', error);
    allCandidates.value = [];
    showError("Không thể tải danh sách ứng viên. Vui lòng thử lại!");
  }
};


/**
 * Hàm xử lý thay đổi trang
 * @param page: number
 */
const handlePageChange = (page) => {
  currentPage.value = page;
};

/**
 * Hàm xử lý thay đổi page size
 * @param newPageSize 
 */
const handlePageSizeChange = (newPageSize) => {
  pageSize.value = newPageSize;
  currentPage.value = 1;
};

/* Load du lieu khi component mount */
onMounted(() => {
  loadCandidates();
});

const openCandidateModal = () => {
  selectedCandidate.value = null;
  isEdit.value = false;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  isEdit.value = false;
  selectedCandidate.value = null;
};

const handleEdit = (row) => {
  if (!isValid(row)) {
    showError("Có lỗi xảy ra, vui lòng thử lại!");
    return;
  }

  const candidate = allCandidates.value.find(candidate => candidate.id === row.id);
  if (candidate) {
    selectedCandidate.value = candidate;
    isEdit.value = true;
    showModal.value = true;
  } else {
    showError("Không tìm thấy dữ liệu ứng viên!");
  }
};

const handleDelete = (row) => {
  if (!isValid(row)) {
    showError("Có lỗi xảy ra, vui lòng thử lại!");
    return;
  }
  if (confirm(`Bạn có chắc chắn muốn xóa ứng viên "${row.fullName}"?`)) {
    const index = allCandidates.value.findIndex(
      (candidate) => candidate.id === row.id
    );
    if (index > -1) {
      allCandidates.value.splice(index, 1);
      // Điều chỉnh trang hiện tại nếu cần
      const totalPages = Math.ceil(allCandidates.value.length / pageSize.value);
      if (currentPage.value > totalPages && totalPages > 0) {
        currentPage.value = totalPages;
      }
      showSuccess("Đã xóa ứng viên thành công!");
    }
  }
};

/**

 * Hàm lấy initials từ tên
 * @param name: string
 * @returns: string
 */
const getInitials = (name) => {
  if (!name) return "";
  const words = name.trim().split(/\s+/);
  if (words.length === 0) return "";

  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }
  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
};


const getStatusLabel = (status) => {
  if (isValid(status)) {
  }
  return STATUS_LABEL(status);
};

const handleSubmit = async (formData) => {
  try {
    if (isEdit.value) {
      if (!selectedCandidate.value || !selectedCandidate.value.id) {
        showError("Không tìm thấy thông tin ứng viên cần cập nhật!");
        return;
      }
      await updateCandidate(selectedCandidate.value.id, formData);
      await loadCandidates();
      showSuccess("Cập nhật ứng viên thành công!");
      closeModal();
    } else {
      await createCandidate(formData);
      await loadCandidates();
      showSuccess("Thêm ứng viên thành công!");
      closeModal();
    }
  } catch (error) {
    console.error('Error submitting form:', error);
    showError(error.message || "Có lỗi xảy ra khi lưu ứng viên. Vui lòng thử lại!");
  }
};

// watch(searchQuery, (newValue) => {
//   console.log("searchQuery changed:", newValue);
// });
</script>

<style scoped>
.main-content {
  overflow-x: hidden;
  overflow-y: auto;
}

.content-header {
  position: relative;
  z-index: 10;
  margin-bottom: 20px;
}

.content-header .btn-primary:hover {
  filter: brightness(1.2);
}

.content-header .title-left {
  font-size: 20px;
}
/* Candidate Avatar */
.candidate-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 14px;
  flex-shrink: 0;
}

.candidates-table-wrapper {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px 0px;
  overflow: visible;
  min-height: 400px;
}


/* Status Badge */
.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
}

.status-pending {
  background-color: #fff3cd;
  color: #856404;
}

.status-interviewing {
  background-color: #cce5ff;
  color: #004085;
}

.status-accepted {
  background-color: #d4edda;
  color: #155724;
}

.status-rejected {
  background-color: #f8d7da;
  color: #721c24;
}

/* Filters */
.filters {
  margin-bottom: 16px;
}

.search-quick {
  padding: 8px 12px;
  border: 1px solid var(--border-color-light);
  border-radius: 6px;
  background-color: var(--background-white);
  min-width: 300px;
}

.search-quick input {
  border: none;
  outline: none;
  flex: 1;
  font-size: 14px;
}

.search-quick input::placeholder {
  color: var(--text-color-gray);
}
.search-quick:hover {
  border: 1px solid var(--primary-color);
}

.filters-group {
  display: flex;
  gap: 8px;
  padding-left: 20px;
  padding-right: 20px;
}

.btn-filter:hover {
  border-color: 2px solid var(--primary-color);
  background-color: #e2efff;
}

.btn-filter:hover .icon {
  background-color: var(--primary-color);
}
</style>
