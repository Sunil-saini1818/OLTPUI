package com.oltp.ems.interfaces;

import org.springframework.stereotype.Component;

import com.oltp.main.entity.TakeSurvey;

//IS
@Component
public interface StartSurveyFacadeRemote {

	String addSurvey(TakeSurvey tc);
}
