declare module "*.css";

type SignUpType = {
  email: string;
  password: string;
  confirmPassword: string;
  firstname: string;
  lastname: string;
};

type SignInType = {
  email: string;
  password: string;
};

type ForgotPasswordType = {
  email: string;
};

type ResetPasswordType = {
  password: string;
  confirmPassword: string;
};

type CategoriesFetchType = {
  incomeCategories : string[],
  expenseCategories : string[]
}

type CreateTransactionDataType = {
  amount : number,
  category : string,
  date : date,
  description : string,
  type : string
}

type SavingGoalCardType = {
  id: string;
  name: string;
  description: string | null;
  targetAmount: number;
  currentAmount: number;
  completedAt: string | null;
};

type RecurringTransactionCardType = {
  id: string;
  amount: number;
  transactionType: string;
  frequency: string;
  interval: number;
  nextRunDate: string;
  description: string | null;
  category: string;
  isActive: boolean;
};
