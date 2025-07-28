export interface LibraryDetails {
  // define the structure according to your backend response
 
  libId: string;
  collegeId: string;
  libName: string;
  carpetArea: number;
  date: Date;            // Date as ISO string (convert on client if needed)
  accessionNo: number;
  noOfStudent: number;
  initialVolume: number;
  avgAddBook: number;
  noOfTechJournals: number;
  noOfSections: number;
  readingSection: string;
  digitalLibrary: string;
  // add other fields you expect
}