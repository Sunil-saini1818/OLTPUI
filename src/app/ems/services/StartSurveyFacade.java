package com.oltp.ems.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.oltp.ems.interfaces.StartSurveyFacadeRemote;
import com.oltp.ems.model.StartSurveyModel;
import com.oltp.main.entity.TakeSurvey;
//IS
@Service
public class StartSurveyFacade implements StartSurveyFacadeRemote {

	@Autowired
	StartSurveyModel ssm;
	
	   public StartSurveyFacade() {
	        // TODO Auto-generated constructor stub
	    }

		@Override
		public String addSurvey(TakeSurvey tc) {
//			StartSurveyModel ssm=new StartSurveyModel();
			ssm.addSurvey(tc);
			System.out.println("in session");
				return "success";
			
		}
}
