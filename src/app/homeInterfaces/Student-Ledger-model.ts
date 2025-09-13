export interface Subject {
  sno: number;
  mid1ThyMarks: number;
  mid1AttdnMarks: number;
  sessionalTotal: number;
  mid2ThyMarks: number;
  mid2AttdnMarks: number;
  finalXam: number;
  totalMarks: number;
  midId: {
    subjectId: {
      courseId: {
        courseName: string;
      };
    };
  };
}

export interface LibraryRecord {
  issueNo: number;
  issueDate: string;
  submissionDate: string;
  studentId: string;
  accessionNo: string;
}

export interface StudentLedger {
  exam: number;
  fine: number;
  hostel: number;
  activity: number;
  transport: number;
  tution: number;
  caution: number;
  coursefee: number;
  firstname: string;
  lastname: string;
  departmentname: string;
  collegename: string;
  emailid: string;
  phone: string;
  section: string;
  branchname: string;
  semester: string;
  regno: number;
  listm: Subject[];
  listlib: LibraryRecord[];
}
export interface CountAttendance {
  criteria: number;
  defaultcount: number;
  count: number;
  present: number;
  totaldays: number;
  presentPer: number;
  subjectname: string;
  subjectid: string;
  studId: string | null;
  firstname: string;
  lastname: string;
}

export interface CountAttendanceResponse {
  listca: CountAttendance[];
  countAttandence: CountAttendance;
}