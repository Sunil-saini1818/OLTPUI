export interface Vacancy {
  vacancyId: string;
  clgId: string;
  noOfPhases: number;
  employeesRecruited: number;
  employeesRequired: number;
  initialsalary: number;
  groupId: string;
  noOfRequest: number;
  dateOfRequest: string;
  dateOfApproval: string | null;
  vacancyFill: number;
  status: string;
  publishedDate: string | null;
  lastDate: string;
  natureOfApppointment: string | null;
  finalSalary: number;
  post: {
    postId: string;
    postName: string;
    retirementAge: number;
    initialsalary: number;
    maxEmployees: number;
    maxltcdays: number;
    remainingltcdays: number;
    cl: number;
    al: number;
    sl: number;
    pl: number;
    od: number;
    lwp: number;
    ml: number;
    finalsalary: number;
  };
  departmentId: {
    deptId: string;
    deptName: string;
    deptHeadId: string;
    noOfWorkers: number;
  };
}