export interface VisitorRecord {
  visitorId: string;
  firstName: string;
  lastName: string;
  sex?: string;
  address: string;
  emailId?: string;
  contactNumber?: string;
  dateTime?: string; // ISO string from backend
  purpose?: string;
}
