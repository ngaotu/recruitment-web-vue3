<template>
  <header class="header w-100 d-flex justify-between items-center p-1">
    <!-- header-left -->
    <div class="header-left d-flex items-center justify-between gap-1">
      <div class="icon icon-menu cursor-pointer"></div>
      <div class="icon-infor"></div>
      <span class="text-bold cursor-pointer mx-1">Tuyển dụng</span>
      <!--  Header search with icon -->
      <div class="header-search d-flex items-center justify-between flex-1">
        <div class="icon icon-search"></div>
        <input
          class="search-input flex-1"
          type="text"
          placeholder="Tim kiem tin tuyen dung, ung vien, nhan tai"
        />
      </div>
    </div>
    <!-- header-right -->
    <div class="header-right d-flex items-center justify-around">
      <div class="header-icon-wrapper d-flex items-center m-r-20">
        <div class="icon icon-website"></div>
        <p class="ms-1">Website tuyển dụng</p>
      </div>
      <div class="header-icon-wrapper m-r-12">
        <div class="icon-notification-version"></div>
      </div>
      <div class="header-icon-wrapper cart-item mr-2">
        <div class="icon-cart"></div>
        <span class="cart-count text-bold">1</span>
      </div>
      <div class="user-controlpanel d-flex items-center">
        <div class="user-controlpanel-item" type="MessageBox"></div>
        <div class="user-controlpanel-item" type="NotificationBox"></div>
        <div class="user-controlpanel-item" type="HelpMenu"></div>
        <div class="user-controlpanel-item" type="MoreMenu"></div>
        <div class="user-controlpanel-item" type="KnowledgeMenu"></div>
      </div>
    </div>
  </header>
</template>
<script setup>
import { ref } from "vue";
</script>

<style scoped>
.header-left {
  display: flex;
  width: 650px;
}
.header-left > span{

  font-size: 18px;
  font-weight: 700;
  color: var(--text-color-primary);
}
.header-search{
 margin-left: 8px;
 padding: 4px 16px;
 height: 35px;
 background-color: var(--background-main-color);
 border-radius: 4px;
}
.header-search .icon-search{
  margin-right: 8px;
}
.header-search .search-input{
  border: none;
  outline: none;
  background-color: transparent;
  font-size: 14px;
}
.header-search .search-input {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}


/* header right  */
.header-right-item p {
  font-size: 14px;
}

.header-icon-wrapper {
  position: relative;
  cursor: pointer;
}
.header-icon-wrapper:first-child:hover .icon{
  background-color: var(--hover-button-primary);
}
.header-icon-wrapper:first-child:hover p {
  color: var(--hover-button-primary);
}

.cart-item {
  font-size: 20px;
  color: var(--primary-color);
}

.cart-count {
  position: absolute;
  background-color: var(--badge-red);
  color: var(--text-color-white);
  font-size: 10px;
  height: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  padding: 2px 6px;
  top: -8px;
  right: -10px;

}
/* .user-controlpanel{

} */
.user-controlpanel-item{
  width: 32px;
  height: 32px;
  margin-right: 12px !important;
  margin-top: 0 !important;
  border-radius: 16px;
  background-position: center;
  background-size: 24px;
  background-repeat: no-repeat;
  cursor: pointer;
}
.user-controlpanel-item[type="NotificationBox"]{
  background: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+DQogIDxkZWZzPg0KICAgIDxjbGlwUGF0aCBpZD0iY2xpcC1wYXRoIj4NCiAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGVfMjIyMTUiIGRhdGEtbmFtZT0iUmVjdGFuZ2xlIDIyMjE1IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9IiNmZmYiLz4NCiAgICA8L2NsaXBQYXRoPg0KICA8L2RlZnM+DQogIDxnIGlkPSJHcm91cF80NjI4NyIgZGF0YS1uYW1lPSJHcm91cCA0NjI4NyIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAtcGF0aCkiPg0KICAgIDxwYXRoIGlkPSJQYXRoXzM2MjU3IiBkYXRhLW5hbWU9IlBhdGggMzYyNTciIGQ9Ik0xOCwxMS42VjkuM2E2LjE4NCw2LjE4NCwwLDAsMC01Ljg0Mi02LjI3NkE2LDYsMCwwLDAsNiw5LjAyNFYxMS42YzAsMi44MjgtMi41NzEsMy41MTQtMi41NzEsNS4xNDJDMy40MjksMTguMiw2Ljc3MSwxOS4zMSwxMiwxOS4zMXM4LjU3MS0xLjExNCw4LjU3MS0yLjU3MkMyMC41NzEsMTUuMTEsMTgsMTQuNDI0LDE4LDExLjZaIiBmaWxsPSJub25lIiBzdHJva2U9IiM2ZTczN2EiIHN0cm9rZS1saW5lY2FwPSJzcXVhcmUiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLXdpZHRoPSIyIi8+DQogICAgPHBhdGggaWQ9IlBhdGhfMzYyNTgiIGRhdGEtbmFtZT0iUGF0aCAzNjI1OCIgZD0iTTEyLDIxLjIyOHEtMS4yNSwwLTIuNS0uMDg3YTIuNjE4LDIuNjE4LDAsMCwwLDUsMFExMy4zMjUsMjEuMjI2LDEyLDIxLjIyOFoiIGZpbGw9IiM2ZTczN2EiLz4NCiAgPC9nPg0KPC9zdmc+DQo=);
  background-repeat: no-repeat;
  background-position: center;
}
.user-controlpanel-item[type="MessageBox"]{
  background: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDNDNy4wMjk0NCAzIDMgNy4wMjk0NSAzIDEyQzMgMTMuNzQ5OSAzLjQ5OTkyIDE1LjM4MjcgNC4zNjM5NiAxNi43NjQ1TDMgMjFMNy4yMzU0NSAxOS42MzZDOC42MTczIDIwLjUwMDEgMTAuMjUwMSAyMSAxMiAyMUMxNi45NzA2IDIxIDIxIDE2Ljk3MDYgMjEgMTJDMjEgNy4wMjk0NSAxNi45NzA2IDMgMTIgM1oiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl81MDI0XzM3MzY5KSIgc3Ryb2tlPSJ1cmwoI3BhaW50MV9saW5lYXJfNTAyNF8zNzM2OSkiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CjxwYXRoIGQ9Ik0xMy4wOTg2IDEyLjAwMDFDMTMuMDk4NiAxMi42MDY5IDEyLjYwNjggMTMuMDk4OCAxMiAxMy4wOTg4QzExLjM5MzIgMTMuMDk4OCAxMC45MDE0IDEyLjYwNjkgMTAuOTAxNCAxMi4wMDAxQzEwLjkwMTQgMTEuMzkzNCAxMS4zOTMyIDEwLjkwMTUgMTIgMTAuOTAxNUMxMi42MDY4IDEwLjkwMTUgMTMuMDk4NiAxMS4zOTM0IDEzLjA5ODYgMTIuMDAwMVoiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0xNy40OTMyIDEyLjAwMDFDMTcuNDkzMiAxMi42MDY5IDE3LjAwMTMgMTMuMDk4OCAxNi4zOTQ1IDEzLjA5ODhDMTUuNzg3OCAxMy4wOTg4IDE1LjI5NTkgMTIuNjA2OSAxNS4yOTU5IDEyLjAwMDFDMTUuMjk1OSAxMS4zOTM0IDE1Ljc4NzggMTAuOTAxNSAxNi4zOTQ1IDEwLjkwMTVDMTcuMDAxMyAxMC45MDE1IDE3LjQ5MzIgMTEuMzkzNCAxNy40OTMyIDEyLjAwMDFaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNOC43MDQxIDEyLjAwMDFDOC43MDQxIDEyLjYwNjkgOC4yMTIyMiAxMy4wOTg4IDcuNjA1NDcgMTMuMDk4OEM2Ljk5ODcyIDEzLjA5ODggNi41MDY4NCAxMi42MDY5IDYuNTA2ODQgMTIuMDAwMUM2LjUwNjg0IDExLjM5MzQgNi45OTg3MiAxMC45MDE1IDcuNjA1NDcgMTAuOTAxNUM4LjIxMjIyIDEwLjkwMTUgOC43MDQxIDExLjM5MzQgOC43MDQxIDEyLjAwMDFaIiBmaWxsPSJ3aGl0ZSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzUwMjRfMzczNjkiIHgxPSIxMiIgeTE9IjMiIHgyPSIxMiIgeTI9IjIxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiM1QjdDRkYiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjE0QkY1Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl81MDI0XzM3MzY5IiB4MT0iMTIiIHkxPSIzIiB4Mj0iMTIiIHkyPSIyMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjNUI3Q0ZGIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzIxNEJGNCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPgo=);
  background-repeat: no-repeat;
  background-position: center;
}
.user-controlpanel-item[type="HelpMenu"]{
  background: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+DQogIDxkZWZzPg0KICAgIDxjbGlwUGF0aCBpZD0iY2xpcC1wYXRoIj4NCiAgICAgIDxyZWN0IGlkPSJSZWN0YW5nbGVfMjgxNTkiIGRhdGEtbmFtZT0iUmVjdGFuZ2xlIDI4MTU5IiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ0IDc5KSIgZmlsbD0iI2ZmZiIvPg0KICAgIDwvY2xpcFBhdGg+DQogIDwvZGVmcz4NCiAgPGcgaWQ9Ikdyb3VwXzgyNzg0IiBkYXRhLW5hbWU9Ikdyb3VwIDgyNzg0IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNDY5OSAtMTcwKSI+DQogICAgPGcgaWQ9Ikdyb3VwXzgyNzc4IiBkYXRhLW5hbWU9Ikdyb3VwIDgyNzc4IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0NjU1IDkxKSIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAtcGF0aCkiPg0KICAgICAgPHBhdGggaWQ9IlBhdGhfODkwNjQiIGRhdGEtbmFtZT0iUGF0aCA4OTA2NCIgZD0iTTUzLjQsODguMzE1YTIuNjg1LDIuNjg1LDAsMCwxLDUuMjE4LjlDNTguNjEzLDkxLDU2LDkxLjksNTYsOTEuOXYuOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNmU3MzdhIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS44Ii8+DQogICAgICA8cGF0aCBpZD0iUGF0aF84OTA2NSIgZGF0YS1uYW1lPSJQYXRoIDg5MDY1IiBkPSJNNTYsMTAwYTksOSwwLDEsMC05LTlBOSw5LDAsMCwwLDU2LDEwMFoiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZlNzM3YSIgc3Ryb2tlLWxpbmVjYXA9InNxdWFyZSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9IjIiLz4NCiAgICAgIDxwYXRoIGlkPSJQYXRoXzg5MDY2IiBkYXRhLW5hbWU9IlBhdGggODkwNjYiIGQ9Ik01Niw5N2ExLDEsMCwxLDAtMS0xQTEsMSwwLDAsMCw1Niw5N1oiIGZpbGw9IiM2ZTczN2EiLz4NCiAgICA8L2c+DQogIDwvZz4NCjwvc3ZnPg0K);
  background-repeat: no-repeat;
  background-position: center;
}
.user-controlpanel-item[type="KnowledgeMenu"]{
  background: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGQ9Ik0zIDEwVjIxIiBzdHJva2U9IiNGRkFBMkIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+DQo8cGF0aCBkPSJNMyAxMEMzLjA2NjY3IDkuNjY2NjcgMy41NiA5IDUgOSIgc3Ryb2tlPSIjRkZBQTJCIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPg0KPHBhdGggZD0iTTIxIDEwQzIwLjkzMzMgOS42NjY2NyAyMC40NCA5IDE5IDkiIHN0cm9rZT0iI0ZGQUEyQiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4NCjxwYXRoIGQ9Ik0yMSAxMFYyMSIgc3Ryb2tlPSIjRkZBQTJCIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPg0KPHBhdGggZD0iTTMgMjFDNC4zNjgxNyAyMC4yMSA1LjkyMDE3IDE5Ljc5NDIgNy41IDE5Ljc5NDJDOS4wNzk4MyAxOS43OTQyIDEwLjYzMTggMjAuMjEgMTIgMjFDMTMuMzY4MiAyMC4yMSAxNC45MjAyIDE5Ljc5NDIgMTYuNSAxOS43OTQyQzE4LjA3OTggMTkuNzk0MiAxOS42MzE4IDIwLjIxIDIxIDIxIiBzdHJva2U9IiNGRkFBMkIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+DQo8cGF0aCBkPSJNOS42IDEyLjA3MTRDOC45MjgzOCAxMS41NzY3IDguNDMyMjcgMTAuODg3IDguMTgxOTUgMTAuMDk5OUM3LjkzMTYzIDkuMzEyOTEgNy45Mzk3OCA4LjQ2ODQ3IDguMjA1MjYgNy42ODYyNUM4LjQ3MDc1IDYuOTA0MDIgOC45ODAxIDYuMjIzNjYgOS42NjExNiA1Ljc0MTU1QzEwLjM0MjIgNS4yNTk0MyAxMS4xNjA1IDUgMTIgNUMxMi44Mzk1IDUgMTMuNjU3OCA1LjI1OTQzIDE0LjMzODggNS43NDE1NUMxNS4wMTk5IDYuMjIzNjYgMTUuNTI5MyA2LjkwNDAyIDE1Ljc5NDcgNy42ODYyNUMxNi4wNjAyIDguNDY4NDcgMTYuMDY4NCA5LjMxMjkxIDE1LjgxODEgMTAuMDk5OUMxNS41Njc3IDEwLjg4NyAxNS4wNzE2IDExLjU3NjcgMTQuNCAxMi4wNzE0QzE0LjA4NzcgMTIuMzc1MSAxMy44NTI1IDEyLjc0NjcgMTMuNzEzNSAxMy4xNTYyQzEzLjU3NDUgMTMuNTY1NyAxMy41MzU2IDE0LjAwMTYgMTMuNiAxNC40Mjg2QzEzLjYgMTQuODQ1MyAxMy40MzE0IDE1LjI0NSAxMy4xMzE0IDE1LjUzOTdDMTIuODMxMyAxNS44MzQ0IDEyLjQyNDMgMTYgMTIgMTZDMTEuNTc1NyAxNiAxMS4xNjg3IDE1LjgzNDQgMTAuODY4NiAxNS41Mzk3QzEwLjU2ODYgMTUuMjQ1IDEwLjQgMTQuODQ1MyAxMC40IDE0LjQyODZDMTAuNDY0NCAxNC4wMDE2IDEwLjQyNTUgMTMuNTY1NyAxMC4yODY1IDEzLjE1NjJDMTAuMTQ3NSAxMi43NDY3IDkuOTEyMzUgMTIuMzc1MSA5LjYgMTIuMDcxNFoiIHN0cm9rZT0iI0ZGQUEyQiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4NCjxwYXRoIGQ9Ik0xMC4xNjAyIDEyLjg1NzJIMTMuODQwMiIgc3Ryb2tlPSIjRkZBQTJCIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+DQo8cGF0aCBkPSJNMTIgMkwxMiAxIiBzdHJva2U9IiNGRkFBMkIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+DQo8cGF0aCBkPSJNNyA0TDYuMDQ0OTkgMy43MDM0NCIgc3Ryb2tlPSIjRkZBQTJCIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPg0KPHBhdGggZD0iTTE2Ljk5OTggNEwxNy45NTQ4IDMuNzAzNDQiIHN0cm9rZT0iI0ZGQUEyQiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4NCjwvc3ZnPg0K);
  background-repeat: no-repeat;
  background-position: center;
}
.user-controlpanel-item[type="MoreMenu"]{
  background: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHhtbG5zOnhsaW5rPSdodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rJyB3aWR0aD0nMjQnIGhlaWdodD0nMjQnIHZpZXdCb3g9JzAgMCAyNCAyNCc+PGRlZnM+PGNsaXBQYXRoIGlkPSdhJz48cmVjdCB3aWR0aD0nMjQnIGhlaWdodD0nMjQnIGZpbGw9JyNmZmYnLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBjbGlwLXBhdGg9J3VybCgjYSknPjxwYXRoIGQ9J00xMiwyMWE5LDksMCwxLDAtOS05QTksOSwwLDAsMCwxMiwyMVonIGZpbGw9J25vbmUnIHN0cm9rZT0nIzZlNzM3YScgc3Ryb2tlLWxpbmVjYXA9J3JvdW5kJyBzdHJva2UtbGluZWpvaW49J3JvdW5kJyBzdHJva2Utd2lkdGg9JzInLz48cGF0aCBkPSdNMTIsMTJ2LjAxJyBmaWxsPSdub25lJyBzdHJva2U9JyM2ZTczN2EnIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCcgc3Ryb2tlLXdpZHRoPScyJy8+PHBhdGggZD0nTTgsMTJ2LjAxJyBmaWxsPSdub25lJyBzdHJva2U9JyM2ZTczN2EnIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgc3Ryb2tlLWxpbmVqb2luPSdyb3VuZCcgc3Ryb2tlLXdpZHRoPScyJy8+PHBhdGggZD0nTTE2LDEydi4wMScgZmlsbD0nbm9uZScgc3Ryb2tlPScjNmU3MzdhJyBzdHJva2UtbGluZWNhcD0ncm91bmQnIHN0cm9rZS1saW5lam9pbj0ncm91bmQnIHN0cm9rZS13aWR0aD0nMicvPjwvZz48L3N2Zz4=);
  background-repeat: no-repeat;
  background-position: center;
}
</style>
