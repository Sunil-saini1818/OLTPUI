package com.oltp.ems.service;

import org.springframework.stereotype.Service;

import com.oltp.ems.model.StartSurveyModel;
import com.oltp.main.entity.TakeSurvey;

/**
 * Session Bean implementation class StartSurveyFacade
 */
@Service
public class StartSurveyService {

	StartSurveyModel startSurveyModel;
    /**
     * Default constructor. 
     */
    public StartSurveyService() {
        // TODO Auto-generated constructor stub
    }

	
	public String addSurvey(TakeSurvey tc) {
		StartSurveyModel ssm=startSurveyModel;
		ssm.addSurvey(tc);
		System.out.println("in session");
			return "success";
		
	}

}
