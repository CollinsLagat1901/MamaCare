import { config } from 'dotenv';
config();

import '@/ai/flows/generate-patient-friendly-health-messages.ts';
import '@/ai/flows/summarize-community-health-worker-reports.ts';
import '@/ai/flows/assist-with-pregnancy-risk-scoring.ts';
import '@/ai/flows/mama-bot-chat.ts';
