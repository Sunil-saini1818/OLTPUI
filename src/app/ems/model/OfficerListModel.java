package com.oltp.ems.model;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.oltp.main.entity.EnquiryReg;
import com.oltp.main.entityManager.EnquiryRegManager;
//IS
@Component
public class OfficerListModel {
	
	@Autowired
	EnquiryRegManager grm;
	
	public List<EnquiryReg> getListOfEnquiry()
	{
		System.out.println("...............in model class");
//		EnquiryRegManager grm=new EnquiryRegManager();
		
		List<EnquiryReg> listEnquiryList;
		listEnquiryList=grm.getEnquiryRegOrdered();
		System.out.println("...............list done");
	System.out.println(".......list"+listEnquiryList);
		return listEnquiryList;
		
	}
	/*public List<EnquiryReg> getListOfEnquiries(int assgnId)
	{
		System.out.println(".........in model class"+assgnId);
		EnquiryRegManager grm=new EnquiryRegManager();
		
		List<EnquiryReg> listR;
		listR=grm.getEnquiryRegByForwardTo(assgnId);
		
		return listR;
		
	}*/
	/*public List<EnquiryRecord> getListOfEnquiryDesc()
	{
		System.out.println("in model class");
		EnquiryRecordManager grmd=new EnquiryRecordManager();
		
		List<EnquiryRecord> list;
		list=grmd.getEnquiryRecordOrdered();
		
		return list;
		
	}
	public List<EnquiryAction> getListOfEnquiryAction(String eid)
	{
		System.out.println("in model class"+eid);
		EnquiryActionManager crm=new EnquiryActionManager();
		
		List<EnquiryAction> list;
		list=crm.getEnquiryActionByEnquiryId(eid);
		System.out.println("--------");
		return list;
		
	}
	public List<EnquiryRecord> getListOfEnquiry1()
	{
		System.out.println("...............in model class");
		EnquiryRecordManager germ=new EnquiryRecordManager();
		
		List<EnquiryRecord> listEnquiryList;
		listEnquiryList=germ.getEnquiryRecordOrdered();
		System.out.println("...............list done");
	System.out.println(".......list"+listEnquiryList);
		return listEnquiryList;
		
	}
	public List<EnquiryAction> getListOfAction()
	{
		System.out.println("...............in model class");
		EnquiryActionManager germ=new EnquiryActionManager();
		
		List<EnquiryAction> listEnquiryList;
		listEnquiryList=germ.getEnquiryActionOrdered();
		System.out.println("...............list done");
	System.out.println(".......list"+listEnquiryList);
		return listEnquiryList;
		
	}*/
	/*public int getReviewOfComplaintAction(String str)
	{
		System.out.println("in model class");
		ComplaintsActionManager cam=new ComplaintsActionManager();
	int review;
		ComplaintsAction listCA;
		listCA=cam.findComplaintsActionByComplainantId("C001");
		
		if(listCA==null)
		{
			review=0;
			System.out.println("listCA"+listCA);
		}
		else
		{
		review=	listCA.getReview();
		}
		System.out.println("review"+review);
		System.out.println(listCA);
		return review;
	
		
	}*/
	
	
	public String generateFeedback(int nreview,String id)
	{
		//generate reminder when user is not satisfied with officer action
		
		System.out.println("In model class"+id);
		System.out.println("ur review counter"+nreview);
		
//		EnquiryRegManager grm=new EnquiryRegManager();
		EnquiryReg gR=grm.findEnquiryRegByEnquiryId(id);
	
	
		try {
			
			grm.updateEnquiryReg(gR);
			
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return null;
		
	}
	public String generateReminderBeforeAction(int newReminder,String id)
	{
		//generate reminder to remind officer to take an action
//		EnquiryRegManager cmam=new EnquiryRegManager();
		System.out.println("In model class"+id);
		System.out.println("ur reminder counter"+newReminder);
		
		EnquiryReg gr=grm.findEnquiryRegByEnquiryId(id);
		
		
		try {
		//cmam.createGrievanceReg(gr);
			grm.updateEnquiryReg(gr);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		
		return null;
		
	}


	
	
/*	public String getEnquiryFeedbackRegister(EnquiryRecord gd)
	{
		EnquiryRecordManager gdm=new EnquiryRecordManager();
		try {
			
		
		gdm.createEnquiryRecord(gd);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return null;
		
		
	}*/
	public String updateEnquiry(String cid,EnquiryReg gr)
	{
//		EnquiryRegManager gdm=new EnquiryRegManager();
		try {
			grm.updateEnquiryReg(gr);
			
		} catch (Exception e) 
		{
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return "success";
		
	}
	public EnquiryReg checkStatus(String eid)
	{
//		EnquiryRegManager grmm=new EnquiryRegManager();
		EnquiryReg gr= grm.findEnquiryRegByEnquiryId(eid);
		return gr;
		
	}
	
}