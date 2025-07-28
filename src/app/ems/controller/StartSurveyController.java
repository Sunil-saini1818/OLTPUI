package com.oltp.ems.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.oltp.ems.exception.NotFoundException;
import com.oltp.ems.services.StartSurveyFacade;
import com.oltp.main.entity.TakeSurvey;
//IS
@RestController
@RequestMapping("/ems")
public class StartSurveyController {

	@Autowired
	StartSurveyFacade ssf;
	
	@PostMapping("/startSurvey")
	  public ResponseEntity<String> startSurvey(@RequestBody TakeSurvey tc){
		  try {
			  String result = ssf. addSurvey(tc);
			  if(result.isEmpty()) {
				  throw new NotFoundException("Survey not found for ID: " + tc.getSurveyId());
			  }
			  return ResponseEntity.ok(result);
		  }catch (NotFoundException ex) {
			  return ResponseEntity.status(404).body(ex.getMessage());
		  }catch(Exception e) {
			  e.printStackTrace();
			  return ResponseEntity.internalServerError().body("Error: " + e.getMessage());
		  }
	  }
}
