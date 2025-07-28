export interface Notice {
    description: string;  
  typeOfAccess: string;
  timeStamp: string; // ISO 8601 format
  title: string;
  message: string;
  sender: {
    empId: string;
  };
  collegeId: {
    collegeId: number;
  };
}
