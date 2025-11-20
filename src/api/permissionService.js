/**
 * Permission Service API
 *
 * 提供權限相關的 API 調用
 */

// 固定的 ID 參數
const PROJECT_ID = 'b.1eea4119-3553-4167-b93d-3a3d5d07d33d';
const ACCOUNT_ID = '1caef42c-9fb7-4e6f-a5d1-cb89e69de6ea';

// API 基礎路徑
const BASE_URL = 'http://localhost:8080';

/**
 * 獲取文件夾權限
 * @param {string} folderId - 文件夾 ID
 * @returns {Promise<Object>} 權限數據
 */
export async function getFolderPermissions(folderId) {
  try {
    const url = `${BASE_URL}/api/folder-file-data/folders/${encodeURIComponent(folderId)}/permissions?project_id=${encodeURIComponent(PROJECT_ID)}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to get folder permissions:', error);
    throw error;
  }
}

/**
 * 獲取角色列表（含用戶）
 * @param {number} page - 頁碼
 * @param {number} pageSize - 每頁數量
 * @returns {Promise<Object>} 角色列表數據
 */
export async function getRolesWithUsers(page = 1, pageSize = 100) {
  try {
    const url = `${BASE_URL}/api/accounts/roles?account_id=${encodeURIComponent(ACCOUNT_ID)}&page=${page}&page_size=${pageSize}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to get roles with users:', error);
    throw error;
  }
}

/**
 * 獲取公司列表（含用戶）
 * @param {number} page - 頁碼
 * @param {number} pageSize - 每頁數量
 * @returns {Promise<Object>} 公司列表數據
 */
export async function getCompaniesWithUsers(page = 1, pageSize = 100) {
  try {
    const url = `${BASE_URL}/api/accounts/companies?account_id=${encodeURIComponent(ACCOUNT_ID)}&page=${page}&page_size=${pageSize}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to get companies with users:', error);
    throw error;
  }
}

export default {
  getFolderPermissions,
  getRolesWithUsers,
  getCompaniesWithUsers,
  PROJECT_ID,
  ACCOUNT_ID
};
