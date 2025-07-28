package com.oltp.ems.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.oltp.ems.exception.NotFoundException;
import com.oltp.ems.services.OstNoticeFacade;
import com.oltp.main.entity.Notice;
 //IS
@RestController
@RequestMapping("/ems/OstNotice")
public class OstNoticeController {
  @Autowired
  OstNoticeFacade ost;
  
  @PostMapping("/addSurveyNotice")
  public ResponseEntity<String> addSurveyNotice(@RequestBody Notice note){
	  try {
		  String result = ost.addSurveyNotice(note);
		  if(result.isEmpty()) {
			  throw new NotFoundException("Notice not found for the Id "+ note.getId());
		  }
		  return ResponseEntity.ok(result);
	  }catch(NotFoundException n) {
		  return ResponseEntity.status(404).body(n.getMessage());
	  }
	  
	  catch(Exception e) {
		  e.printStackTrace();
		  return ResponseEntity.internalServerError().body("Error: " + e.getMessage());
	  }
  }
}
