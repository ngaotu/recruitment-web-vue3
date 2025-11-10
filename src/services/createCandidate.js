import { fetchCandidates, saveCandidates } from './fetchCandidates';


export const getNewCandidateID = (candidates) => {
  const maxId = candidates.length > 0 
    ? Math.max(...candidates.map(candidate => candidate.CandidateID || 0))
    : 0;
  return maxId + 1;
}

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
 * Tạo ứng viên mới
 * @param {FormData} formData 
 * @returns {Promise<Object>}
 */
export const createCandidate = async (formData) => {
  try {
    const candidates = await fetchCandidates();

    const newCandidateID = getNewCandidateID(candidates);

    // Get date values safely
    const applyDateValue = formData.get('applyDate');
    const birthdayValue = formData.get('birthday');
    const birthdayParts = getDateParts(birthdayValue);

    const newCandidate = {
      CountTask: null,
      CandidateName: formData.get('candidateName') || null,
      Mobile: formData.get('mobile') || null,
      Email: formData.get('email') || null,
      RecruitmentCampaignNames: null,
      JobPositionName: formData.get('position') || null,
      RecruitmentName: null,
      RecruitmentRoundName: null,
      Score: 0,
      ApplyDate: safeDateToISO(applyDateValue, new Date().toISOString()),
      ChannelName: formData.get('channelName') || null,
      EducationDegreeName: formData.get('educationDegreeName') || null,
      EducationPlaceName: formData.get('educationPlaceName') || null,
      EducationMajorName: formData.get('educationMajorName') || null,
      WorkPlaceRecent: formData.get('workPlaceRecent') || null,
      AttractivePersonnel: null,
      OrganizationUnitName: null,
      Overall: null,
      AreaName: formData.get('areaName') || null,
      PresenterName: null,
      ProbationInfoStatus: null,
      IsTalentPoolDetail: 0,
      AccountPortal: null,
      TagInfos: null,
      CandidateStatusID: 1,
      Gender: formData.get('gender') ? parseInt(formData.get('gender')) : null,
      Birthday: safeDateToISO(birthdayValue, null),
      Address: formData.get('address') || null,
      ReasonRemoved: null,
      CollaboratorName: formData.get('collaboratorName') || null,
      HireDate: null,
      OfferStatus: null,
      RecruitmentChannelID: null,
      CandidateID: newCandidateID,
      RecruitmentID: null,
      Avatar: null, // File upload sẽ được xử lý riêng nếu cần
      AvatarColor: generateAvatarColor(),
      Active: 1,
      CandidateStatusName: null,
      IsNew: 1,
      IsSelfUpdate: 0,
      IsNewProbationInfo: 0,
      IsSentProbationInfo: 0,
      RecruitmentStatusReal: null,
      RecruitmentStatus: null,
      IsOutOfCapcity: null,
      BirthdayFormat: birthdayValue && birthdayParts ? 3 : null,
      MonthOfBirthday: birthdayParts ? birthdayParts.month : null,
      YearOfBirthday: birthdayParts ? birthdayParts.year : null,
      IsMultiNews: null,
      IsEmployee: null,
      CustomInforFields: '{}',
      PresenterOUID: null,
      PresenterOUName: null,
      CandidateType: 0,
      UnreadEmailQuantity: 0,
      EmployeeBlackListIDs: null,
      RecruitmentCampaignIDs: null,
      CandidateConvertID: null,
      SentPropose: null,
      UnreadCommentQuantity: 0,
      StatusTrain: null,
      IsSendTrain: null,
      ProposeOfferStatus: null,
      IsDuplicate: 0,
    };
    console.log('newCandidate', newCandidate);
    // Thêm candidate mới vào đầu mảng
    candidates.unshift(newCandidate);

    // Lưu lại vào localStorage
    saveCandidates(candidates);

    return {
      success: true,
      data: newCandidate,
      message: 'Tạo ứng viên thành công'
    };
  } catch (error) {
    console.error('Error creating candidate:', error);
    throw new Error(error.message || 'Không thể tạo ứng viên');
  }
};



/**
 * Generate random avatar color
 */
function generateAvatarColor() {
  const colors = [
    '#a4cf32', '#EDC201', '#21AAEA', '#64D271', '#AA64E3',
    '#39C5AB', '#E83950', '#FC91AD', '#0f9960'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}
