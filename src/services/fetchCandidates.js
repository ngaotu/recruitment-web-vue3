/**
 * Lấy danh sách ứng viên từ file JSON hoặc localStorage
 * @returns {Promise<Array>}
 */
export const fetchCandidates = async () => {
  try {
    const storedData = localStorage.getItem('candidates');
    if (storedData) {
      return JSON.parse(storedData);
    }

    const response = await fetch('/candidates.json');
    if (!response.ok) {
      throw new Error('Không thể tải dữ liệu ứng viên');
    }
    const data = await response.json();
    localStorage.setItem('candidates', JSON.stringify(data));
    return data;

  } catch (error) {
    console.error('Error fetching candidates:', error);
    return [];
  }
};

/**
 * Lưu danh sách ứng viên vào localStorage
 * @param {Array} candidates 
 */
export const saveCandidates = (candidates) => {
    if (candidates.length > 0 ){
        localStorage.setItem('candidates', JSON.stringify(candidates));
    }
};

