const date = new Date();

date.getHours();
date.getTime();
date.toISOString();
const date2 = new Date();

class myDate {
  year: number;
  month: number;
  day: number;
  constructor(year: number, month: number, day: number) {
    this.year = year;
    this.month = month;
    this.day = day;
  }
}

const Date1 = new myDate(2021, 3, 13);
