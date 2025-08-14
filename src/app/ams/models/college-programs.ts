import { CollegeBranch } from "./college-branch";
import { Programs } from "./programs";

export interface CollegePrograms {
  collegeProgramId: number;
  programId: Programs;
  collegeBranchId: CollegeBranch;
  // duration?: number;
}
