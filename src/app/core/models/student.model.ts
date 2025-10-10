// student.model.ts
export interface Student {
  regNo: string;
  firstName: string;
  lastName: string;
  fathersName: string;
  mothersName: string;
}

export interface Branch {
  id: string;
  name: string;
}

export interface Program {
  id: string;
  name: string;
}