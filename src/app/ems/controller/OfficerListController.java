package com.oltp.ems.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.oltp.ems.exception.EnquiryProcessingException;
import com.oltp.ems.exception.InvalidParameterException;
import com.oltp.ems.exception.NotFoundException;
import com.oltp.ems.services.OfficerListFacade;
import com.oltp.main.entity.EnquiryReg;
//IS
@RestController
@RequestMapping("/ems/officeList")
public class OfficerListController {
  
	@Autowired
	OfficerListFacade ol;
	
	 @GetMapping("/getAllEnquiries")
	    public ResponseEntity<List<EnquiryReg>> getAllEnquiries() {
	        try {
	            List<EnquiryReg> enquiries = ol.getListOfEnquiry();
	            if(enquiries == null && enquiries.isEmpty()) {
	            	throw new NotFoundException("Survey questions not found for the given survey paper");
	            }
	            return ResponseEntity.ok(enquiries);
	        } catch (Exception e) {
	            e.printStackTrace();
	            return ResponseEntity.internalServerError().build();
	        }
	    }

	    @GetMapping("/checkEnquiryStatus/{eid}")
	    public ResponseEntity<EnquiryReg> checkEnquiryStatus(@PathVariable String eid) {
	        try {
	            EnquiryReg enquiry = ol.checkStatus(eid);
	            if (enquiry != null) {
	                return ResponseEntity.ok(enquiry);
	            } else {
	            	throw new NotFoundException("enquiry not found for the given id");
	            }
	        } catch (Exception e) {
	            e.printStackTrace();
	            return ResponseEntity.internalServerError().build();
	        }
	    }


	    @PutMapping("/updateEnquiry")
	    public ResponseEntity<String> updateEnquiry(@RequestParam String cid, @RequestBody EnquiryReg gr) {
	        try {
	            String result = ol.updateEnquiry(cid, gr);
	            return ResponseEntity.ok(result);
	        } catch (Exception e) {
	            e.printStackTrace();
	            return ResponseEntity.internalServerError().body("Update failed");
	        }
	    }
	    
	    @PostMapping("/generateFeedback")
	    public ResponseEntity<String> generateFeedback(@RequestParam int nreview, @RequestParam String id) {
	    	if(nreview <= 0 || id == null) {
	    		 throw new InvalidParameterException("nreview and  id must be positive");
	    	}
	        try {
	            ol.generateFeedback(nreview, id);
	            return ResponseEntity.ok("Feedback processed successfully.");
	        } catch (Exception e) {
	            e.printStackTrace();
	            return ResponseEntity.status(500).body("Error processing feedback.");
	        }
	    }

	    @PostMapping("/generateReminderBeforeAction")
	    public ResponseEntity<String> generateReminderBeforeAction(@RequestParam int newReminder, @RequestParam String id) {
	        try {
	           ol.generateReminderBeforeAction(newReminder, id);
	            return ResponseEntity.ok("Reminder generated successfully.");
	        }catch (EnquiryProcessingException e) {
	            return ResponseEntity.status(400).body("Error: " + e.getMessage());
	        } catch (Exception e) {
	            return ResponseEntity.status(500).body("Internal server error.");
	        }
	    }
}
