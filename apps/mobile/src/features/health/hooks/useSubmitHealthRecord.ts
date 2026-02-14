import {
  createCheckupRecord,
  createDewormingRecord,
  createVaccineRecord,
} from '../api';

type RecordType = 'vaccine' | 'deworming' | 'checkup';

type SubmitHealthRecordPayload = {
  recordType: RecordType;
  recordDate: string;
  recordNotes: string;
  vaccineName: string;
  dewormCategory: string;
  checkupHospital: string;
  checkupDiagnosis: string;
  checkupWeight: string;
};

export function useSubmitHealthRecord(token: string, petId: string) {
  const submitHealthRecord = async (payload: SubmitHealthRecordPayload) => {
    const {
      recordType,
      recordDate,
      recordNotes,
      vaccineName,
      dewormCategory,
      checkupHospital,
      checkupDiagnosis,
      checkupWeight,
    } = payload;

    if (recordType === 'vaccine') {
      await createVaccineRecord(token, petId, {
        vaccineName: vaccineName.trim(),
        lastDate: recordDate,
        nextDate: recordDate,
        notes: recordNotes.trim() || undefined,
      });
      return;
    }

    if (recordType === 'deworming') {
      await createDewormingRecord(token, petId, {
        category: dewormCategory.trim() || '体外',
        doneAt: recordDate,
        nextDueAt: recordDate,
        notes: recordNotes.trim() || undefined,
      });
      return;
    }

    await createCheckupRecord(token, petId, {
      checkupDate: recordDate,
      hospital: checkupHospital.trim() || undefined,
      diagnosis: checkupDiagnosis.trim() || undefined,
      weight: checkupWeight.trim() ? Number(checkupWeight) : undefined,
      notes: recordNotes.trim() || undefined,
    });
  };

  return {
    submitHealthRecord,
  };
}
