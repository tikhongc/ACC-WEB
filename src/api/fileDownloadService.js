/**
 * File Download API Service
 *
 * 與後端文件下載 API 通信的服務層
 * 負責：
 * 1. 調用後端 /api/files/download 端點下載文件
 * 2. 處理文件流並觸發瀏覽器下載
 */

const API_BASE_URL = 'http://localhost:8080';

/**
 * 下載單個文件
 *
 * @param {string} urn - 文件的 URN（支持多種格式）
 * @param {string} projectId - 項目 ID（支持 b.xxx 格式）
 * @param {string} fileName - 可選的文件名（用於下載時的文件名）
 * @returns {Promise<void>} 下載完成的 Promise
 * @throws {Error} 當請求失敗時抛出錯誤
 */
export async function downloadFile(urn, projectId, fileName = null) {
  if (!urn) {
    throw new Error('urn is required');
  }

  if (!projectId) {
    throw new Error('projectId is required');
  }

  try {
    const url = `${API_BASE_URL}/api/files/download`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        urn,
        project_id: projectId,
        file_name: fileName
      })
    });

    if (!response.ok) {
      // 嘗試解析錯誤信息
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP Error: ${response.status}`);
      }
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    // 獲取文件名（從響應頭或使用提供的文件名）
    const contentDisposition = response.headers.get('content-disposition');
    let downloadFileName = fileName || 'download';

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename[^;=\n]*=["']?([^"';\n]*)["']?/);
      if (filenameMatch && filenameMatch[1]) {
        downloadFileName = filenameMatch[1];
      }
    }

    // 獲取文件大小（用於顯示進度）
    const fileSize = response.headers.get('X-File-Size');
    console.log(`Downloading file: ${downloadFileName}${fileSize ? ` (${fileSize} bytes)` : ''}`);

    // 讀取文件流
    const blob = await response.blob();

    // 創建臨時下載鏈接並觸發下載
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = downloadFileName;

    // 添加到 DOM，觸發點擊，然後移除
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 釋放 URL 對象
    setTimeout(() => {
      window.URL.revokeObjectURL(downloadUrl);
    }, 100);

    console.log(`File downloaded successfully: ${downloadFileName}`);
  } catch (error) {
    console.error('Failed to download file:', error);
    throw error;
  }
}

/**
 * 批量下載多個文件（順序下載）
 *
 * @param {Array<Object>} files - 文件數組，每個對象包含 { urn, fileName }
 * @param {string} projectId - 項目 ID
 * @returns {Promise<Object>} 下載結果統計 { successful: number, failed: number, errors: Array }
 */
export async function downloadMultipleFiles(files, projectId) {
  if (!files || !Array.isArray(files) || files.length === 0) {
    throw new Error('files must be a non-empty array');
  }

  if (!projectId) {
    throw new Error('projectId is required');
  }

  const results = {
    successful: 0,
    failed: 0,
    errors: []
  };

  for (const file of files) {
    try {
      await downloadFile(file.urn, projectId, file.fileName);
      results.successful++;
      // 添加小延遲以避免瀏覽器阻止多個下載
      await new Promise((resolve) => setTimeout(resolve, 300));
    } catch (error) {
      results.failed++;
      results.errors.push({
        file: file.fileName || file.urn,
        error: error.message
      });
      console.error(`Failed to download ${file.fileName || file.urn}:`, error);
    }
  }

  return results;
}
