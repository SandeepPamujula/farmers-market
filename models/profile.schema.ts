import { z } from "zod";

export const ProfileSchema = z.object({
  id: z.number(),
  name: z.string(),
  role: z.string(),
  products: z.array(z.string()),
});

export type Profile = z.infer<typeof ProfileSchema>;

