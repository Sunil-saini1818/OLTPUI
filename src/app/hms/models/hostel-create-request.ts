import { College } from "./college";

export interface HostelCreateRequest {
    rqId: string;
  hostelName: string;
  address: string;
  floors: number;
  totalRooms: number;
  type: string;
  status: string;
  roomTypes: number;
  collegeId: College;
}
