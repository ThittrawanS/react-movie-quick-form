const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  return EMAIL_PATTERN.test(email);
}

export function validateSurvey({ name, email, movie }) {
  const errors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!trimmedEmail) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!validateEmail(trimmedEmail)) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  if (!movie) {
    errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
  }

  return errors;
}
