package com.oltp.ems.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import com.oltp.ems.interfaces.OstNoticeFacadeRemote;
import com.oltp.ems.model.OstNoticeModel;
import com.oltp.main.entity.Notice;
//IS
@Service
public class OstNoticeFacade implements OstNoticeFacadeRemote {

	@Autowired
	OstNoticeModel osm;
	
	@Override
	public String addSurveyNotice(Notice note) {
		// TODO Auto-generated method stub
//		OstNoticeModel osm=new OstNoticeModel();
		osm.addSurveyNotice(note);
		System.out.println("in session");
			return "success";
		
	}
 
}
