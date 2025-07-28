package com.oltp.ems.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.oltp.ems.interfaces.RegistraionSessionRemote;
import com.oltp.ems.model.RegisterationModel;
import com.oltp.main.entity.EnquiryReg;
import com.oltp.main.entity.VisitorRecord;
import com.oltp.main.entityManager.VisitorRecordManager;

@Service
public class RegisterationService implements RegistraionSessionRemote {
	  @Autowired
	   RegisterationModel registerationModel;

	  
	  
	  @Override
	public List<VisitorRecord> getVidList() {
		// TODO Auto-generated method stub
		System.out.println("..........in facade");
		List<VisitorRecord>r=registerationModel.getVidList();
		return r;
	}

	/*@Override
	public List<EnquiryReg> getListOfEnquiryByStatus(String status) {
	OfficerList oList=new OfficerList();
	List <EnquiryReg> list=oList.getListOfEnquiry(status);
		return list;
	}*/

	  @Override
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
	@Override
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
	
	@Override
	public String VisitorRegister(VisitorRecord vr){
		// TODO Auto-generated method stub
		try {
			return registerationModel.VisitorRegister(vr);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return null;
	}
	@Override
	public String getEnquiryRegister(EnquiryReg gr) {
	  try{
		  System.out.println("...................in facade");
			 return registerationModel.getEnquiryRegister(gr);
	  }
	  catch (Exception e) {
		// TODO: handle exception
		  e.printStackTrace();
	}
	return null;		
}





//	public oltp.jpa.sms.entity.VisitorRecord getVisitorVerification(int i) {
//		// TODO Auto-generated method stub
//		return null;
//	}


	


	public String getVisitorRecord(VisitorRecordManager vr) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public List<EnquiryReg> getListOfEnquiries(int assgnid) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public List<EnquiryReg> getListOfEnquiryByForward() {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public String checklogin(String cr) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public List<EnquiryReg> getAllEnquiry() {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public EnquiryReg checkStatus(String Cid) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public List<EnquiryReg> getListOfEnquiry() {
		// TODO Auto-generated method stub
		 try {
			 registerationModel.getListOfEnquiry();
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return null;
	}


	@Override
	public String updateEnquiry(EnquiryReg gr)  {
		 
			  System.out.println("...................in facade");
	
				 try {
					 registerationModel.updateEnquiry(gr);
				} catch (Exception e) {
					// TODO Auto-generated catch block
					e.printStackTrace();
				}
				return	"success"; 
		
		// TODO Auto-generated method stub
		
		
	}

	@Override
	public List<EnquiryReg> getListOfEnquiryByStatus(String status) {
		// TODO Auto-generated method stub
		return null;
	}


	

	@Override
	public String getVisitorRecord(com.oltp.main.entity.VisitorRecord vr) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public VisitorRecord getVisitorVerification(int i) {
		// TODO Auto-generated method stub
		return null;
	}




}
