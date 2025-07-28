import { College } from "./college";

export interface HostelMasterList {
  hostelId: string;
  name: string;
  address: string;
  floors: number;
  hostelType: string;
  totalRooms: number;
  rId: string;
  roomTypes: number;
  collegeId?: College;
}

