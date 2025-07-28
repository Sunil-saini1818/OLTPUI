package com.oltp.ems.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.oltp.ems.interfaces.CreateSurveySessionRemote;
import com.oltp.ems.model.CreateSurveyModel;
import com.oltp.main.entity.SurveyComponent;
import com.oltp.main.entity.SurveyQuesBank;
import com.oltp.main.entity.SurveyQuesdetail;

@Service
public class CreateSurveyService implements CreateSurveySessionRemote{
	@Autowired
	CreateSurveyModel msc;
	
	@Override
	public String addSurveyComponent(SurveyComponent sc) {
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		msc.addSurveyComponent(sc);
		System.out.println("in session");
			return "success";
		
	}
	@Override
	public  List<SurveyComponent> getcomponentList() {
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		System.out.println("in sessionnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn");
		return msc.getcomponentList();
	}

	@Override
	public String addSurvey(SurveyQuesdetail sq) {
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		msc.addSurvey(sq);
		System.out.println("in session");
			return "success";
		
	}

	@Override
	public List<SurveyQuesdetail> getsurveyList() {
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		System.out.println("in session");
		return msc.getsurveyList();
		
			
	}

	@Override
	public List<SurveyQuesBank> getquesList() {
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		msc.getquesList();
		System.out.println("in session");
		return null;
	}
	@Override
	public String addQuesList(SurveyQuesBank sq) {
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		msc.addQuesList(sq);
		System.out.println("in session");
		return "success";
	}

	@Override
	public String updatestatus(SurveyQuesdetail sqd) {
	   
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		msc.updatestatus(sqd);
		System.out.println("in session of udate status");
		return "success";
	}

	@Override
	public String updateFilename(SurveyQuesdetail sqd) {
		
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		msc.updateFilename(sqd);
		System.out.println("in session of update Filename");
		return "success";
	}

	@Override
	public String startSurvey(SurveyQuesdetail sqd) {
		
//		ModelCreateSurvey msc=new ModelCreateSurvey();
		msc.startSurvey(sqd);
		System.out.println("in session of start Survey");
		return "success";
	}
	@Override
	public int getSurveyCount() {
		// TODO Auto-generated method stub
		return msc.getSurveyCount();
	}

/*	@Override
	public int getSurveyCount() {
		// TODO Auto-generated method stub
		return new ModelCreateSurvey().getSurveyCount();
	}
*/
	
}
