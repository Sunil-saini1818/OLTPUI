package com.oltp.ems.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.oltp.ems.exception.InvalidParameterException;
import com.oltp.ems.exception.NotFoundException;
import com.oltp.ems.services.TakeSurveyFacade;
import com.oltp.main.entity.SurveyComponent;
import com.oltp.main.entity.SurveyQuesBank;
import com.oltp.main.entity.SurveyResult;
import com.oltp.main.entity.TakeSurvey;
import com.oltp.main.entity.VisitorRecord;
//IS
@RestController
@RequestMapping("/ems/takeSurvey")
public class TakeSurveyController {
  @Autowired
  TakeSurveyFacade tsf;
  
  @GetMapping("/getSurveyPaperByPaperId")
  public TakeSurvey getSurveyPaperByPaperId(@RequestParam int paperid) {
	  if (paperid <= 0) {
	        throw new InvalidParameterException("Paper ID must be positive");
	    }
	 try {
		 TakeSurvey res =  tsf.getSurveyPaperByPaperid(paperid);
		  return res;
	 }catch(Exception e) {
		 e.printStackTrace();
		 return null;
	 }
  }
  
//  @GetMapping("/visitorsList")
//  public ResponseEntity<List<VisitorRecord>> getAllVisitors() {
//  	   List<VisitorRecord> visitors = register.getVidList();
//  	   HttpHeaders header = new HttpHeaders();
//  	   header.add("responded", "userController");
//  	   
//      return ResponseEntity.accepted().headers(header).body(visitors);
//  }
  
  @GetMapping("/getSurveyPaper")
  public ResponseEntity<List<SurveyQuesBank>> getSurveyPaper(@RequestParam int surveypaperId) {
		 List<SurveyQuesBank>myList = tsf.getSurveyPaper(surveypaperId);
		   if (myList == null || myList.isEmpty()) {
		        throw new NotFoundException("Survey questions not found for the given survey paper");
		    }
		 return ResponseEntity.ok(myList);
  }
	
  @GetMapping("/getResultObjByloginIdPaperId")
  public ResponseEntity<List<SurveyResult>> getResultObjByloginIdPaperId(@RequestParam String loginid,@RequestParam int pid) {
	
		  if (pid <= 0 || loginid.isEmpty()) {
		        throw new InvalidParameterException("Paper ID and survey id must be positive");
		    }
		  try {
				 List<SurveyResult>resList = tsf.getResultObjByStudentIdPaperId(loginid, pid);
				      return ResponseEntity.ok(resList);
			 }catch(Exception e) {
				 e.printStackTrace();
				 return null;
			 }
  }
  
  @PutMapping("/updateResultObj")
  public ResponseEntity<String> updateResultObj(@RequestBody SurveyResult resultObj){
	  try {
		  String result = tsf. updateResultObj(resultObj);
		  if(result != null && result.isEmpty()) {
			  throw new NotFoundException("Result not found for ID: " +  resultObj.getResultid());
		  }
		  return ResponseEntity.ok(result);
	  }catch (NotFoundException ex) {
		  return ResponseEntity.status(404).body(ex.getMessage());
	  }catch(Exception e) {
		  e.printStackTrace();
		  return ResponseEntity.internalServerError().body("Error: " + e.getMessage());
	  }
  }
  
  @PostMapping("/createResultSet")
  public ResponseEntity<String> createResultSet(@RequestBody SurveyResult resultObj){
	  try {
		  String result = tsf. createResultSetObj(resultObj);
		  if (result != null && !result.isEmpty()) {
			  return ResponseEntity.ok(result);
	        }else {
	            throw new NotFoundException("Result not found for ID: " +  resultObj.getResultid());
	        }

//	        return ResponseEntity.ok(result);
	    } catch (NotFoundException ex) {
	  
	        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
	    } catch (Exception e) {
	        e.printStackTrace();
	        return ResponseEntity.internalServerError().body("Error: " + e.getMessage());
	    }
  }
  
  @GetMapping("/getSurveyFormBySurveyId")
  public ResponseEntity<List<SurveyQuesBank>> getSurveyFormBySurveyId(@RequestParam String surveyid) {
		 List<SurveyQuesBank>myList = tsf.getSurveyFormBySurveyId(surveyid);
		   if (myList == null || myList.isEmpty()) {
		        throw new NotFoundException("Form with given Id not found for the given survey paper");
		    }
		 return ResponseEntity.ok(myList);
  }
  
}
