/**
 * File Tree API Service
 *
 * 与后端文件树 API 通信的服务层
 * 负责：
 * 1. 调用后端 /api/file-tree 端点获取文件树数据
 * 2. 处理网络请求和错误
 */

const API_BASE_URL = 'http://localhost:8080';

/**
 * 从后端获取文件树数据
 *
 * @param {string} projectId - 项目 ID
 * @returns {Promise<Object>} API 响应数据
 * @throws {Error} 当请求失败时抛出错误
 */
export async function getFileTree(projectId, forceRefresh = false) {
  if (!projectId) {
    throw new Error('projectId is required');
  }

  try {
    const url = `${API_BASE_URL}/api/file-tree?project_id=${encodeURIComponent(projectId)}${forceRefresh ? '&force_refresh=true' : ''}`;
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

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch file tree');
    }

    return data;
  } catch (error) {
    console.error('Failed to fetch file tree:', error);
    throw error;
  }
}

/**
 * 清空文件树缓存
 *
 * @param {string} projectId - 项目 ID
 * @returns {Promise<Object>} API 响应数据
 * @throws {Error} 当请求失败时抛出错误
 */
export async function invalidateFileTreeCache(projectId) {
  if (!projectId) {
    throw new Error('projectId is required');
  }

  try {
    const url = `${API_BASE_URL}/api/file-tree/invalidate`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ project_id: projectId })
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to invalidate cache');
    }

    return data;
  } catch (error) {
    console.error('Failed to invalidate file tree cache:', error);
    throw error;
  }
}

/**
 * 获取文件树缓存状态
 *
 * @param {string} projectId - 项目 ID
 * @returns {Promise<Object>} 缓存状态数据
 * @throws {Error} 当请求失败时抛出错误
 */
export async function getCacheStatus(projectId) {
  if (!projectId) {
    throw new Error('projectId is required');
  }

  try {
    const url = `${API_BASE_URL}/api/file-tree/cache-status?project_id=${encodeURIComponent(projectId)}`;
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

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch cache status');
    }

    return data;
  } catch (error) {
    console.error('Failed to fetch cache status:', error);
    throw error;
  }
}

/**
 * 健康检查
 *
 * @returns {Promise<Object>} 健康检查结果
 * @throws {Error} 当请求失败时抛出错误
 */
export async function healthCheck() {
  try {
    const url = `${API_BASE_URL}/api/file-tree/health`;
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
    console.error('Health check failed:', error);
    throw error;
  }
}
