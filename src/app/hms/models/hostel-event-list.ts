import { HostelMasterList } from "./hostel-master-list";

export interface HostelEventList {
  id(id: any): unknown;
  eventId?: number;             // Optional for creation
  eventName: string;
  startingDate: string;         // Use string for ISO date format (e.g. "2025-07-23")
  endDate?: string;             // Optional, can be empty during form submission
  winnerName?: string;
  collegeName: string;
  eventType: string;
  prize?: string;
  status?: string;
  hostelId: HostelMasterList          // Optional: if you want to show hostel name in U
}
