package com.oltp.ems.service;


import java.util.List;

import org.springframework.stereotype.Service;

import com.oltp.ems.model.RegistrationModel;
import com.oltp.main.entity.EnquiryReg;
import com.oltp.main.entity.VisitorRecord;
import com.oltp.main.entityManager.VisitorRecordManager;

/**
 * Session Bean implementation class RegistraionSession
 */
@Service
public class RegistrationSessionService  {

	RegistrationModel registrationModel;
	
	//OfficerList ofl=new OfficerList();
    /**
     * Default constructor. 
     */
    public RegistrationSessionService() {
        // TODO Auto-generated constructor stub
    }
  

    public List<VisitorRecord> getVidList() {
		// TODO Auto-generated method stub
		System.out.println("..........in facade");
		RegistrationModel rm=registrationModel;
		List<VisitorRecord>r=rm.getVidList();
		return r;
	}

	/*@Override
	public List<EnquiryReg> getListOfEnquiryByStatus(String status) {
	OfficerList oList=new OfficerList();
	List <EnquiryReg> list=oList.getListOfEnquiry(status);
		return list;
	}*/

	public String show(EnquiryReg actionTaken) {
		//OfficerList oList=new OfficerList();
		
		return null;
	}

	

	
	
	/*@Override
	public String updateEnquiry(String cid, EnquiryReg gr) {
		ofl.updateEnquiry(cid, gr);
		return "success";
	}
*/

	/*@Override
	public List<EnquiryReg> getListOfEnquiry() {
		List <EnquiryReg> list=ofl.getListOfEnquiry();
		return list;
	}
	

	@Override
	public EnquiryReg checkStatus(String Cid) {
		EnquiryReg gr=ofl.checkStatus(Cid);
		return gr ;
	}
	
	
*/	
	
	public String generateEnquiry_ID() {
		// TODO Auto-generated method stub
		return null;
	}
	
	public String[][] getEnquiryAcademic(String answer) {
		// TODO Auto-generated method stub
		return null;
	}

	public String[] getEnquiryAddress(String answer) {
		// TODO Auto-generated method stub
		return null;
	}
	
	public String getEnquiryContact(String contact) {
		// TODO Auto-generated method stub
		return null;
	}
	
	public String getEnquiryRecord(String record) {
		// TODO Auto-generated method stub
		return null;
	}
	
	public String getEnquiryRecord(String record, String enquiryID, String dept) {
		// TODO Auto-generated method stub
		return null;
	}
	
	public String[] getProspectusEnquiry(String answer) {
		// TODO Auto-generated method stub
		return null;
	}
	
	
	public String VisitorRegister(VisitorRecord vr){
		// TODO Auto-generated method stub
		try {
			return registrationModel.VisitorRegister(vr);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return null;
	}

	
	public String getEnquiryRegister(EnquiryReg gr) {
	  try{
		  System.out.println("...................in facade");
			 return registrationModel.getEnquiryRegister(gr);
	  }
	  catch (Exception e) {
		// TODO: handle exception
		  e.printStackTrace();
	}
	return null;		
}





	public VisitorRecord getVisitorVerification(int i) {
		// TODO Auto-generated method stub
		return null;
	}


	


	public String getVisitorRecord(VisitorRecordManager vr) {
		// TODO Auto-generated method stub
		return null;
	}


	public List<EnquiryReg> getListOfEnquiries(int assgnid) {
		// TODO Auto-generated method stub
		return null;
	}


	public List<EnquiryReg> getListOfEnquiryByForward() {
		// TODO Auto-generated method stub
		return null;
	}


	public String checklogin(String cr) {
		// TODO Auto-generated method stub
		return null;
	}


	public List<EnquiryReg> getAllEnquiry() {
		// TODO Auto-generated method stub
		return null;
	}


	public EnquiryReg checkStatus(String Cid) {
		// TODO Auto-generated method stub
		return null;
	}


	public List<EnquiryReg> getListOfEnquiry() {
		 RegistrationModel rm=registrationModel;
		// TODO Auto-generated method stub
		 try {
			 rm.getListOfEnquiry();
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return null;
	}


	public String updateEnquiry(EnquiryReg gr)  {
		 
			  System.out.println("...................in facade");
			  RegistrationModel rm=registrationModel;
				 try {
					 rm.updateEnquiry(gr);
				} catch (Exception e) {
					// TODO Auto-generated catch block
					e.printStackTrace();
				}
				return	"success"; 
		
		// TODO Auto-generated method stub
		
		
	}

	public List<EnquiryReg> getListOfEnquiryByStatus(String status) {
		// TODO Auto-generated method stub
		return null;
	}


	
	public String getVisitorRecord(VisitorRecord vr) {
		// TODO Auto-generated method stub
		return null;
	}



}