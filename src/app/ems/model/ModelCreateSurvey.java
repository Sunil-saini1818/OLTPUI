package com.oltp.ems.model;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.oltp.main.entity.SurveyComponent;
import com.oltp.main.entity.SurveyQuesBank;
import com.oltp.main.entity.SurveyQuesdetail;
import com.oltp.main.entityManager.SurveyComponentManager;
import com.oltp.main.entityManager.SurveyQuesBankManager;
import com.oltp.main.entityManager.SurveyQuesdetailManager;

@Component
public class ModelCreateSurvey {

	@Autowired
	SurveyComponentManager surveyComponentManager;
	
	@Autowired
	SurveyQuesdetailManager surveyQuesdetailManager;
	
	@Autowired
	SurveyQuesBankManager surveyQuesBankManager;
	
	public String addSurveyComponent(SurveyComponent sc) {
		SurveyComponentManager scm=surveyComponentManager;
		try {
			scm.createSurveyComponent(sc);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
			System.out.println("valuie in jpa");
			
			return "success";
		
	}

	public List<SurveyComponent> getcomponentList() {
		SurveyComponentManager scm1=surveyComponentManager;
		System.out.println("in Madelllllllllllll");
		return scm1.getSurveyComponent();
		// TODO Auto-generated method stub
		
	}

	public String addSurvey(SurveyQuesdetail sq) {
		// TODO Auto-generated method stub
		SurveyQuesdetailManager sqm=surveyQuesdetailManager;
		try {
			sqm.createSurveyQuesdetail(sq);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
			System.out.println("valuie in jpa");
			
			return "success";
			
	}

	public List<SurveyQuesdetail> getsurveyList() {
		SurveyQuesdetailManager sqm=surveyQuesdetailManager;
		System.out.println("valuie in jpa");
			return sqm.getSurveyQuesdetail();		
		
	}

	public List<SurveyQuesBank> getquesList() {
		
		SurveyQuesBankManager sqb=surveyQuesBankManager;
		
			return sqb.getSurveyQuesBank();
		
		
	}

	public String addQuesList(SurveyQuesBank sqb) {
		// TODO Auto-generated method stub
		SurveyQuesBankManager sqm=surveyQuesBankManager ;
		try {
			sqm.createSurveyQuesBank(sqb);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
			System.out.println("valuie in jpa");
			return "success";
	}

	public String updatestatus(SurveyQuesdetail sqd)  {
		
		SurveyQuesdetailManager sqm=surveyQuesdetailManager;
		try {
			sqm.updateSurveyQuesdetail(sqd);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return "success";
		
		
	}

	public String updateFilename(SurveyQuesdetail sqd) {
		
		SurveyQuesdetailManager sqm=surveyQuesdetailManager;
		try {
			sqm.updateSurveyQuesdetail(sqd);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return "success";
	}

	public String startSurvey(SurveyQuesdetail sqd) {
		SurveyQuesdetailManager sqm=surveyQuesdetailManager;
		try {
			sqm.updateSurveyQuesdetail(sqd);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return "success";
		
	}
	/*public TableIdMaxkey findTableIdMaxkeyByTableName(String string) {
		// TODO Auto-generated method stub
		try {
			return new TableIdMaxkeyManager().findTableIdMaxkeyByTableName(string);
		} catch (Exception e) {
			return null;
		}
	}

	public String updateTableIdMaxkey(TableIdMaxkey tm) {
		// TODO Auto-generated method stub
		try {
			return new TableIdMaxkeyManager().updateTableIdMaxkey(tm);
		} catch (Exception e) {
			return null;
		}
	}*/

	public int getSurveyCount() {
		// TODO Auto-generated method stub
		return surveyQuesdetailManager.getSurveyQuesdetail().size();
	}
	
}
