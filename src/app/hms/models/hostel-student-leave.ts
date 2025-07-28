export interface HostelStudentLeave {
    leaveId: number;
  hostelRegistrationId: number;
  roomId: string;
  startDate: string;     // Use string for ISO date format from backend
  endDate: string;
  reason: string;
  document: Uint8Array | null;  // For byte[] in Java
  status: string;
  selected?: boolean; 
}
