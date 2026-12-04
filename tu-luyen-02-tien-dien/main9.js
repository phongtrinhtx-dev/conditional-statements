const bac_1 = 1800;       // giá điện bậc 1 (đồng)
const bac_2 = 1900;       // giá điện bậc 2 (đồng)
const bac_3 = 2200;       // giá điện bậc 3 (đồng)
const bac_4 = 2800;       // giá điện bậc 4 (đồng)
const bac_5 = 3100;       // giá điện bậc 5 (đồng)
const sodienInput = document.getElementById("sodien");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");
calculateButton.addEventListener("click", function () {
    const sodien = Number(sodienInput.value);
    const isInvalidSodien = sodienInput.value === "" || Number.isNaN(sodien) || sodien < 0;
    if (isInvalidSodien) {
        resultElement.textContent = "Số điện không hợp lệ";
    } else {
        let money;
        if (sodien <= 50) {
            money = sodien * bac_1;
            resultElement.textContent = "Tiền điện: " + money + " đ" + " bậc 1";
        } else if (sodien <= 100) {
            money = 50 * bac_1 + (sodien - 50) * bac_2;
            resultElement.textContent = "Tiền điện: " + money + " đ" + " bậc 2";
        } else if (sodien <= 200) {
            money = 50 * bac_1 + 50 * bac_2 + (sodien - 100) * bac_3;
            resultElement.textContent = "Tiền điện: " + money + " đ" + " bậc 3";
        } else if (sodien <= 300) {
            money = 50 * bac_1 + 50 * bac_2 + 100 * bac_3 + (sodien - 200) * bac_4;
            resultElement.textContent = "Tiền điện: " + money + " đ" + " bậc 4";
        } else {
            money = 50 * bac_1 + 50 * bac_2 + 100 * bac_3 + 100 * bac_4 + (sodien - 300) * bac_5;
            resultElement.textContent = "Tiền điện: " + money + " đ" + " bậc 5";
        }
    }
});