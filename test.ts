console.log("Test");

const arr = [2, 7, 11, 15];
const target = 9;

function twoSum(arr: number[], target: number) {
  const result: number[] = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        result.push(i, j);
        break;
      }
    }
  }
  return result;
}

console.log(twoSum(arr, target));

console.log("____________________________________________");
function groupAnagrams(strs: string[]): string[][] {
  // สร้าง Object สำหรับจัดกลุ่ม โดยมี Key เป็น string และ Value เป็น Array ของ string
  const groups: { [key: string]: string[] } = {};

  for (const str of strs) {
    // แยกอักษร, เรียงลำดับ, และรวมกลับเป็น string เพื่อใช้เป็น Key ชุดเดียวกันสำหรับคำที่เป็น Anagram
    const sortedKey: string = str.split("").sort().join("");
    console.log("sortedKey:", sortedKey);

    // ถ้ายังไม่มี Key นี้ใน Object ให้สร้าง Array ว่างมารองรับก่อน
    if (!groups[sortedKey]) {
      groups[sortedKey] = [];
    }

    // ใส่คำศัพท์ต้นฉบับลงในกลุ่มของมัน
    groups[sortedKey].push(str);
  }

  // ดึงเอาเฉพาะค่า Array ทั้งหมดที่อยู่ใน Object ออกมาเป็น Array 2 มิติ (string[][])
  return Object.values(groups);
}

// ตัวอย่างการใช้งาน (Example Usage):
const input: string[] = ["eat", "tea", "tan", "ate", "nat", "bat"];
const result: string[][] = groupAnagrams(input);

console.log(result);
// ผลลัพธ์: [ ["eat", "tea", "ate"], ["tan", "nat"], ["bat"] ]
console.log("____________________________________________");

/* isPalindrome("A man, a plan, a canal: Panama")  // → true
isPalindrome("race a car")                       // → false */

/* (คำที่อ่านจากหน้าไปหลังหรือหลังมาหน้าแล้วเหมือนกัน) หรือไม่ โดยจะไม่สนใจตัวพิมพ์ใหญ่-เล็ก และไม่สนใจสัญลักษณ์หรือเว้นวรรคครับ */
function isPalindrome(s: string): boolean {
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = cleaned.split("").reverse().join("");
  console.log("cleaned:", cleaned);
  console.log("reversed:", reversed);
  return cleaned === reversed;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));
console.log(isPalindrome("race a car"));
console.log("____________________________________________");

/* หาความยาวของ substring ที่ยาวที่สุดที่ไม่มีตัวอักษรซ้ำ */

function lengthOfLongestSubstring(s: string): number {
  let maxLength = 0;
  let start = 0;
  const charIndexMap = new Map<string, number>();

  for (let end = 0; end < s.length; end++) {
    const char = s[end];

    if (charIndexMap.has(char) && charIndexMap.get(char)! >= start) {
      start = charIndexMap.get(char)! + 1;
    }

    charIndexMap.set(char, end);
    maxLength = Math.max(maxLength, end - start + 1);
  }

  return maxLength;
}

console.log(lengthOfLongestSubstring("abcabcbb")); // 3 ("abc")
console.log(lengthOfLongestSubstring("bbbbb")); // 1 ("b")
console.log(lengthOfLongestSubstring("pwwkew")); // 3 ("wke")
console.log(lengthOfLongestSubstring("")); // 0
console.log(lengthOfLongestSubstring("abcdef")); // 6 ("abcdef")
console.log("____________________________________________");
