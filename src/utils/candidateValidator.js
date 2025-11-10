import * as yup from "yup";

/**
 * Candidate validation schema
 * @returns {yup.ObjectSchema}
 * @example
 * const schema = candidateSchema;
 * const result = schema.validate({
 *   candidateName: 'John Doe',
 *   email: 'john.doe@example.com',
 *   mobile: '1234567890',
 *   address: '123 Main St, Anytown, USA',
 * });
 */
// Helper function để transform string date sang Date object cho yup
const transformDate = (value) => {
  // Nếu value là null/undefined/empty, trả về null
  if (!value || value === '') return null;
  // Nếu đã là Date object, trả về luôn
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value;
  // Nếu là string, parse sang Date
  if (typeof value === 'string') {
    const date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }
  return null;
};

export const candidateSchema = yup.object({
  candidateName: yup.string().required("Họ và tên không được để trống").trim(),
  email: yup.string().email("Email không hợp lệ").nullable(),
  mobile: yup.string().nullable(),

  address: yup.string().nullable(),

  birthday: yup.mixed().nullable().transform(transformDate),
  applyDate: yup.mixed().required("Ngày ứng tuyển không được để trống").transform(transformDate).test('is-date', 'Ngày ứng tuyển không hợp lệ', function(value) {
    if (!value) return false;
    return value instanceof Date && !isNaN(value.getTime());
  }),
  educationDegreeName: yup.string().nullable(),

  educationPlaceName: yup.string().nullable(),

  educationMajorName: yup.string().nullable(),

  channelName: yup.string().nullable(),
  collaboratorName: yup.string().nullable(),
  workPlaceRecent: yup.string().nullable(),
  workPlaceName: yup.string().nullable(),
  startDate: yup.mixed().nullable().transform(transformDate),
  endDate: yup
    .mixed()
    .nullable()
    .transform(transformDate)
    .test('is-date', 'Ngày kết thúc không hợp lệ', function(value) {
      if (!value) return true; // nullable
      if (!(value instanceof Date && !isNaN(value.getTime()))) return false;
      const startDate = this.parent.startDate;
      if (startDate && startDate instanceof Date && !isNaN(startDate.getTime())) {
        return value >= startDate;
      }
      return true;
    }),
  gender: yup.number().oneOf([0, 1]).nullable(),
  areaName: yup.string().nullable(),
  description: yup.string().nullable(),
  position: yup.string().nullable(),
});

