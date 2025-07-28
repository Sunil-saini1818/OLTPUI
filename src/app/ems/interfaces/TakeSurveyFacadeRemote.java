package com.oltp.ems.interfaces;

import java.util.List;

import com.oltp.main.entity.SurveyQuesBank;
import com.oltp.main.entity.SurveyResult;
import com.oltp.main.entity.TakeSurvey;
//IS
public interface TakeSurveyFacadeRemote {
	TakeSurvey getSurveyPaperByPaperid(int paperid);

	List<SurveyQuesBank> getSurveyPaper(int surveypaperId);

	 List<SurveyResult> getResultObjByStudentIdPaperId(String sid, int pid);

	String updateResultObj(SurveyResult resultObj);

	String createResultSetObj(SurveyResult resultObj);

	List<SurveyQuesBank> getSurveyFormBySurveyId(String surveyid);
}
