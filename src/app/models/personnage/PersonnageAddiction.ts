import { TypeAddiction } from '../addiction/Addiction';


export interface PersonnageAddiction {
  type: TypeAddiction;
  active: boolean;
  dernierePrise: Date | null;
  doses: number;
  nbManquePrecedent: number;
}
