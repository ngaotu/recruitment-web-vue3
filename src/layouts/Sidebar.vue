<template>
  <div
    class="sidebar h-100 d-flex flex-column"
    :class="{ collapsed: isCollapsed }"
  >
    <!-- Sidebar Menu -->
    <div class="sidebar-container">
      <div class="sidebar-menu">
        <div class="menu-item">
          <i class="fas fa-briefcase"></i>
          <span>Tin tuyển dụng</span>
        </div>
        <div class="menu-item active">
          <i class="fas fa-user-friends"></i>
          <span>Ứng viên</span>
        </div>
        <div class="menu-item">
          <i class="far fa-calendar-alt"></i>
          <span>Lịch</span>
        </div>
        <div class="menu-item">
          <i class="fas fa-folder-open"></i>
          <span>Kho tiềm năng</span>
        </div>
        <div class="menu-item">
          <i class="fas fa-chart-line"></i>
          <span>Chiến dịch tuyển dụng</span>
        </div>
        <div class="menu-item">
          <i class="fas fa-tasks"></i>
          <span>Công việc</span>
        </div>
        <div class="menu-item">
          <i class="fas fa-envelope"></i>
          <span>aiMarketing</span>
        </div>
        <div class="menu-item">
          <i class="fas fa-comments"></i>
          <span>Trao đổi với ứng viên</span>
        </div>
        <div class="menu-item">
          <i class="fas fa-chart-bar"></i>
          <span>Báo cáo</span>
        </div>
        <div class="menu-item">
          <i class="fas fa-cog"></i>
          <span>Thiết lập</span>
        </div>
      </div>
      <!-- Sidebar Footer -->
      <div class="sidebar-footer">
        <BaseButton btn-type="collapse" @click="toggleSidebar">
          <i v-if="isCollapsed" class="fa-solid fa-arrow-left"></i>
          <i v-else class="fa-solid fa-arrow-right"></i>
          <span v-if="!isCollapsed" class="sidebar-footer-text">Thu gọn</span>
        </BaseButton>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from "vue";
import BaseButton from "@/components/MsButton/MsButton.vue";

const isCollapsed = ref(false);
/**
 * Toggle sidebar function
 *
 */
const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value;
};
</script>
<style scoped>
/* SIDEBAR */
.sidebar {
  width: 250px;
  color: var(--text-color-white);
  transition: width 0.3s ease;
  background-position: bottom;
  background-repeat: no-repeat;
  background-size: cover;
  height: 100%;
  /* overflow: hidden; */
  background-image: url(https://amisplatform.misacdn.net/apps/recruit/event-sidebar.1a602823bdf63dc5.svg);
}
.sidebar-container {
  background: rgba(0, 0, 0, 0.3);
  padding-top: 32px;
  padding-bottom: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.menu-item {
  margin: 12px;
  font-size: 14px;
  font-weight: 700;
}
.menu-item span {
  font-weight: 700;
}
/* Sidebar collapsed state */
.sidebar.collapsed {
  width: 70px;
}

.sidebar.collapsed .menu-item span {
  display: none;
}

.sidebar.collapsed .menu-item {
  justify-content: center;
  padding: 12px 0;
}

/* .sidebar.collapsed .sidebar-footer {
  
} */

.sidebar.collapsed .btn-collapse {
  height: 40px;
  border-radius: 4px;

  padding: 8px;
}

.sidebar-menu {
  padding: 16px 0;
}

.menu-item {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.menu-item.active {
  background-color: #1989e6;
}

.menu-item span {
  transition: opacity 0.2s ease;
  white-space: nowrap;
}

.menu-icon {
  font-size: 20px;
  flex-shrink: 0;
}

.sidebar-footer {
  margin-top: auto;
  padding: 16px;
}
</style>
