import { request } from '../../services/http';

export type PhysiologicalLog = {
  id: string;
  type: string;
  color?: string;
  shape?: string;
  bristolScore?: number;
  occurredAt: string;
  notes?: string;
};

export type WaterLog = {
  id: string;
  amountMl: number;
  source: string;
  recordedAt: string;
  note?: string;
};

export async function getHealthProfile(token: string, petId: string) {
  return request<{ vaccines: any[]; dewormings: any[]; checkups: any[] }>(`/health/${petId}`, {
    method: 'GET',
    token,
  });
}

export async function createVaccineRecord(
  token: string,
  petId: string,
  body: { vaccineName: string; lastDate: string; nextDate?: string; notes?: string },
) {
  return request(`/health/${petId}/vaccines`, {
    method: 'POST',
    token,
    body,
  });
}

export async function createDewormingRecord(
  token: string,
  petId: string,
  body: { category: string; doneAt: string; nextDueAt?: string; notes?: string },
) {
  return request(`/health/${petId}/dewormings`, {
    method: 'POST',
    token,
    body,
  });
}

export async function createCheckupRecord(
  token: string,
  petId: string,
  body: { checkupDate: string; hospital?: string; diagnosis?: string; weight?: number; notes?: string },
) {
  return request(`/health/${petId}/checkups`, {
    method: 'POST',
    token,
    body,
  });
}

export async function createPhysiologicalLogRecord(
  token: string,
  petId: string,
  body: {
    type: string;
    color?: string;
    shape?: string;
    bristolScore?: number;
    occurredAt: string;
    notes?: string;
  },
) {
  return request(`/health/${petId}/physiological-logs`, {
    method: 'POST',
    token,
    body,
  });
}

export async function listPhysiologicalLogs(
  token: string,
  petId: string,
  query: { date?: string; startDate?: string; endDate?: string },
) {
  const queryString = query.date
    ? `date=${encodeURIComponent(query.date)}`
    : `startDate=${encodeURIComponent(query.startDate || '')}&endDate=${encodeURIComponent(query.endDate || '')}`;

  return request<PhysiologicalLog[]>(`/health/${petId}/physiological-logs?${queryString}`, {
    method: 'GET',
    token,
  });
}

export async function deletePhysiologicalLogRecord(token: string, id: string) {
  return request(`/health/physiological-logs/${id}`, {
    method: 'DELETE',
    token,
  });
}

export async function createWaterLogRecord(
  token: string,
  petId: string,
  body: { amountMl: number; source: string; recordedAt: string; note?: string },
) {
  return request(`/smart-feeding/${petId}/water-intakes`, {
    method: 'POST',
    token,
    body,
  });
}

export async function listWaterLogs(
  token: string,
  petId: string,
  query: { date?: string; startDate?: string; endDate?: string },
) {
  const queryString = query.date
    ? `date=${encodeURIComponent(query.date)}`
    : `startDate=${encodeURIComponent(query.startDate || '')}&endDate=${encodeURIComponent(query.endDate || '')}`;

  return request<WaterLog[]>(`/smart-feeding/${petId}/water-intakes?${queryString}`, {
    method: 'GET',
    token,
  });
}

export async function deleteWaterLogRecord(token: string, id: string) {
  return request(`/smart-feeding/water-intakes/${id}`, {
    method: 'DELETE',
    token,
  });
}
