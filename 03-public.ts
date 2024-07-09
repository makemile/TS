export class myDate {
    year: number;
    month: number;
    day: number;
    constructor(year: number, month: number, day: number) {
      this.year = year;
      this.month = month;
      this.day = day;
    }
    printFormat(): string {
      return "";
    }
  
    add(amount: number, type: "days" | "months" | "years") {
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
  