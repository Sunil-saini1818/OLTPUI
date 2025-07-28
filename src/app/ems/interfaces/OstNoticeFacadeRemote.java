package com.oltp.ems.interfaces;
//IS
import org.springframework.stereotype.Component;

import com.oltp.main.entity.Notice;

//import com.oltp.main.entity.Notice;

@Component
public interface OstNoticeFacadeRemote {
	String addSurveyNotice(Notice note);
}
