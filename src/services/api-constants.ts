// Authentication
export const POST_REFRESH_URL = '/refresh-token';
export const POST_LOGIN_URL = '/login';
export const GET_USER = '/user/me';

//Dashboard
export const STATUSCOUNTS = '/status-counts';
export const RECENTUPDATES = '/last-updated';

//master
export const GETOVERALLCLIENTS = '/client/allClient';
export const GETALLCLIENTS = '/client/allClient';
export const ADDCLIENTS = '/client/addClient';
export const EDITCLIENT = '/client/updateClient';
export const DELETECLIENT = '/client/deleteClient';
export const EXCELEXPORT = '/client/allClientsNoPage';


//bulk upload
export const BULKUPLOAD = '/bulkupload';
//excel export
export const EXCELEXPORTPENDING = '/excel-pending';
export const EXCELEXPORTAPPROVED = '/excel-approved';
export const EXCELEXPORTINREVIEW = '/excel-inreview';
export const EXCELEXPORTPROCESSED = '/excel-processed';

    //hrss excel export
export const EXCELEXPORTREVERTEDHRSS = '/excel-revertedToHRSS';
export const EXCELEXPORTRESUBMITEDHRSS = '/excel-hrss-resubmitted';

//qc excel export
export const EXCELEXPORTREVERTEDQC = '/excel-qchrpayroll-reverted';
export const EXCELEXPORTRESUBMITEDFROMQC = '/excel-qc-resubmitted';


//common 
export const RESUBMIT= '/resubmit';
export const APPROVED = '/approval';
export const REVERTED = '/reject';
export const OBSERVATION = '/observation';

//hrss
export const HRSSEMPLOYEEREMOVE = '/employee';
export const HRSSPENDING = '/hrss/client/pending';
export const HRSSAPPROVED = '/hrss/client/approved';
export const GETALLHRSSREVERTED= '/hrss/revert/reverted';
export const GETALLHRSSOBSERVATION= '/hrss/revert/observation';
export const GETALLHRSSRESUBMITBYME= '/hrss/revert/resubmitByMe';

export const CREATEADDRECORDS = '/employee'
export const ADDFILESUPLOAD = '/employeeFiles'

//qc
export const QCPENDING = '/qc/review/pending';   
export const QCAPPROVED = '/qc/review/approved';
export const QCOBSERVATION = '/qc/review/observation';
export const QCREVERTEDTOHRSS = '/qc/review/revertedToHRSS';
export const QCRESUBMITED = '/qc/review/resubmitFromHRSS';
export const QCGETALLREVERTED= '/qc/revert/revertedFromHrPayroll';
export const QCGETALLRESUBMIT= '/qc/revert/resubmitByMe';

//hrpayroll
export const HRPAYROLLAPPROVED = '/hrPayroll/qcApproved';
export const HRPAYROLLPROCESSED = '/hrPayroll/processed';
export const HRPAYROLLSENDBACK = '/hrPayroll/reverted';

//deatils page endpoints
export const GETBYID = '/getEmployee';
export const GETBYVIEW = '/view'

//Bank Name 
export const BANKNAME = "/master/all"