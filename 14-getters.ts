export class myDate {
  static isLeapYear: any;
    static Day: any;
  constructor(
    public year: number = 0,
    public month: number = 3,
    private day: number = 5
  ) {}
  printFormat(): string {
    const day = this.addPadding(this.day);
    const month = this.addPadding(this.month);
    return `${day}/${month}/${this.year}`;
  }

  private addPadding(value: number) {
    if (value < 10) {
      return `${value}`;
    }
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
  get Day() {
    return this.day;
  }

  get isLeapYear(): boolean {
    return true;
  }
}

myDate.Day;
myDate.isLeapYear;