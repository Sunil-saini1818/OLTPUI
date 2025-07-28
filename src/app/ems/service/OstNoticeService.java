package com.oltp.ems.service;

import com.oltp.ems.model.OstNoticeModel;
import com.oltp.main.entity.Notice;

/**
 * Session Bean implementation class OstNoticeFacade
 */

public class OstNoticeService {

	OstNoticeModel ostNoticeModel;
    /**
     * Default constructor. 
     */
    public OstNoticeService() {
        // TODO Auto-generated constructor stub
    }

	public String addSurveyNotice(Notice note) {
		OstNoticeModel osm=ostNoticeModel;
		osm.addSurveyNotice(note);
		System.out.println("in session");
			return "success";
		
	}

}
