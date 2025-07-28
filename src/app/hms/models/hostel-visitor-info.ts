import { HostelMasterList } from "./hostel-master-list";

export interface HostelVisitorInfo {
  hostelVisitorId: string;
  id: string;
  firstName: string;
  lastName: string;
  sex: string;
  emailid: string;
  address: string;
  contactNo: string;
  entrydateAndTime: string; // or Date, depending on how you're handling it
  exitdateAndTime: string;  // or Date
  purpose: string;
  idType: string;
  visitorType: string;
  roomRequired: string;
  roomStatus: string;
  hostelId: HostelMasterList;
}
