export const otpCode = "123456";

export const validateEmail = (value) => /\S+@\S+\.\S+/.test(value);

export const validatePhone = (value) =>
  /^\d{10}$/.test(value.replace(/\D/g, ""));

export const formatCategory = (value) => value.toUpperCase();
