export interface HostelRoomInfo {
  roomId: string;
  floorId: string;
  chair: number;
  table: number;
  bed: number;
  almirah: number;
  status: string;
  hostelId: string;

  roomType?: {
    roomTypeId: string;
    roomTypeName?: string;
  };
}
