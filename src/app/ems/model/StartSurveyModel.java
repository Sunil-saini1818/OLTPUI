package com.oltp.ems.model;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.oltp.main.entity.TakeSurvey;
import com.oltp.main.entityManager.TakeSurveyManager;
//IS
@Component
public class StartSurveyModel {
  
	@Autowired
	TakeSurveyManager tcm;
	
	
	public String addSurvey(TakeSurvey tc) {
		// TODO Auto-generated method stub
		
//		TakeSurveyManager tcm=new TakeSurveyManager();
		try {
			tcm.createTakeSurvey(tc);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		
		
		return "success";
	}
}