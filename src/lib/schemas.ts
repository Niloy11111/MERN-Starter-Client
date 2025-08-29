import * as z from "zod";

export const AddCourseSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Title is required"),
  price: z.coerce.number().int({ message: "Price must be a number" }),
});

export type AddCourseFormData = z.infer<typeof AddCourseSchema>;
