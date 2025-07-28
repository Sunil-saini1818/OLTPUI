package com.oltp.ems.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.oltp.ems.model.ModelCreateSurvey;
import com.oltp.main.entity.SurveyComponent;
import com.oltp.main.entity.SurveyQuesBank;
import com.oltp.main.entity.SurveyQuesdetail;

/**
 * Session Bean implementation class CreateSurveySession
 */
@Service
public class CreateSurveyService  {

ModelCreateSurvey modelcreatesurvey;
    /**
     * Default constructor. 
     */
    public CreateSurveyService() {
        // TODO Auto-generated constructor stub
    }

	public String addSurveyComponent(SurveyComponent sc) {
		ModelCreateSurvey msc=modelcreatesurvey;
		msc.addSurveyComponent(sc);
		System.out.println("in session");
			return "success";
		
	}
	
	
	public  List<SurveyComponent> getcomponentList() {
		ModelCreateSurvey msc=modelcreatesurvey;
		System.out.println("in sessionnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn");
		return msc.getcomponentList();
	}

	
	public String addSurvey(SurveyQuesdetail sq) {
		ModelCreateSurvey msc=modelcreatesurvey;
		msc.addSurvey(sq);
		System.out.println("in session");
			return "success";
		
	}

	
	public List<SurveyQuesdetail> getsurveyList() {
		ModelCreateSurvey msc=modelcreatesurvey;
		System.out.println("in session");
		return msc.getsurveyList();
		
			
	}

	
	public List<SurveyQuesBank> getquesList() {
		ModelCreateSurvey msc=modelcreatesurvey;
		msc.getquesList();
		System.out.println("in session");
		return null;
	}

	
	public String addQuesList(SurveyQuesBank sqb) {
		ModelCreateSurvey msc=modelcreatesurvey;
		msc.addQuesList(sqb);
		System.out.println("in session");
		return "success";
	}

	
	public String updatestatus(SurveyQuesdetail sqd) {
	   
		ModelCreateSurvey msc=modelcreatesurvey;
		msc.updatestatus(sqd);
		System.out.println("in session of udate status");
		return "success";
	}

	public String updateFilename(SurveyQuesdetail sqd) {
		
		ModelCreateSurvey msc=modelcreatesurvey;
		msc.updateFilename(sqd);
		System.out.println("in session of update Filename");
		return "success";
	}

	
	public String startSurvey(SurveyQuesdetail sqd) {
		
		ModelCreateSurvey msc=modelcreatesurvey;
		msc.startSurvey(sqd);
		System.out.println("in session of start Survey");
		return "success";
	}

	
	public int getSurveyCount() {
		// TODO Auto-generated method stub
		return modelcreatesurvey.getSurveyCount();
	}

/*	@Override
	public int getSurveyCount() {
		// TODO Auto-generated method stub
		return new ModelCreateSurvey().getSurveyCount();
	}
*/
	
	

	

}
