export interface ApplicantBasic {
  vacancyId: string | null;
  salutation: string;
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  education: {
    tenth: { board: string; year: number; marks: number; tmarks: number };
    twelfth: { board: string; year: number; marks: number; tmarks: number };
    diploma?: { marks: number; tmarks: number; university: string; year: number };
    graduation: {
      ugUniversity: string;
      ugYear: number;
      ugMarks: number;
      ugMaxMarks: number;
      pgUniversity?: string;
      pgYear?: number;
      pgMaxMarks?: number;
      pgMarks?: string;
    };
    highestQualification: {
      qualification: string;
      university: string;
      year: number;
      percentage: number;
      description?: string;
    };
  };
}