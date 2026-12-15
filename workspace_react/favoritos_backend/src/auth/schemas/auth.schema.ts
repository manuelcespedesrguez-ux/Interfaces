import z from "zod"

z.strictObject({
    email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
    password: z.string().min(3).max(12).trim()
})

export type RegisterInput = {
    email: string,
    password: string
}