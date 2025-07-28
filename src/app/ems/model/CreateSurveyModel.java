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
public class CreateSurveyModel {
	@Autowired
	SurveyComponentManager scm;
	@Autowired
	SurveyQuesdetailManager sqm;
	@Autowired
	SurveyQuesBankManager sqb;
	public String addSurveyComponent(SurveyComponent sc) {
//		SurveyComponentManager scm=new SurveyComponentManager();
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
//		SurveyComponentManager scm1=new SurveyComponentManager();
		System.out.println("in Madelllllllllllll");
		return scm.getSurveyComponent();
		// TODO Auto-generated method stub
		
	}

	public String addSurvey(SurveyQuesdetail sq) {
		// TODO Auto-generated method stub
//		SurveyQuesdetailManager sqm=new SurveyQuesdetailManager();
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
//		SurveyQuesdetailManager sqm=new SurveyQuesdetailManager();
		System.out.println("valuie in jpa");
			return sqm.getSurveyQuesdetail();		
		
	}

	public List<SurveyQuesBank> getquesList() {
		
//		SurveyQuesBankManager sqb=new SurveyQuesBankManager();
		
			return sqb.getSurveyQuesBank();
		
		
	}

	public String addQuesList(SurveyQuesBank sq) {
		// TODO Auto-generated method stub
//		SurveyQuesBankManager sqm=new SurveyQuesBankManager() ;
		   try {
			   sqb.createSurveyQuesBank(sq);
	        } catch (Exception e) {
	            e.printStackTrace();
	        }
	        System.out.println("value in jpa");
	        return "success";
	}

	public String updatestatus(SurveyQuesdetail sqd)  {
		
//		SurveyQuesdetailManager sqm=new SurveyQuesdetailManager();
		try {
			sqm.updateSurveyQuesdetail(sqd);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return "success";
		
		
	}

	public String updateFilename(SurveyQuesdetail sqd) {
		
//		SurveyQuesdetailManager sqm=new SurveyQuesdetailManager();
		try {
			sqm.updateSurveyQuesdetail(sqd);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return "success";
	}

	public String startSurvey(SurveyQuesdetail sqd) {
//		SurveyQuesdetailManager sqm=new SurveyQuesdetailManager();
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
		return sqm.getSurveyQuesdetail().size();
	}
}
