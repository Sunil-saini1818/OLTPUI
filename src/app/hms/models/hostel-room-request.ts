import { HostelMasterList } from "./hostel-master-list";
import { HostelRoomType } from "./hostel-room-type";
import { StudentProvisionalRegistration } from "./student-provisional-registration";

export interface HostelRoomRequest {
  reqId: string;
  requestDate: string;         // ISO date string
  approvalDate: string;        // ISO date string
  rqStatus: string;
  session: string;
  previousRoom: string;

  hostelId: HostelMasterList;
  roomType: HostelRoomType;
  studentRegId: StudentProvisionalRegistration;
}
