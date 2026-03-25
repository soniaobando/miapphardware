function login(user, pass) {
  if (!user || !pass) {
    throw new Error("Campos vacíos");
  }

  if (user === "admin" && pass === "1234") {
    return true;
  }

  return false;
}

module.exports = { login };