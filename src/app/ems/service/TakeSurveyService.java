package com.oltp.ems.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.oltp.ems.model.TakeSurveyModel;
import com.oltp.main.entity.SurveyQuesBank;
import com.oltp.main.entity.SurveyResult;
import com.oltp.main.entity.TakeSurvey;

@Service
public class TakeSurveyService {

	@Autowired
	TakeSurveyModel takeSurveyModel;
	
    /**
     * Default constructor. 
     */
    public TakeSurveyService() {
        // TODO Auto-generated constructor stub
    }


	public TakeSurvey getSurveyPaperByPaperid(int paperid) {
		TakeSurveyModel tsm=takeSurveyModel;
		tsm.getSurveyPaperByPaperid(paperid);
		return null;
	}

	/*@Override
	public List<SurveyQuesBank> getSurveyPaper(TakeSurvey testpaperObj) {
		TakeSurveyModel tsm=new TakeSurveyModel();
		tsm.getSurveyPaper(testpaperObj);
		
		return null;
	}*/

	public SurveyResult getResultObjByStudentIdPaperId(String sid, int pid) {
		TakeSurveyModel tsm=takeSurveyModel;
		tsm.getResultObjByStudentIdPaperId(sid,pid);
		return null;
	}

	
	public String updateResultObj(SurveyResult resultObj) {
		TakeSurveyModel tsm=takeSurveyModel;
		tsm.updateResultObj(resultObj);
		return null;
	}


	public String createResultSetObj(SurveyResult resultObj) {
		TakeSurveyModel tsm=takeSurveyModel;
		tsm.createResultSetObj(resultObj);
		return null;
	}

	
	public List<SurveyQuesBank> getSurveyPaper(TakeSurvey testpaperObj) {
		// TODO Auto-generated method stub
		TakeSurveyModel tsm=takeSurveyModel;
		tsm.getSurveyPaper(testpaperObj);
		return null;
	}

	

	
	public List<SurveyQuesBank> getSurveyFormBySurveyId(String surveyid) {
		// TODO Auto-generated method stub
		System.out.println("in take survey facade...............................................");
		TakeSurveyModel tsm=takeSurveyModel;
		return tsm.getSurveyFormBySurveyId(surveyid);
	}

}
