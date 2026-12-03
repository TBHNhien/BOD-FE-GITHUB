export interface BodMember {
  id: number;
  fullName: string;
  position: string;
  notes: string | null;
}

export interface BodUpsertPayload {
  fullName: string;
  position: string;
  notes: string | null;
}
