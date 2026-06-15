/**
 * ใช้กับ jest (babel-jest) เท่านั้น — แปลง TypeScript เป็น JS แบบ pure JavaScript
 * ไม่มี native binary → รันได้ทุกเครื่อง/ทุก CPU (x64, arm64)
 * หมายเหตุ: dev/build จริงยังใช้ tsx + tsc (ไม่เกี่ยวกับ babel)
 */
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    '@babel/preset-typescript',
  ],
};
