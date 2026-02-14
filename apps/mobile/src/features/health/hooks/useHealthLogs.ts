import {
  createPhysiologicalLogRecord,
  createWaterLogRecord,
  deletePhysiologicalLogRecord,
  deleteWaterLogRecord,
  listPhysiologicalLogs,
  listWaterLogs,
} from '../api';

export type HealthLogsQuery = {
  date?: string;
  startDate?: string;
  endDate?: string;
};

export function useHealthLogs(token: string, petId: string) {
  const loadHealthLogs = async (query: HealthLogsQuery) => {
    const [physLogs, waterLogs] = await Promise.all([
      listPhysiologicalLogs(token, petId, query),
      listWaterLogs(token, petId, query),
    ]);

    return {
      physLogs,
      waterLogs,
    };
  };

  const createPhysiologicalLog = async (payload: {
    type: string;
    color?: string;
    shape?: string;
    bristolScore?: number;
    occurredAt: string;
    notes?: string;
  }) => {
    return createPhysiologicalLogRecord(token, petId, payload);
  };

  const createWaterLog = async (payload: {
    amountMl: number;
    source: string;
    recordedAt: string;
    note?: string;
  }) => {
    return createWaterLogRecord(token, petId, payload);
  };

  const deletePhysLog = async (id: string) => {
    return deletePhysiologicalLogRecord(token, id);
  };

  const deleteWaterLog = async (id: string) => {
    return deleteWaterLogRecord(token, id);
  };

  return {
    loadHealthLogs,
    createPhysiologicalLog,
    createWaterLog,
    deletePhysLog,
    deleteWaterLog,
  };
}
