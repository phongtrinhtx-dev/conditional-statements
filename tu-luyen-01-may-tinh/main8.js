// Bai tap: máy tính đơn giản
const aInput = document.getElementById("a");
const subtendInput = document.getElementById("operator");
const bInput = document.getElementById("b");
const findButton = document.getElementById("btn-find");
const resultElement = document.getElementById("result");
findButton.addEventListener("click", function () {
    const isMissing = aInput.value === "" || subtendInput.value.trim() === "" || bInput.value === "";
    if (isMissing) {
        resultElement.textContent = "Vui lòng nhập đủ số a, phép tính và số b.";
    } else {
        const a = Number(aInput.value);
        const b = Number(bInput.value);
        const subtend = subtendInput.value.trim();
        let result;
        if (subtend === "+") {
            result = a + b;
        } else if (subtend === "-") {
            result = a - b;
        } else if (subtend === "*") {
            result = a * b;
        } else if (subtend === "/") {
            if (b === 0) {
                resultElement.textContent = "khong the chia cho 0";
                return;
            }
            result = a / b;
        } else if (subtend === "%") {
            if (b === 0) {
                resultElement.textContent = "khong the chia lay du cho 0";
                return;
            }
            result = a % b;
        } else {
            resultElement.textContent = "Phép tính không hợp lệ"; return;
        }
        resultElement.textContent = a + " " + subtend + " " + b + " = " + result;
    }

});