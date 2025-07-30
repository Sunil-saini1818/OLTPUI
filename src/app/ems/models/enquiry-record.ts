export interface EnquiryRecord {
  enquiryId: string;
  realatedDept: string;
  enquiryDate: string;  // or Date if you prefer
  enquiryDesc: string;
  visitorId: string;
  enquiryAction?: string;
  forwardTo?: string;
  actionDate?: string;
  collegeId?: string;
  document?: Blob;
}
