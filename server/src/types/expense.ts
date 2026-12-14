export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExpenseInput {
  title: string;
  amount: number;
  category: string;
  date: string;
}

export interface UpdateExpenseInput extends Partial<CreateExpenseInput> {
  title?: string;
  amount?: number;
  category?: string;
  date?: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}


export const datePattern = /^\d{4}-\d{2}-\d{2}$/;