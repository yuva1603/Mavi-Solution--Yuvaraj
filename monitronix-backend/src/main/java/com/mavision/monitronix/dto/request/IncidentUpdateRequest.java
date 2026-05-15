package com.mavision.monitronix.dto.request;

public class IncidentUpdateRequest {
    private String title;
    private String description;
    private String status;
    private String updateMessage;

    public String getTitle() { 
        return title; 
    }
    public void setTitle(String title) { 
        this.title = title; 
    }
    
    public String getDescription() { 
        return description; 
    }
    public void setDescription(String description) { 
        this.description = description; 
    }
    
    public String getStatus() { 
        return status; 
    }
    public void setStatus(String status) { 
        this.status = status; 
    }
    
    public String getUpdateMessage() { 
        return updateMessage; 
    }
    public void setUpdateMessage(String updateMessage) { 
        this.updateMessage = updateMessage; 
    }
}
