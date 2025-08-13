import { CollegeSemesterDate } from "./college-semester-date";

export interface CollegeCalendar {
  calendarId: string;
  calendarDescription: string;
  startingDate: Date;
  endingDate: Date;
  semesterId: CollegeSemesterDate;
}
