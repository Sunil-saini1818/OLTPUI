package com.oltp.ems.exception;
//IS
public class EnquiryProcessingException extends RuntimeException {
    public EnquiryProcessingException(String message) {
        super(message);
    }

    public EnquiryProcessingException(String message, Throwable cause) {
        super(message, cause);
    }
}
