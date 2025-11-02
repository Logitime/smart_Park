import { config } from 'dotenv';
config();

import '@/ai/flows/generate-parker-email.ts';
import '@/ai/flows/predict-parking-occupancy.ts';