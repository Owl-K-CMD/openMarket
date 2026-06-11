export const ValidateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email.trim()) return "Email is required.";
  if (!emailRegex.test(email)) return "Invalid email format.";
  
  return "";
}

export const ValidatePassword = (password) => {
  if (!password.trim()) return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";
  
  return "";
}

export const ValidateName = (name) => {
  if (!name.trim()) return "Name is required.";
  if (name.length < 2) return "Name must be at least 2 characters.";
  
  return "";
}

export const ValidateAddress = (address) => {
  if (!address.trim()) return "Address is required.";
  if (address.length < 5) return "Address must be at least 5 characters.";
  
  return "";
}

export const ValidatePhoneNumber = (phoneNumber) => {
  const phoneRegex = /^\d{10}$/; // Simple regex for 10 digit numbers
  
  if (!phoneNumber.trim()) return "Phone number is required.";
  if (!phoneRegex.test(phoneNumber)) return "Invalid phone number format. Must be 10 digits.";
  
  return "";
}

export const ValidateProfilePicture = (file) => {
  if (!file) return "Profile picture is required.";
  
  const validTypes = ["image/jpeg", "image/png", "image/gif", "image/jpg", "image/webp", "image/svg+xml", "image/bmp"];
  if (!validTypes.includes(file.type)) return "Invalid file type. Only JPEG, PNG, and GIF are allowed.";
  
  const maxSizeInBytes = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSizeInBytes) return "File size exceeds the maximum limit of 5MB.";
  
  return "";
}