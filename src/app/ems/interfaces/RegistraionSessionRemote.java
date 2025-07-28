package com.oltp.ems.interfaces;

import java.util.List;

import org.springframework.stereotype.Component;

import com.oltp.main.entity.EnquiryReg;

@Component
public interface RegistraionSessionRemote {
	 List<EnquiryReg> getListOfEnquiry();
	 
	 String updateEnquiry( String cid,EnquiryReg gr) ;
	 
	EnquiryReg checkStatus(String Cid);
}