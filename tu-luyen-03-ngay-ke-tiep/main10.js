// Bài tự luyện 03 – Xem ngày kế tiếp
const JANUARY = 1;
const FEBRUARY = 2;
const MARCH = 3;
const APRIL = 4;
const MAY = 5;
const JUNE = 6;
const JULY = 7;
const AUGUST = 8;
const SEPTEMBER = 9;
const OCTOBER = 10;
const NOVEMBER = 11;
const DECEMBER = 12;

const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");

calculateButton.addEventListener("click", function () {
    const day = Number(dayInput.value);
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);

    if (year <= 0) {
        resultElement.textContent = "Năm phải là số nguyên dương.";
    } else {
        const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
        let days;
        switch (month) {
            case JANUARY:
            case MARCH:
            case MAY:
            case JULY:
            case AUGUST:
            case OCTOBER:
            case DECEMBER:
                daysInMonth = 31;
                break;
            case APRIL:
            case JUNE:
            case SEPTEMBER:
            case NOVEMBER:
                daysInMonth = 30;
                break;
            case FEBRUARY:
                daysInMonth = isLeapYear ? 29 : 28;
                break;
            default:
                daysInMonth = 0;
        }

        if (monthInput.value === "" || !Number.isInteger(month) || daysInMonth === 0) {
            resultElement.textContent = "Tháng không hợp lệ (phải từ 1 đến 12).";
        } else {
            const isValidDate = dayInput.value !== "" && Number.isInteger(day) && day >= 1 && day <= daysInMonth;
            let message;
            if (!isValidDate) {
                message = "Ngày không hợp lệ.";
            } else {
                let nextDay = day + 1;
                let nextMonth = month;
                let nextYear = year;
                if (nextDay > daysInMonth) {
                    nextDay = 1;
                    nextMonth++;
                    if (nextMonth > DECEMBER) {
                        nextMonth = JANUARY;
                        nextYear++;
                    }
                }
                message = "Ngày kế tiếp: " + nextDay + "/" + nextMonth + "/" + nextYear;
            }
            resultElement.textContent = message;
        }
    }
});