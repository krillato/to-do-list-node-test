/**
 * Jest config — ใช้ babel-jest (ค่า default ของ jest) แปลง TS ผ่าน babel.config.js
 * ไม่มี native dependency จึงรันได้ทุกเครื่อง
 * @type {import('jest').Config}
 */
module.exports = {
  testEnvironment: "node",
  roots: ["<rootDir>/__tests__"],
};
