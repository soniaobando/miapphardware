const { login } = require("../services/authService");

test("login correcto", () => {
  expect(login("admin", "1234")).toBe(true);
});

test("login incorrecto", () => {
  expect(login("user", "0000")).toBe(false);
});

test("error si campos vacíos", () => {
  expect(() => login("", "")).toThrow("Campos vacíos");
});