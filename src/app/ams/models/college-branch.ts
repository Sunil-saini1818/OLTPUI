
import { Branch } from "./branch";
import { College } from "./college";
import { EmployeeDept } from "./employee-dept";

export interface CollegeBranch {
  // branchName: any;
  // streamName: any;
  collegeBranchId?: number;
  collegeId: College;
  status: string;
  branchId: Branch;
  deptId: EmployeeDept;
}
export { Branch, EmployeeDept };

