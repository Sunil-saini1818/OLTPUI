package com.oltp.ems.model;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.oltp.main.entity.SurveyQuesBank;
import com.oltp.main.entity.SurveyResult;
import com.oltp.main.entity.TakeSurvey;
import com.oltp.main.entityManager.SurveyQuesBankManager;
import com.oltp.main.entityManager.SurveyResultManager;
import com.oltp.main.entityManager.TakeSurveyManager;
//IS
@Component
public class TakeSurveyModel {
 
	@Autowired
	TakeSurveyManager tsm;
	@Autowired
	SurveyQuesBankManager sqbm;
	@Autowired
	SurveyResultManager srm;
	
	public TakeSurvey getSurveyPaperByPaperid(int paperid) {
//		TakeSurveyManager tsm=new TakeSurveyManager();
		return tsm.findTakeSurveyBySurveypaperId(paperid);
		
	}

	public List<SurveyQuesBank> getSurveyPaper(int surveypaperId) {
//		SurveyQuesBankManager sqbm=new SurveyQuesBankManager();
		return sqbm.getSurveyQuesBankOrdered();
	}

	public List<SurveyResult> getResultObjByStudentIdPaperId(String loginid, int pid) {
//	SurveyResultManager srm=new SurveyResultManager();
		return srm.getSurveyResultByLoginIdAndPaperId(loginid, pid);
		
	}

	public String updateResultObj(SurveyResult resultObj) {
//		SurveyResultManager srm=new SurveyResultManager();
		try {
			srm.updateSurveyResult(resultObj);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return "Success";
		// TODO Auto-generated method stub
		
	}

	public String createResultSetObj(SurveyResult resultObj) {
//		SurveyResultManager srm=new SurveyResultManager();
		try {
			srm.createSurveyResult(resultObj);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return "Success";
	}

	public List<SurveyQuesBank> getSurveyFormBySurveyId(String surveyid) {
		System.out.println("in take survey model............................................");
//		SurveyQuesBankManager sqbm=new SurveyQuesBankManager();
		return sqbm.getSurveyQuesBankBySurveyId(surveyid);
		
	}

}