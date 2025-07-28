package com.oltp.ems.model;

import java.util.UUID;

import javax.persistence.EntityManager;
import javax.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.oltp.main.entity.College;
import com.oltp.main.entity.EmployeeBasic;
import com.oltp.main.entity.Notice;
import com.oltp.main.entityManager.NoticeManager;
//IS
@Component
public class OstNoticeModel {
	@Autowired
	NoticeManager nm;

	public String addSurveyNotice(Notice note) {
//		NoticeManager nm=new NoticeManager();

	    	try {
				nm.createNotice(note);
			} catch (Exception e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
			}
			return "success";
		}
}