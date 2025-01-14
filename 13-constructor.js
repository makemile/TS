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
        const day = this.addPadding(this.day);
        const month = this.addPadding(this.month);
        return `${day}/${month}/${this.year}`;
    }
    addPadding(value) {
        if (value < 10) {
            return `${value}`;
        }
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
//# sourceMappingURL=13-constructor.js.map