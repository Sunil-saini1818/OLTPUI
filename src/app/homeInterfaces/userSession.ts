import { College } from "./College"

export interface UserSession{
    message : String
    userid : String
    // uid : University
    // note : Notice
    LMSRegistration : boolean
    role : String
    ExamHead : boolean
    ExamUser : boolean
    universityAdmin : boolean
    CollegeStudent : boolean
    admin : boolean
    gmsadmin : boolean
    GMSUser : boolean
    universityhr : boolean
    collegeadmin : boolean
    universityAcademic : boolean
    UniversityCOE : boolean
    UniversityECELL : boolean
    UniversitySCM : boolean
    Student : boolean
    Faculty : boolean
    HRMSAdmin : boolean
    HRMSclerk : boolean
    EMSAdmin : boolean
    LMSAdmin : boolean
    TPMSAdmin : boolean
    TMSAdmin : boolean
    FCMAdmin : boolean
    FCMClerk : boolean
    SMSAdmin : boolean
    COETree : boolean
    ExtStudent : boolean
    // AssignId : int
    cuid : College
    collegename : String
    // roleAssignment : RoleAssignment
    HODTree : boolean
    Issuer : boolean
    SMSUser : boolean
    TMSUser : boolean
    TPMSUser : boolean
    profile : boolean
    typen0 : boolean
    typen2 : boolean
    typen3 : boolean
    typen4 : boolean
    typen5 : boolean
    typen6 : boolean
    typen7 : boolean
    typen8 : boolean
    typen9 : boolean
    typen10 : boolean
    typen11 : boolean
    StudentRegistration : boolean
    TypeOfAccess : String
    createNotice : boolean
    timetable : boolean
    ostAdminTree : boolean
}