import { BULKUPLOAD, EXCELEXPORTAPPROVED, EXCELEXPORTINREVIEW, EXCELEXPORTPENDING, EXCELEXPORTPROCESSED, EXCELEXPORTRESUBMITEDFROMQC, EXCELEXPORTRESUBMITEDHRSS, EXCELEXPORTREVERTEDHRSS, EXCELEXPORTREVERTEDQC } from "./api-constants";
import { apiGet, apiPost } from "./axios-instance";

export const exportExcelPending = (startDate: any, endDate: any, search: any, clientId: any) => {
  return apiGet(`${EXCELEXPORTPENDING}?startDate=${startDate}&endDate=${endDate}&clientId=${clientId}&search=${search}`);
};
export const exportExcelApproved = (startDate: any, endDate: any, search: any, clientId: any) => {
  return apiGet(`${EXCELEXPORTAPPROVED}?startDate=${startDate}&endDate=${endDate}&clientId=${clientId}&search=${search}`);
};
export const exportExcelInreview = (startDate: any, endDate: any, search: any, clientId: any) => {
  return apiGet(`${EXCELEXPORTINREVIEW}?startDate=${startDate}&endDate=${endDate}&clientId=${clientId}&search=${search}`);
};
export const exportExcelProcessed = (startDate: any, endDate: any, search: any, clientId: any) => {
  return apiGet(`${EXCELEXPORTPROCESSED}?startDate=${startDate}&endDate=${endDate}&clientId=${clientId}&search=${search}`);
};

//hrss excel export

export const exportExcelRevertedhrss = (startDate: any, endDate: any, search: any, clientId: any) => {
  return apiGet(`${EXCELEXPORTREVERTEDHRSS}?startDate=${startDate}&endDate=${endDate}&clientId=${clientId}&search=${search}`);
};
export const exportExcelResubmitedhrss = (startDate: any, endDate: any, search: any, clientId: any) => {
  return apiGet(`${EXCELEXPORTRESUBMITEDHRSS}?startDate=${startDate}&endDate=${endDate}&clientId=${clientId}&search=${search}`);
};


//qc excel export
export const exportExcelRevertedFromQc = (startDate: any, endDate: any, search: any, clientId: any) => {
  return apiGet(`${EXCELEXPORTREVERTEDQC}?startDate=${startDate}&endDate=${endDate}&clientId=${clientId}&search=${search}`);
}
export const exportExcelResubmittedFromQc = (startDate: any, endDate: any, search: any, clientId: any) => {
  return apiGet(`${EXCELEXPORTRESUBMITEDFROMQC}?startDate=${startDate}&endDate=${endDate}&clientId=${clientId}&search=${search}`);
}
export const bulkUploadApi = (formData: FormData) => {
  return apiPost(BULKUPLOAD, formData);
}