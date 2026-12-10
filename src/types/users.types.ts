import { ERROR_REQUIRED_FIELD } from "@/utils/error.messages";
import { z } from "zod";

export const UserSchema = z.object({
  email: z.string({ error: ERROR_REQUIRED_FIELD }).email(),
  password: z.string({ error: ERROR_REQUIRED_FIELD }),
  role:z.string({ error: ERROR_REQUIRED_FIELD }),
  companyId:z.string({ error: ERROR_REQUIRED_FIELD }),
  firstname: z.string({ error: ERROR_REQUIRED_FIELD }),
  lastname: z.string({ error: ERROR_REQUIRED_FIELD }),
  phone: z.string({ error: ERROR_REQUIRED_FIELD }),
});
export type UserFormData = z.infer<typeof UserSchema>;
