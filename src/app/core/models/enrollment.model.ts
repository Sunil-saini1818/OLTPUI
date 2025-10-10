// models/enrollment.model.ts

export interface Program {
  programId: string;
  programName: string;
  level: string;
}

export interface Branch {
  branchId: string;
  branchName: string;
  streamName: string;
  branchCode: string;
}

export interface College {
  collegeId: string;
}

export interface Mapping {
  mappingId: string;
  programId: Program;
}

export interface Batch {
  batchId: number;
  mappingId: Mapping;
  branchId: Branch;
  collegeId?: College;  // ✅ optional, consistent with your JSF backend
}

export interface CFH {
  cfhId: number;
  installmentNo: string;
  registrationCharge: number;
  uniDevFee: number;
  colDevFee: number;
  nbaAccrdFee: number;
  tutionFee: number;
  submitDate: string;
  fine: number;
  installmentType: string;
  cautionMoney: number;
  batchId: Batch;
}

export interface StuReg {
  regNo: number;
  firstName: string;
  lastName: string;
  email: string;
  mobileNoSelf: string;
  // Optional — if batch reference exists inside stuRegId in backend
  batchId?: Batch;
  // Other fields as needed...
}

export interface Enrollment {
  cfrId: number;
  date: string;
  paymentMode: string;
  cashierId: string;
  uniDevFee: number;
  colDevFee: number;
  nbaAccrdFee: number;
  tutionFee: number;
  registartionCharge: number;
  cfhId: CFH;       // ✅ Added this
  stuRegId: StuReg; // ✅ Keep this as before
}

export interface Student {
  studentId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: string;
  college: string;
  branch: string;
}
