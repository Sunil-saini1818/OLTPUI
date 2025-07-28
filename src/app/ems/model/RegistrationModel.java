package com.oltp.ems.model;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.oltp.main.entity.EnquiryReg;
import com.oltp.main.entity.TableIdMaxkey;
import com.oltp.main.entity.VisitorRecord;
import com.oltp.main.entityManager.EnquiryRegManager;
import com.oltp.main.entityManager.TableIdMaxkeyManager;
import com.oltp.main.entityManager.VisitorRecordManager;
@Component

public class RegistrationModel {

	@Autowired
	EnquiryRegManager enquiryRegManager;
	
	TableIdMaxkey tableIdMaxkey;
	
	@Autowired
	TableIdMaxkeyManager tableIdMaxkeyManager;
	
	@Autowired
	VisitorRecordManager visitorRecordManager;
	
	public String getEnquiryRegister(EnquiryReg cr) throws Exception
	{ 
		
	EnquiryRegManager crm=enquiryRegManager;
	System.out.println(".......in model");
	TableIdMaxkey tim= tableIdMaxkey;
	TableIdMaxkeyManager tm= tableIdMaxkeyManager;
	tim= tm.findTableIdMaxkeyByTableName("Enquiry_Reg");
	System.out.println("in tableidmaxkey"+tim);
	long id= tim.getMaxPrimaryKey();	
	System.out.println("id"+id);
	id=id+1;
	tim.setMaxPrimaryKey(id);
	System.out.println("....... max table in model class");
	
	  try {  
		  crm.createEnquiryReg(cr);
		  tm.updateTableIdMaxkey(tim);
		} catch (Exception e) {
		// TODO Auto-generated catch block
		e.printStackTrace();
		}
		 return  "sucess"; 
	}
	public String VisitorRegister(VisitorRecord vr) throws Exception{
		
		VisitorRecordManager reg = visitorRecordManager;
		try {
			//return reg.createVisitorRecord(vr);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		System.out.println("In model class "+ vr);
		 return reg.createVisitorRecord(vr);
	}
public List<VisitorRecord> getVidList()
{
	System.out.println("...............in model class");
	VisitorRecordManager germ=visitorRecordManager;
	
	List<VisitorRecord> listvidList;
	listvidList= germ.getVisitorRecordOrdered();
	System.out.println("...............list done");
System.out.println(".......list"+listvidList);
	return listvidList;
	
}

public String updateEnquiry(EnquiryReg cr) throws Exception 
{ 
	
EnquiryRegManager crm=enquiryRegManager;
System.out.println(".......in model");

 try {
	
} catch (Exception e) {
	// TODO Auto-generated catch block
	e.printStackTrace();
}
	return  crm.updateEnquiryReg(cr); 
}

public List<EnquiryReg> getListOfEnquiry() throws Exception{
	
	EnquiryRegManager reg = enquiryRegManager;
	try {
		//return reg.createVisitorRecord(vr);
	} catch (Exception e) {
		// TODO Auto-generated catch block
		e.printStackTrace();
	}
	System.out.println("In model class ");
	 return reg.getEnquiryRegOrdered();
}
}