<template>
  <a-drawer
    :visible="visible"
    :width="600"
    :footer="false"
    unmount-on-close
    @cancel="handleClose"
  >
    <template #title>
      <div class="drawer-title">
        <icon-lock />
        <span>Permission Details</span>
      </div>
    </template>

    <div class="permission-detail-drawer">
      <!-- 權限詳情頭部 -->
      <div class="permission-header">
        <div class="header-title">
          <icon-lock class="title-icon" />
          <div class="title-content">
            <h3>Permission Details</h3>
            <p class="node-name">{{ nodeName }}</p>
          </div>
        </div>
        <a-tag :color="nodeType === 'folder' ? 'arcoblue' : 'green'" size="large">
          {{ nodeType === 'folder' ? 'Folder' : 'File' }}
        </a-tag>
      </div>

      <!-- 加載狀態 -->
      <div v-if="loading" class="loading-section">
        <a-skeleton :animation="true">
          <a-skeleton-line :rows="5" />
        </a-skeleton>
        <div class="loading-text">Fetching Permissions...</div>
      </div>

      <!-- 錯誤狀態 -->
      <div v-else-if="error" class="error-section">
        <a-alert type="error" :title="'Failed to fetch permissions'" :content="error" />
        <a-button @click="loadPermissions" type="primary" class="retry-button">
          <icon-refresh />
          Retry
        </a-button>
      </div>

      <!-- 權限內容 -->
      <div v-else-if="permissions && permissions.data" class="permission-content">
        <!-- 權限統計概覽 -->
        <a-card class="stats-card" :bordered="false">
          <template #title>
            <div class="card-header">
              <icon-bar-chart />
              <span>Permission Statistics</span>
            </div>
          </template>
          <div class="permission-stats">
            <div class="stat-item">
              <div class="stat-icon user-stat">
                <icon-user />
              </div>
              <div class="stat-content">
                <div class="stat-number">{{ permissions.data.summary?.users_count || 0 }}</div>
                <div class="stat-label">Users</div>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon role-stat">
                <icon-user-group />
              </div>
              <div class="stat-content">
                <div class="stat-number">{{ permissions.data.summary?.roles_count || 0 }}</div>
                <div class="stat-label">Roles</div>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon company-stat">
                <icon-home />
              </div>
              <div class="stat-content">
                <div class="stat-number">{{ permissions.data.summary?.companies_count || 0 }}</div>
                <div class="stat-label">Companies</div>
              </div>
            </div>
          </div>
        </a-card>

        <!-- 用戶權限詳情 -->
        <a-card v-if="permissions.data.users && permissions.data.users.length > 0" class="users-card" :bordered="false">
          <template #title>
            <div class="card-header">
              <icon-user />
              <span>User Permissions ({{ permissions.data.users.length }})</span>
              <div class="header-actions">
                <a-input
                  v-model="userSearchText"
                  placeholder="Search users..."
                  size="small"
                  allow-clear
                  style="width: 200px;"
                >
                  <template #prefix>
                    <icon-search />
                  </template>
                </a-input>
              </div>
            </div>
          </template>

          <div class="users-list">
            <div
              v-for="user in filteredUsers"
              :key="user.subject_id"
              class="user-detail-item"
            >
              <div class="user-avatar">
                <a-avatar :size="40">
                  <icon-user />
                </a-avatar>
              </div>

              <div class="user-info">
                <div class="user-basic">
                  <div class="user-name">{{ user.name }}</div>
                  <div class="user-email">{{ user.email }}</div>
                </div>

                <div class="user-permissions">
                  <div class="permission-level">
                    <div class="permission-level-container">
                      <a-tag
                        :color="getPermissionLevelColor(user.permission_level)"
                        size="medium"
                        class="level-tag"
                      >
                        Level {{ user.permission_level }} - {{ user.permission_name }}
                      </a-tag>
                      <div class="permission-progress">
                        <a-progress
                          :percent="getPermissionLevelPercentage(user.permission_level)"
                          :show-text="false"
                          size="small"
                          :color="getPermissionLevelProgressColor(user.permission_level)"
                        />
                      </div>
                    </div>
                  </div>

                  <div class="permission-actions">
                    <div class="actions-label">Permission Actions:</div>
                    <div class="actions-list">
                      <a-tag
                        v-for="action in user.all_actions"
                        :key="action"
                        size="small"
                        :color="getActionColor(action)"
                        class="action-tag"
                      >
                        {{ translateAction(action) }}
                      </a-tag>
                    </div>
                  </div>
                </div>
              </div>

              <div class="user-actions">
                <a-tooltip content="Copy User Info">
                  <a-button size="small" shape="circle" @click="copyUserInfo(user)">
                    <icon-copy />
                  </a-button>
                </a-tooltip>
              </div>
            </div>
          </div>
        </a-card>

        <!-- 角色權限詳情 -->
        <a-card v-if="permissions.data.roles && permissions.data.roles.length > 0" class="roles-card" :bordered="false">
          <template #title>
            <div class="card-header">
              <icon-user-group />
              <span>Role Permissions ({{ permissions.data.roles.length }})</span>
            </div>
          </template>

          <div class="enhanced-roles-list">
            <div
              v-for="role in permissions.data.roles"
              :key="role.subject_id"
              class="enhanced-role-item"
            >
              <div class="role-header-enhanced" @click="toggleRoleExpansion(role.subject_id)">
                <div class="role-main-info">
                  <div class="role-icon-enhanced">
                    <icon-user-group :size="20" />
                  </div>
                  <div class="role-details">
                    <div class="role-name-enhanced">{{ role.name }}</div>
                    <div class="role-permission-level">
                      <div class="permission-level-container">
                        <a-tag
                          :color="getPermissionLevelColor(role.permission_level)"
                          size="small"
                        >
                          Level {{ role.permission_level }} - {{ role.permission_name }}
                        </a-tag>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="role-expand-controls">
                  <a-badge
                    :count="getRoleUserCount(role.name)"
                    :dot-style="{ background: '#165DFF' }"
                  >
                    <icon-user />
                  </a-badge>
                  <a-button
                    size="small"
                    type="text"
                    @click.stop="toggleRoleExpansion(role.subject_id)"
                  >
                    <icon-up v-if="expandedRoles.has(role.subject_id)" />
                    <icon-down v-else />
                  </a-button>
                </div>
              </div>

              <!-- 角色用戶展開區域 -->
              <div v-show="expandedRoles.has(role.subject_id)" class="role-users-expanded">
                <div class="users-section-header">
                  <icon-user />
                  <span>Users with this role ({{ getRoleUsers(role.name).length }})</span>
                </div>
                <div v-if="getRoleUsers(role.name).length > 0" class="expanded-users-grid">
                  <div
                    v-for="user in getRoleUsers(role.name)"
                    :key="user.user_id"
                    class="expanded-user-card"
                  >
                    <a-avatar :size="36">
                      <icon-user />
                    </a-avatar>
                    <div class="user-details-enhanced">
                      <div class="user-name-enhanced">{{ user.name }}</div>
                      <div class="user-email-enhanced">{{ user.email }}</div>
                      <div v-if="user.company_name" class="user-company-enhanced">{{ user.company_name }}</div>
                    </div>
                    <div class="user-status-enhanced">
                      <a-tag :color="getStatusColor(user.status)" size="small">
                        {{ user.status }}
                      </a-tag>
                    </div>
                  </div>
                </div>
                <a-empty v-else description="No users with this role" />
              </div>
            </div>
          </div>
        </a-card>

        <!-- 公司權限詳情 -->
        <a-card v-if="permissions.data.companies && permissions.data.companies.length > 0" class="companies-card" :bordered="false">
          <template #title>
            <div class="card-header">
              <icon-home />
              <span>Company Permissions ({{ permissions.data.companies.length }})</span>
            </div>
          </template>

          <div class="enhanced-companies-list">
            <div
              v-for="company in permissions.data.companies"
              :key="company.subject_id"
              class="enhanced-company-item"
            >
              <div class="company-header-enhanced" @click="toggleCompanyExpansion(company.subject_id)">
                <div class="company-main-info">
                  <div class="company-icon-enhanced">
                    <icon-home :size="20" />
                  </div>
                  <div class="company-details">
                    <div class="company-name-enhanced">{{ company.name }}</div>
                    <div class="company-permission-level">
                      <div class="permission-level-container">
                        <a-tag
                          :color="getPermissionLevelColor(company.permission_level)"
                          size="small"
                        >
                          Level {{ company.permission_level }} - {{ company.permission_name }}
                        </a-tag>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="company-expand-controls">
                  <a-badge
                    :count="getCompanyUserCount(company.name)"
                    :dot-style="{ background: '#00B42A' }"
                  >
                    <icon-user />
                  </a-badge>
                  <a-button
                    size="small"
                    type="text"
                    @click.stop="toggleCompanyExpansion(company.subject_id)"
                  >
                    <icon-up v-if="expandedCompanies.has(company.subject_id)" />
                    <icon-down v-else />
                  </a-button>
                </div>
              </div>

              <!-- 公司用戶展開區域 -->
              <div v-show="expandedCompanies.has(company.subject_id)" class="company-users-expanded">
                <div class="users-section-header">
                  <icon-user />
                  <span>Users in this company ({{ getCompanyUsers(company.name).length }})</span>
                </div>
                <div v-if="getCompanyUsers(company.name).length > 0" class="expanded-users-grid">
                  <div
                    v-for="user in getCompanyUsers(company.name)"
                    :key="user.user_id"
                    class="expanded-user-card company-user"
                  >
                    <a-avatar :size="36">
                      <icon-user />
                    </a-avatar>
                    <div class="user-details-enhanced">
                      <div class="user-name-enhanced">{{ user.name }}</div>
                      <div class="user-email-enhanced">{{ user.email }}</div>
                    </div>
                    <div class="user-status-enhanced">
                      <a-tag :color="getStatusColor(user.status)" size="small">
                        {{ user.status }}
                      </a-tag>
                    </div>
                  </div>
                </div>
                <a-empty v-else description="No users in this company" />
              </div>
            </div>
          </div>
        </a-card>

        <!-- 操作按鈕 -->
        <div class="action-buttons">
          <a-button type="primary" @click="exportPermissions">
            <icon-download />
            Export Permissions
          </a-button>
          <a-button @click="loadPermissions">
            <icon-refresh />
            Refresh Permissions
          </a-button>
        </div>
      </div>

      <!-- 無權限數據 -->
      <div v-else class="no-permissions">
        <a-empty description="No permissions data available" />
      </div>
    </div>
  </a-drawer>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { Message } from '@arco-design/web-vue';
import { getFolderPermissions, getRolesWithUsers, getCompaniesWithUsers } from '../../../api/permissionService';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  nodeId: {
    type: String,
    default: ''
  },
  nodeName: {
    type: String,
    default: ''
  },
  nodeType: {
    type: String,
    default: 'folder'
  }
});

const emit = defineEmits(['update:visible', 'close']);

// 狀態
const loading = ref(false);
const error = ref(null);
const permissions = ref(null);
const rolesData = ref([]);
const companiesData = ref([]);
const userSearchText = ref('');
const expandedRoles = ref(new Set());
const expandedCompanies = ref(new Set());

// 計算屬性 - 過濾用戶
const filteredUsers = computed(() => {
  if (!permissions.value?.data?.users) return [];

  let users = permissions.value.data.users;

  if (userSearchText.value) {
    const searchTerm = userSearchText.value.toLowerCase();
    users = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm)
    );
  }

  return users;
});

// 監聽 visible 變化，載入數據
watch(() => props.visible, (newVal) => {
  if (newVal && props.nodeId) {
    loadPermissions();
  }
});

// 載入權限數據
async function loadPermissions() {
  if (!props.nodeId) {
    error.value = 'Node ID is required';
    return;
  }

  loading.value = true;
  error.value = null;

  try {
    const [permResponse, rolesResponse, companiesResponse] = await Promise.all([
      getFolderPermissions(props.nodeId),
      getRolesWithUsers(),
      getCompaniesWithUsers()
    ]);

    console.log('Raw API response:', permResponse);

    // 處理權限數據結構
    if (permResponse.success && permResponse.data) {
      const permData = permResponse.data.permissions || permResponse.data;
      permissions.value = {
        data: {
          users: permData.users || [],
          roles: permData.roles || [],
          companies: permData.companies || [],
          summary: permData.summary || { users_count: 0, roles_count: 0, companies_count: 0 }
        }
      };
    } else {
      permissions.value = permResponse;
    }

    // 保存角色和公司數據
    if (rolesResponse.status === 'success') {
      rolesData.value = rolesResponse.data.roles || [];
    }
    if (companiesResponse.status === 'success') {
      companiesData.value = companiesResponse.data.companies || [];
    }

    console.log('Processed permissions:', permissions.value);
  } catch (err) {
    error.value = err.message || 'Failed to load permissions';
    console.error('Error loading permissions:', err);
  } finally {
    loading.value = false;
  }
}

// 切換角色展開狀態
function toggleRoleExpansion(roleId) {
  if (expandedRoles.value.has(roleId)) {
    expandedRoles.value.delete(roleId);
  } else {
    expandedRoles.value.add(roleId);
  }
  expandedRoles.value = new Set(expandedRoles.value);
}

// 切換公司展開狀態
function toggleCompanyExpansion(companyId) {
  if (expandedCompanies.value.has(companyId)) {
    expandedCompanies.value.delete(companyId);
  } else {
    expandedCompanies.value.add(companyId);
  }
  expandedCompanies.value = new Set(expandedCompanies.value);
}

// 獲取角色的用戶列表
function getRoleUsers(roleName) {
  const role = rolesData.value.find(r => r.name === roleName);
  return role?.users || [];
}

// 獲取公司的用戶列表
function getCompanyUsers(companyName) {
  const company = companiesData.value.find(c => c.name === companyName);
  return company?.users || [];
}

// 獲取角色用戶數量
function getRoleUserCount(roleName) {
  return getRoleUsers(roleName).length;
}

// 獲取公司用戶數量
function getCompanyUserCount(companyName) {
  return getCompanyUsers(companyName).length;
}

// 獲取權限級別顏色
function getPermissionLevelColor(level) {
  const colorMap = {
    1: 'gray',
    2: 'arcoblue',
    3: 'orangered',
    4: 'green',
    5: 'red',
    6: 'red'
  };
  return colorMap[level] || 'gray';
}

// 獲取權限級別百分比
function getPermissionLevelPercentage(level) {
  return Math.round((level / 6) * 100);
}

// 獲取權限級別進度條顏色
function getPermissionLevelProgressColor(level) {
  const colorMap = {
    1: '#909399',
    2: '#409EFF',
    3: '#E6A23C',
    4: '#67C23A',
    5: '#F56C6C',
    6: '#F56C6C'
  };
  return colorMap[level] || '#909399';
}

// 獲取操作顏色
function getActionColor(action) {
  const colorMap = {
    'VIEW': 'gray',
    'DOWNLOAD': 'arcoblue',
    'COLLABORATE': 'green',
    'PUBLISH_MARKUP': 'orangered',
    'PUBLISH': 'orangered',
    'EDIT': 'red',
    'CONTROL': 'red'
  };
  return colorMap[action] || 'gray';
}

// 翻譯操作
function translateAction(action) {
  const translations = {
    'VIEW': 'View',
    'DOWNLOAD': 'Download',
    'COLLABORATE': 'Collaborate',
    'PUBLISH_MARKUP': 'Markup',
    'PUBLISH': 'Upload',
    'EDIT': 'Edit',
    'CONTROL': 'Control'
  };
  return translations[action] || action;
}

// 獲取狀態顏色
function getStatusColor(status) {
  const colorMap = {
    'active': 'green',
    'inactive': 'gray',
    'pending': 'orange'
  };
  return colorMap[status?.toLowerCase()] || 'gray';
}

// 複製用戶信息
async function copyUserInfo(user) {
  const userInfo = `User: ${user.name}\nEmail: ${user.email}\nPermission Level: Level ${user.permission_level} - ${user.permission_name}\nPermission Actions: ${user.all_actions.map(translateAction).join(', ')}`;

  try {
    await navigator.clipboard.writeText(userInfo);
    Message.success('User information copied to clipboard');
  } catch (err) {
    console.error('Copy failed:', err);
    Message.error('Failed to copy user information');
  }
}

// 導出權限
function exportPermissions() {
  if (!permissions.value?.data) {
    Message.warning('No permission data available to export');
    return;
  }

  const dataStr = JSON.stringify(permissions.value.data, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;

  const fileName = `permissions_${props.nodeName.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.json`;
  link.setAttribute('download', fileName);

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);

  Message.success('Permission data exported successfully');
}

// 關閉抽屜
function handleClose() {
  emit('update:visible', false);
  emit('close');
}
</script>

<style scoped>
.drawer-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
}

.permission-detail-drawer {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 100%;
  overflow-y: auto;
}

/* 權限詳情頭部 */
.permission-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding-bottom: 20px;
  border-bottom: 2px solid #E4E7ED;
}

.header-title {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.title-icon {
  font-size: 32px;
  color: #E6A23C;
  margin-top: 4px;
}

.title-content h3 {
  margin: 0 0 4px 0;
  color: #303133;
  font-size: 20px;
}

.node-name {
  margin: 0;
  color: #909399;
  font-size: 14px;
  word-break: break-all;
}

/* 加載和錯誤狀態 */
.loading-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
}

.loading-text {
  text-align: center;
  color: #909399;
  font-size: 14px;
}

.error-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
}

.retry-button {
  align-self: center;
}

/* 卡片頭部 */
.permission-detail-drawer .card-header {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  width: 100% !important;
  justify-content: flex-start !important;
  text-align: left !important;
}

.permission-detail-drawer .header-actions {
  margin-left: auto !important;
  display: flex !important;
  align-items: center !important;
}

/* 權限統計 */
.stats-card {
  margin-bottom: 0;
}

.permission-stats {
  display: flex;
  justify-content: space-around;
  gap: 20px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #F8F9FA;
  border-radius: 8px;
  flex: 1;
  min-width: 0;
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.user-stat {
  background: #E3F2FD;
  color: #1976D2;
}

.role-stat {
  background: #E8F5E8;
  color: #388E3C;
}

.company-stat {
  background: #FFF3E0;
  color: #F57C00;
}

.stat-content {
  flex: 1;
  min-width: 0;
}

.stat-number {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
  line-height: 1;
}

.stat-label {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
}

/* 用戶列表 */
.users-card, .roles-card, .companies-card {
  margin-bottom: 0;
}

.users-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.user-detail-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  background: #FAFAFA;
  border-radius: 8px;
  border-left: 4px solid #409EFF;
  transition: all 0.2s ease;
}

.user-detail-item:hover {
  background: #F0F9FF;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-avatar {
  flex-shrink: 0;
}

.user-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-basic {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.user-email {
  font-size: 14px;
  color: #606266;
}

.user-company {
  font-size: 12px;
  color: #909399;
}

.user-permissions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.permission-level {
  display: flex;
  align-items: center;
}

.level-tag {
  font-weight: 600;
}

/* 權限級別容器和進度條樣式 */
.permission-level-container {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-start;
  width: 100%;
}

.permission-progress {
  width: 100%;
  margin-top: 2px;
}

.permission-progress-inline,
.permission-progress {
  width: 140px !important;
  margin-top: 4px !important;
}

/* 確保進度條在小空間內正常顯示 */
.permission-progress :deep(.arco-progress-line-bar) {
  padding-right: 0;
}

.permission-progress-inline :deep(.arco-progress-line-bar) {
  padding-right: 0;
}

.permission-progress :deep(.arco-progress-line-bar-bg) {
  border-radius: 2px;
}

.permission-progress-inline :deep(.arco-progress-line-bar-bg) {
  border-radius: 2px;
}

.permission-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.actions-label {
  font-size: 12px;
  color: #909399;
  font-weight: 500;
}

.actions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.action-tag {
  font-size: 11px;
}

.user-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
}

/* 角色和公司列表 */
.roles-list, .companies-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.role-detail-item, .company-detail-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  background: #F0F9FF;
  border-radius: 6px;
  border-left: 3px solid #67C23A;
}

.role-icon, .company-icon {
  color: #67C23A;
  flex-shrink: 0;
}

.role-info, .company-info {
  flex: 1;
  min-width: 0;
}

.role-name, .company-name {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.role-description, .company-description {
  font-size: 12px;
  color: #909399;
  margin-top: 2px;
}

.role-permission, .company-permission {
  flex-shrink: 0;
}

/* 分頁 */
.pagination-section {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #E4E7ED;
}

/* 增強的角色權限樣式 */
.enhanced-roles-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.enhanced-role-item {
  border: 1px solid #E4E7ED;
  border-radius: 8px;
  background: #FFFFFF;
  overflow: hidden;
  transition: all 0.3s ease;
}

.enhanced-role-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #67C23A;
}

.role-header-enhanced {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  cursor: pointer;
  background: linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%);
  border-bottom: 1px solid #E4E7ED;
  transition: all 0.2s ease;
}

.role-header-enhanced:hover {
  background: linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%);
}

.role-main-info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.role-icon-enhanced {
  color: #67C23A;
  flex-shrink: 0;
  padding: 8px;
  background: rgba(103, 194, 58, 0.1);
  border-radius: 50%;
}

.role-details {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.role-name-enhanced {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  line-height: 1.2;
}

.role-permission-level {
  display: flex;
  align-items: center;
}

.role-expand-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-count-indicator {
  display: flex;
  align-items: center;
}

.role-users-expanded {
  padding: 16px;
  background: #FAFBFC;
  border-top: 1px solid #F0F0F0;
}

.users-section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 13px;
  font-weight: 500;
  color: #606266;
  padding: 8px 12px;
  background: #F5F7FA;
  border-radius: 4px;
}

.expanded-users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

.expanded-user-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: #FFFFFF;
  border-radius: 6px;
  border: 1px solid #E4E7ED;
  transition: all 0.2s ease;
  min-height: 60px;
}

.expanded-user-card:hover {
  border-color: #409EFF;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.15);
  transform: translateY(-1px);
}

.expanded-user-card.company-user:hover {
  border-color: #F57C00;
  box-shadow: 0 2px 8px rgba(245, 124, 0, 0.15);
}

.user-avatar-enhanced {
  flex-shrink: 0;
}

.user-details-enhanced {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-name-enhanced {
  font-size: 13px;
  font-weight: 500;
  color: #303133;
  line-height: 1.2;
}

.user-email-enhanced {
  font-size: 11px;
  color: #909399;
  line-height: 1.2;
}

.user-company-enhanced,
.user-title-enhanced {
  font-size: 10px;
  color: #C0C4CC;
  line-height: 1.2;
}

.user-roles-enhanced {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  margin-top: 2px;
}

.role-mini-tag {
  font-size: 10px;
  height: 16px;
  line-height: 14px;
  padding: 0 4px;
}

.user-status-enhanced {
  flex-shrink: 0;
}

.no-role-users,
.no-company-users {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80px;
  color: #909399;
}

/* 增強的公司權限樣式 */
.enhanced-companies-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.enhanced-company-item {
  border: 1px solid #E4E7ED;
  border-radius: 8px;
  background: #FFFFFF;
  overflow: hidden;
  transition: all 0.3s ease;
}

.enhanced-company-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #F57C00;
}

.company-header-enhanced {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  cursor: pointer;
  background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 100%);
  border-bottom: 1px solid #E4E7ED;
  transition: all 0.2s ease;
}

.company-header-enhanced:hover {
  background: linear-gradient(135deg, #FFECB3 0%, #FFE082 100%);
}

.company-main-info {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.company-icon-enhanced {
  color: #F57C00;
  flex-shrink: 0;
  padding: 8px;
  background: rgba(245, 124, 0, 0.1);
  border-radius: 50%;
}

.company-details {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.company-name-enhanced {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  line-height: 1.2;
}

.company-permission-level {
  display: flex;
  align-items: center;
}

.company-expand-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.company-users-expanded {
  padding: 16px;
  background: #FAFBFC;
  border-top: 1px solid #F0F0F0;
}

/* 操作按鈕 */
.action-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 20px;
  border-top: 1px solid #E4E7ED;
  margin-top: auto;
}

/* 無權限數據 */
.no-permissions {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .permission-detail-drawer {
    padding: 15px;
  }

  .permission-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .permission-stats {
    flex-direction: column;
    gap: 12px;
  }

  .user-detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .user-actions {
    flex-direction: row;
    align-self: flex-end;
  }

  .action-buttons {
    flex-direction: column;
  }

  .action-buttons :deep(.arco-btn) {
    width: 100%;
  }

  .header-actions {
    margin-left: 0;
    margin-top: 8px;
  }

  /* 增強組件的響應式設計 */
  .role-header-enhanced,
  .company-header-enhanced {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 12px;
  }

  .role-expand-controls,
  .company-expand-controls {
    align-self: flex-end;
    width: 100%;
    justify-content: space-between;
  }

  .expanded-users-grid {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .expanded-user-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 10px;
  }

  .user-status-enhanced {
    align-self: flex-end;
  }

  .users-section-header {
    font-size: 12px;
    padding: 6px 10px;
  }
}
</style>
