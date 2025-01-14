"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.myDate = void 0;
class myDate {
    constructor(year, month, day) {
        this.year = year;
        this.month = month;
        this.day = day;
    }
    printFormat() {
        return "";
    }
    add(amount, type) {
        if (type === "days") {
            this.day += amount;
        }
        if (type === "months") {
            this.month += amount;
        }
        if (type === "months") {
            this.year += amount;
        }
    }
}
exports.myDate = myDate;
//# sourceMappingURL=02-methods.js.map