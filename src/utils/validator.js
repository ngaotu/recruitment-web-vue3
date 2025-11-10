export const isValid = (value) => {
    return value !== null && value !== undefined && value !== '';
}
export const isEmail = (value) => {
    const emailRegex =  /^[A-Za-z][^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value);
}
export const isEmpty = (value) => {
    return !value || value.trim() === "";
}

export const validateRequiredField = (field, value , label = null, errors = {}) => {
    if(isEmpty(value)){
        const fieldLabel = label || field;
        errors[field] = `${fieldLabel} không được để trống`;
        return false;
    }
    return true;
}
