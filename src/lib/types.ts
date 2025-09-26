export type Mother = {
  id: string;
  name: string;
  dueDate: Date;
  riskLevel: 'Low' | 'Medium' | 'High';
  lastContact: Date;
  avatarUrl: string;
  avatarFallback: string;
};

export type Alert = {
  id: string;
  motherName: string;
  description: string;
  date: Date;
  riskLevel: 'Low' | 'Medium' | 'High';
};
