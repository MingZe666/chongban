export class CreatePetDto {
  name!: string;
  breed?: string;
  birthday?: string; // ISO Date string
  gender?: string;
  weight?: number;
}
