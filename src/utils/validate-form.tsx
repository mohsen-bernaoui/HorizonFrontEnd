export const validateField_Create_Sub_Admin = (name: string, value: string, password?: string) => {
  switch (name) {
    case 'username':
      return value.length < 3 ? 'Username must be at least 3 characters long' : null;
    case 'email':
      return !/\S+@\S+\.\S+/.test(value) ? 'Invalid email address' : null;
    case 'password':
      return value.length < 8 ? 'Password must be at least 8 characters long' : null;
    case 'confirmPassword':
      return value !== password ? 'Passwords do not match' : null;
    case 'firstName':
    case 'lastName':
      return value.length < 2 ? `${name} must be at least 2 characters long` : null;
    case 'city':
    case 'state':
      return value.length === 0 ? `${name} is required` : null;
    case 'zip':
      return !/^\d{4}$/.test(value) ? 'Invalid ZIP code' : null;
    case 'genre':
      return value.length === 0 ? 'Please select a gender' : null;
    case 'dob':
      return value.length === 0 ? 'Date of birth is required' : null;
    default:
      return null;
  }
};

