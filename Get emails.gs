function getGmailEmails() {
var label = GmailApp.getUserLabelByName('TEST');
var threads = label.getThreads();

//var threads = GmailApp.getInboxThreads();
for(var i = 0; i < threads.length; i++){
    var messages = threads[i].getMessages();
    var msgCount = threads[i].getMessageCount();
   for(var j = 0; j < messages.length; j++){
      message = messages[j]
      //if (message.isInInbox()){
        extractDetails(message,msgCount);
      }
   } 
}



function extractDetails(message, msgCount){
   var spreadSheetId = '1oG4ZSrwmSgHvZR_0UOOh.......';
   var sheetname = 'Sheet1';
   var ss = SpreadsheetApp.openById(spreadSheetId);
   var timezone = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone();
   var sheet = ss.getSheetByName(sheetname);
   const today = new Date();
var dateTime = Utilities.formatDate(message.getDate(), timezone, "MM/dd/yyyy");
        var subjectText = message.getSubject();
        var fromSend = message.getFrom();
        var toSend = message.getTo();
        var bodyContent = message.getPlainBody();
       sheet.appendRow([dateTime, msgCount, fromSend, toSend, subjectText, bodyContent]);
}

