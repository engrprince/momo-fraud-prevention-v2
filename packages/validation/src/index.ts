import { z } from "zod";

export const institutionSchema = z.object({
  name: z.string().min(2),
  institutionType: z.enum(["BANK", "EMI", "PSP", "REGULATOR", "OTHER"]),
  licenseNumber: z.string().optional(),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().optional()
});

export const transactionIngestSchema = z.object({
  institutionId: z.string().min(1),
  providerTransactionReference: z.string().optional(),
  transactionType: z.string().min(1),
  channel: z.string().min(1),
  amount: z.coerce.number().nonnegative(),
  currency: z.string().default("GHS"),
  senderWalletId: z.string().optional(),
  senderPhone: z.string().optional(),
  receiverWalletId: z.string().optional(),
  receiverPhone: z.string().optional(),
  transactionStatus: z.string().default("SUCCESS"),
  transactionTime: z.coerce.date()
});

export const publicComplaintSchema = z.object({
  institutionId: z.string().optional(),
  transactionId: z.string().optional(),
  complaintType: z.string().min(1),
  reporterName: z.string().optional(),
  reporterPhone: z.string().optional(),
  reporterEmail: z.string().email().optional(),
  title: z.string().min(3),
  description: z.string().min(10),
  amountDisputed: z.coerce.number().optional()
});
