const validateUserInput = (name, email, password, address) => {
  if (!name || name.length < 8 || name.length > 60) {
    return "Name must be between 8 and 60 characters";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailRegex.test(email)) {
    return "Invalid email format";
  }

  if (!address || address.length > 400) {
    return "Address must not exceed 400 characters";
  }

  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;

  if (!password || !passwordRegex.test(password)) {
    return "Password must be 8-16 characters and include at least one uppercase letter and one special character";
  }

  return null;
};

module.exports = {
  validateUserInput,
};
