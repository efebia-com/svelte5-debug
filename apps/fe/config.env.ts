import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
	PRIVATE_API_DOCS: z.string(),
	PUBLIC_SERVER_URL: z.string(),
});

/**
 *  Type safe env access to use when Sveltekit generated env are not suitable
 *  @USE IN CONFIG FILE ONLY!
 */
export const typedENV = envSchema.parse(process.env);
