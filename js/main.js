console.log("Câu 1 - Viết hàm hasNegative(numbers) trả về true nếu trong mảng có ít nhất một số âm.");
const hasNegative = (numbers) => {
    return numbers.some((number) => number < 0);
};
console.log(hasNegative([1, 5, 7, -5, 0, -2]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------

console.log("Câu 2 - Viết hàm isAllEven(numbers) để kiểm tra tất cả các phần tử có phải là số chẵn.");
const isAllEven = (numbers) => {
    return numbers.every((number) => number % 2 === 0);
};
console.log(isAllEven([0, 2, 4, 8, 6]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------

console.log("Câu 3 - Viết hàm findDivisibleBy5(numbers) trả về phần tử đầu tiên chia hết cho 5.");
const findDivisibleBy5 = (numbers) => {
    return (result = numbers.find((number) => number % 5 === 0));
};
console.log(findDivisibleBy5([4, 2, 4, 10, 6]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------

console.log("Câu 4 - Viết hàm findLastNegative(numbers) trả về phần tử âm cuối cùng trong mảng.");
const findLastNegative = (numbers) => {
    return numbers.findLast((number) => number < 0);
};
console.log(findLastNegative([0, 2, 4, -8, 6]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------

console.log("Câu 5 - Viết hàm findFirstOddIndex(numbers) trả về index của phần tử lẻ đầu tiên.");
const findFirstOddIndex = (numbers) => {
    return numbers.findIndex((number) => number % 2 !== 0);
};
console.log(findFirstOddIndex([0, 2, 3, -8, 6]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------

console.log("Câu 6 - Viết hàm findLastGreaterThan50(numbers) trả về index của phần tử cuối cùng > 50.");
const findLastGreaterThan50 = (numbers) => {
    return numbers.findLastIndex((number) => number > 50);
};
console.log(findLastGreaterThan50([0, 2, 3, 60, 6]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------

console.log("Câu 7 = Viết hàm sum(numbers) để tính tổng tất cả các phần tử trong mảng.");
const sum = (numbers) => {
    return numbers.reduce((acc, cur) => acc + cur, 0);
};
console.log(sum([6, 2, 3, 60, 6]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------

console.log("Câu 8 - Viết hàm multiplyAll(numbers) để tính tích của các phần tử trong mảng.");
const multiplyAll = (numbers) => {
    return numbers.reduce((acc, cur) => acc * cur, 1);
};
console.log(multiplyAll([2, 4, 2, 10]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------

console.log("Câu 9 - Viết hàm longestStringLength(strings) để trả về độ dài của chuỗi dài nhất trong mảng.");
const longestStringLength = (strings) => {
    return strings.reduce((max, cur) => {
        return cur.length > max ? cur.length : max;
    }, 0);
};
console.log(longestStringLength(["abc", "hello", "javascript", "hi"]));
console.log("--------------");

// ---------------------------------------------------------------------------------------------------------------
console.log("Câu 10 - Viết hàm hasPrime(numbers) để kiểm tra xem trong mảng có số nguyên tố hay không");
const isPrime = (n) => {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }

    return true;
};

const hasPrime = (numbers) => {
    return numbers.some(isPrime);
};

console.log(hasPrime([2, 3, 10, 24, 27, 13, 30]));
console.log("--------------");
