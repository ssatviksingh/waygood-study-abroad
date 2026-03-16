export interface Program {
  id: number;
  university: string;
  country: string;
  countryCode: string;
  flagEmoji: string;
  description: string;
  fullDescription: string;
  programs: string[];
  ranking: number;
  tuitionRange: string;
  accentColor: string;
}

export type RootStackParamList = {
  Home: undefined;
  Detail: { programId: number };
};

