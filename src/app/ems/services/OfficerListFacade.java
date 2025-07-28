package com.oltp.ems.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.oltp.ems.interfaces.RegistraionSessionRemote;
import com.oltp.ems.model.OfficerListModel;
import com.oltp.main.entity.EnquiryReg;
//IS
@Service
public class OfficerListFacade implements RegistraionSessionRemote {
  @Autowired
  OfficerListModel om;
  
  
	@Override
	public List<EnquiryReg> getListOfEnquiry() {
		// TODO Auto-generated method stub
		 System.out.println("...................in facade");
			
			return om.getListOfEnquiry();
		
	}
	@Override
	public EnquiryReg checkStatus(String Cid) {
		// TODO Auto-generated method stub
		return om.checkStatus(Cid);
	}
	
	@Override
	public String updateEnquiry(String cid,EnquiryReg gr)  {
		 
			  System.out.println("...................in facade");
	
				 try {
					 om.updateEnquiry(cid,gr);
				} catch (Exception e) {
					// TODO Auto-generated catch block
					e.printStackTrace();
				}
				return	"success"; 
		
		// TODO Auto-generated method stub
		
	}
	
	 public String generateFeedback(int nreview, String id) {
	      return om.generateFeedback(nreview,id);
	    }

	    
	    public String generateReminderBeforeAction(int newReminder, String id) {
	    	return om.generateReminderBeforeAction(newReminder, id);
	    }
}
