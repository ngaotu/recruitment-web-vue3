/**
 * Format number value
 * @param {*} value 
 * @returns {string}
 * createdby: tungnguyen - 03.11.2025
 */
export const formatNumber = (value) => {
  if (value === null || value === undefined || value === '') {
    return '';
  }
  return new Intl.NumberFormat('vi-VN').format(value);
};

/**
 * Format date value
 * @param {*} value 
 * @returns {string}
 */
export const formatDate = (value) => {
  if (!value) {
    return null;
  }
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
};

/**
 * Format text value
 * @param {*} value 
 * @returns {string}
 */
export const formatText = (value) => {
  if (value === null || value === undefined) {
    return '';
  }
  return String(value);
};

