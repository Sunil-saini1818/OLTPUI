package com.oltp.ems.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.oltp.ems.interfaces.TakeSurveyFacadeRemote;
import com.oltp.ems.model.TakeSurveyModel;
import com.oltp.main.entity.SurveyQuesBank;
import com.oltp.main.entity.SurveyResult;
import com.oltp.main.entity.TakeSurvey;
//IS
@Service
public class TakeSurveyFacade implements TakeSurveyFacadeRemote {
	@Autowired
	TakeSurveyModel tsm;
	 public TakeSurveyFacade() {
	        // TODO Auto-generated constructor stub
	    }

		@Override
		public TakeSurvey getSurveyPaperByPaperid(int paperid) {
//			TakeSurveyModel tsm=new TakeSurveyModel();
			return tsm.getSurveyPaperByPaperid(paperid);
			
		}

		/*@Override
		public List<SurveyQuesBank> getSurveyPaper(TakeSurvey testpaperObj) {
			TakeSurveyModel tsm=new TakeSurveyModel();
			tsm.getSurveyPaper(testpaperObj);
			
			return null;
		}*/

		@Override
		public  List<SurveyResult> getResultObjByStudentIdPaperId(String loginid, int pid) {
//			TakeSurveyModel tsm=new TakeSurveyModel();
			return tsm.getResultObjByStudentIdPaperId(loginid,pid);
			
		}

		@Override
		public String updateResultObj(SurveyResult resultObj) {
//			TakeSurveyModel tsm=new TakeSurveyModel();
			tsm.updateResultObj(resultObj);
			return "sucess";
		}

		@Override
		public String createResultSetObj(SurveyResult resultObj) {
//			TakeSurveyModel tsm=new TakeSurveyModel();
			tsm.createResultSetObj(resultObj);
			return "success";
		}

		@Override
		public List<SurveyQuesBank> getSurveyPaper(int surveypaperId) {
			// TODO Auto-generated method stub
//			TakeSurveyModel tsm=new TakeSurveyModel();
			return tsm.getSurveyPaper(surveypaperId);
			
		}

		

		@Override
		public List<SurveyQuesBank> getSurveyFormBySurveyId(String surveyid) {
			// TODO Auto-generated method stub
			System.out.println("in take survey facade...............................................");
//			TakeSurveyModel tsm=new TakeSurveyModel();
			return tsm.getSurveyFormBySurveyId(surveyid);
		}


}
