import * as z from "zod"; //pnpm install zod

export type SignInFormData = z.infer<typeof signinUser>;
export type SignUpFormData = z.infer<typeof signupUser>;
export type TransactionFormValues = z.infer<typeof transactionSchema>;

const forbidden =
  /^(?!.*(?:Fuck|Motherfucker|Cunt|Gash|Japs eye|Punani|Pussy hole|Cocksucker|Cum|Nonce|Prickteaser|Raped|Slut|Ching Chong|Chinky|Coon|Darky|Gippo|Golliwog|Golly|Half-caste|Jungle Bunny|Kike|Negro|Nigga|Nigger|Nig-nog|Paki|Pikey|Raghead|Sambo|Spade|Spic|Uncle Tom|Wog|Yid|Batty Boy|Butt Bandit|Chick with a Dick|Dyke|Faggot|Fudge Packer|Gender Bender|He-She|Muff Diver|Rugmuncher|Shemale|Shirt Lifter|Tranny|Kike|Yid|Cripple|Mong|Retard|Schizo|Spastic|Window Licker|Behnchod|Chooray|Chamaar|Habshi|habshan|Machod)).*/i;
// courtesy of ofcom: https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/tv-radio-and-on-demand-research/tv-research/offensive-language-quick-reference-guide.pdf?msclkid=02d6a4f0c17211ecbdb00c07c1588af4&v=326908 - is false if contains

const passwd =
  /^(?:(?=.*\d)(?=.*[A-Z])(?=.*[a-z])|(?=.*\d)(?=.*[^A-Za-z0-9])(?=.*[a-z])|(?=.*[^A-Za-z0-9])(?=.*[A-Z])(?=.*[a-z])|(?=.*\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9]))(?!.*(.)\1{2,})[A-Za-z0-9!~<>,;:_=?*+#."&§%°()\|\[\]\-\$\^\@\/]{12,128}$/;
// 12 to 128 character password requiring at least 3 out 4 (uppercase and lowercase letters, numbers and special characters) and no more than 2 equal characters in a row

export const signupUser = z
  .object({
    email: z.string().email("Email is not valid"),
    firstname: z
      .string()
      .min(4, "The firstname must be at least 4 chars long")
      .max(16, "The firstname cant be longer than 16 chars")
      .regex(forbidden, "The name contains profanities"),
    lastname: z
      .string()
      .min(4, "The lastname must be at least 4 chars long")
      .max(16, "The lastname cant be longer than 16 chars")
      .regex(forbidden, "The name contains profanities"),
    password: z
      .string()
      .regex(
        passwd,
        "Password must be: 12–128 Chars & must have ≥3 out of 4: upper-/lowercase, number, special chars & max 2 of the same chars in a row.",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords don't match",
      });
    }
  });

export const signinUser = z.object({
  email: z.string().email("Email is not valid"),
  password: z.string().min(1, "Password is required"),
});

export const forgotPassword = z.object({
  email: z.string().min(1, "Email is required").email("Email is not valid"),
});

export const resetPassword = z
  .object({
    password: z
      .string()
      .regex(
        passwd,
        "Password must be: 12–128 Chars & must have ≥3 out of 4: upper-/lowercase, number, special chars & max 2 of the same chars in a row.",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords don't match",
      });
    }
  })


export const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount: z
    .number("Betrag muss eine Zahl sein")
    .positive("Betrag muss größer als 0 sein"),
  category: z.string().min(1, "Kategorie ist erforderlich"),
  date: z.string().min(1, "Datum ist erforderlich"),
  description: z.string().optional(),
});

export const recurringTransactionSchema = z
  .object({
    type: z.enum(["income", "expense"]),
    category: z.string().min(1, "Kategorie ist erforderlich"),
    amount: z
      .number("Betrag muss eine Zahl sein")
      .positive("Betrag muss größer als 0 sein"),
    frequency: z.enum(["DAILY", "WEEKLY", "MONTHLY", "YEARLY"]),
    interval: z
      .number({ invalid_type_error: "Interval muss eine Zahl sein" })
      .int("Interval muss eine ganze Zahl sein")
      .positive("Interval muss mindestens 1 sein"),
    startDate: z.string().min(1, "Startdatum ist erforderlich"),
    endDate: z.string().optional(),
    description: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.endDate && new Date(data.endDate) < new Date(data.startDate)) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Enddatum muss nach dem Startdatum liegen",
      });
    }
  });

export type RecurringTransactionFormValues = z.infer<
  typeof recurringTransactionSchema
>;

export const savingGoalSchema = z.object({
  name: z
    .string()
    .min(3, "Name muss mindestens 3 Zeichen lang sein")
    .max(120, "Name darf maximal 120 Zeichen lang sein"),
  description: z
    .string()
    .max(255, "Beschreibung darf maximal 255 Zeichen lang sein")
    .optional(),
  targetAmount: z
    .number("Zielbetrag muss eine Zahl sein" )
    .positive("Zielbetrag muss größer als 0 sein"),
  currentAmount: z
    .number("Aktueller Betrag muss eine Zahl sein")
    .min(0, "Aktueller Betrag darf nicht negativ sein"),
});

export type SavingGoalFormValues = z.infer<typeof savingGoalSchema>;
