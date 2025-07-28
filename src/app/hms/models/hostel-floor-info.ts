import { HostelMasterList } from "./hostel-master-list";

export interface HostelFloorInfo {
  pk: {
    hostelId: String;
    floorId: String;
  };
  totalRooms: number;
  singleAc: number;
  singleNonAc: number;
  doubleAc: number;
  doubleNonAc: number;
  hostelId: {
    hostelId: String;
  };
}
