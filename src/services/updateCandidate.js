import { fetchCandidates, saveCandidates } from './fetchCandidates';

/**
 * Helper function to safely convert date string to ISO string
 * @param {string|null|undefined} dateValue - Date string or null/undefined
 * @param {string|null} defaultValue - Default ISO string if dateValue is invalid, null for no default
 * @returns {string|null} ISO string or null
 */
const safeDateToISO = (dateValue, defaultValue = null) => {
  if (!dateValue || dateValue === '' || dateValue === 'null' || dateValue === 'undefined') {
    return defaultValue;
  }
  
  const date = new Date(dateValue);
  // Check if date is valid
  if (isNaN(date.getTime())) {
    return defaultValue;
  }
  
  return date.toISOString();
};

/**
 * Helper function to safely get date parts from date string
 * @param {string|null|undefined} dateValue - Date string or null/undefined
 * @returns {Object|null} Object with month and year, or null
 */
const getDateParts = (dateValue) => {
  if (!dateValue || dateValue === '' || dateValue === 'null' || dateValue === 'undefined') {
    return null;
  }
  
  const date = new Date(dateValue);
  if (isNaN(date.getTime())) {
    return null;
  }
  
  return {
    month: date.getMonth() + 1,
    year: date.getFullYear()
  };
};

/**
 * Cập nhật ứng viên
 * @param {number} candidateID - ID của ứng viên cần cập nhật
 * @param {FormData} formData - Dữ liệu form cập nhật
 * @returns {Promise<Object>}
 */
export const updateCandidate = async (candidateID, formData) => {
  try {
    const candidates = await fetchCandidates();
    
    // Tìm candidate cần cập nhật
    const candidateIndex = candidates.findIndex(
      candidate => candidate.CandidateID === candidateID
    );
    
    if (candidateIndex === -1) {
      throw new Error('Không tìm thấy ứng viên cần cập nhật');
    }
    
    const existingCandidate = candidates[candidateIndex];
    
    // Get date values safely
    const applyDateValue = formData.get('applyDate');
    const birthdayValue = formData.get('birthday');
    const birthdayParts = getDateParts(birthdayValue);
    
    const updatedCandidate = {
      ...existingCandidate,
      CandidateName: formData.get('candidateName') || existingCandidate.CandidateName,
      Mobile: formData.get('mobile') || existingCandidate.Mobile,
      Email: formData.get('email') || existingCandidate.Email,
      JobPositionName: formData.get('position') || existingCandidate.JobPositionName,
      ApplyDate: safeDateToISO(applyDateValue, existingCandidate.ApplyDate),
      ChannelName: formData.get('channelName') || existingCandidate.ChannelName,
      EducationDegreeName: formData.get('educationDegreeName') || existingCandidate.EducationDegreeName,
      EducationPlaceName: formData.get('educationPlaceName') || existingCandidate.EducationPlaceName,
      EducationMajorName: formData.get('educationMajorName') || existingCandidate.EducationMajorName,
      WorkPlaceRecent: formData.get('workPlaceRecent') || existingCandidate.WorkPlaceRecent,
      AreaName: formData.get('areaName') || existingCandidate.AreaName,
      Gender: formData.get('gender') ? parseInt(formData.get('gender')) : existingCandidate.Gender,
      Birthday: safeDateToISO(birthdayValue, existingCandidate.Birthday),
      Address: formData.get('address') || existingCandidate.Address,
      CollaboratorName: formData.get('collaboratorName') || existingCandidate.CollaboratorName,
      BirthdayFormat: birthdayValue && birthdayParts ? 3 : existingCandidate.BirthdayFormat,
      MonthOfBirthday: birthdayParts ? birthdayParts.month : existingCandidate.MonthOfBirthday,
      YearOfBirthday: birthdayParts ? birthdayParts.year : existingCandidate.YearOfBirthday,
      IsNew: 0
    };
    console.log(updatedCandidate);
    candidates[candidateIndex] = updatedCandidate;
    
    saveCandidates(candidates);
    
    return {
      success: true,
      data: updatedCandidate,
      message: 'Cập nhật ứng viên thành công'
    };
  } catch (error) {
    console.error('Error updating candidate:', error);
    throw new Error(error.message || 'Không thể cập nhật ứng viên');
  }
};
