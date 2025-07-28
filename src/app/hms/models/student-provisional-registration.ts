export interface StudentProvisionalRegistration {
    regNo: number;
  firstName: string;
  lastName: string;
  gender: string;
  dob: Date;
  category: string;
  caste: string;
  religion: string;
  nationality: string;
  fathersName: string;
  mothersName: string;
  permanentAddress: string;
  postalCode: string;
  city: string;
  state: string;
  mobileNoSelf: string;
  telNoHome: string;
  email: string;
  fathersOccupation: string;
  officeAddress: string;
  officeTelNo: string;
  mobileNoFather: string;
  panNo: string;
  mothersOccupation: string;

  rollNo10th: string;
  board10th: string;
  yearOfPassing10th: string;
  instituteWherePassed10th: string;
  marksObtained10th: string;
  marksMaximum10th: string;
  aggregatePercentage10th: string;

  rollNo12th: string;
  board12th: string;
  yearOfPassing12th: string;
  instituteWherePassed12th: string;
  marksObtained12th: string;
  marksMaximum12th: string;
  aggregatePercentage12th: string;
  pcm12th: string;

  othersRollNo: string;
  othersUniversity: string;
  othersYearOfPassing: string;
  othersInstituteWherePassed: string;
  othersMarksObtained: string;
  othersMarksMaximum: string;
  othersAggregate: string;

  localGaurdianAddress: string;
  localGaurdianName: string;
  localGaurdianPostalCode: string;
  localGaurdianMobileNo: string;

  presentLocalAddress: string;
  presentLocalPostalCode: string;
  presentLocalMobileNo: string;

  hostelFacility: string;
  busFacility: string;
  registrationDate: Date;

  // optional relationships
  coursefeerecordList?: any[];
  batchId?: any;
}
