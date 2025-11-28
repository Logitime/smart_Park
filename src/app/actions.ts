
'use server';

import { generateParkerEmail, GenerateParkerEmailInput } from '@/ai/flows/generate-parker-email';
import { predictParkingOccupancy, PredictParkingOccupancyInput } from '@/ai/flows/predict-parking-occupancy';
import { z } from 'zod';

/**
 * Simulates a delay to mimic network latency for hardware operations.
 * @param ms - Milliseconds to delay.
 */
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// AI Actions

/**
 * Calls the Genkit flow to predict parking occupancy.
 * @param input - The input data for the prediction model.
 * @returns The prediction result from the AI.
 */
export async function predictParkingOccupancyAction(input: PredictParkingOccupancyInput) {
  try {
    const prediction = await predictParkingOccupancy(input);
    return { success: true, data: prediction };
  } catch (error) {
    console.error('Error in predictParkingOccupancyAction:', error);
    return { success: false, error: 'فشل في الحصول على التوقعات.' };
  }
}

/**
 * Calls the Genkit flow to generate a professional email for a parker.
 * @param input - The parker's data for email generation.
 * @returns The generated email subject and body.
 */
export async function generateParkerEmailAction(input: GenerateParkerEmailInput) {
  const schema = z.object({
    parkerName: z.string().min(1, 'اسم المستأجر مطلوب'),
    parkerEmail: z.string().email('بريد إلكتروني غير صالح'),
  });

  const validation = schema.safeParse(input);
  if (!validation.success) {
    return { success: false, error: validation.error.errors.map(e => e.message).join(', ') };
  }

  try {
    const emailContent = await generateParkerEmail(input);
    return { success: true, data: emailContent };
  } catch (error) {
    console.error('Error in generateParkerEmailAction:', error);
    return { success: false, error: 'فشل في إنشاء البريد الإلكتروني.' };
  }
}


// Mock Hardware Actions

/**
 * Simulates controlling a parking gate.
 * @param gateId - The ID of the gate to control.
 * @param command - The command to send ('open' or 'close').
 * @returns A success or error message.
 */
export async function controlGate(gateId: string, command: 'open' | 'close') {
  console.log(`Sending command '${command}' to gate '${gateId}'...`);
  await sleep(750); // Simulate network delay

  if (Math.random() < 0.1) { // 10% chance of failure
    console.error(`Failed to send command to gate '${gateId}'.`);
    return { success: false, error: 'فشل الاتصال بالبوابة.' };
  }

  console.log(`Command '${command}' successful for gate '${gateId}'.`);
  return { success: true, message: `تم ${command === 'open' ? 'فتح' : 'إغلاق'} البوابة ${gateId} بنجاح.` };
}

/**
 * Simulates reading a sensor at a parking gate.
 * @param gateId - The ID of the gate's sensor to read.
 * @returns The status of the sensor ('clear' or 'blocked').
 */
export async function readGateSensor(gateId: string) {
  console.log(`Reading sensor for gate '${gateId}'...`);
  await sleep(300); // Simulate network delay

  if (Math.random() < 0.05) { // 5% chance of failure
    console.error(`Failed to read sensor for gate '${gateId}'.`);
    return { success: false, error: 'فشل قراءة المستشعر.' };
  }

  const status = Math.random() > 0.8 ? 'blocked' : 'clear'; // 20% chance of being blocked
  console.log(`Sensor for gate '${gateId}' reads: ${status}.`);
  return { success: true, status };
}

/**
 * Simulates recognizing a face using a 3rd party API.
 * @param imageDataUri - The image data URI captured from the camera.
 * @returns A success or error message with mock session data.
 */
export async function recognizeFace(imageDataUri: string) {
    console.log('Sending face image for recognition...');
    await sleep(2000); // Simulate API latency

    if (Math.random() < 0.2) { // 20% chance of failure
        console.error('Face recognition failed.');
        return { success: false, error: 'لم يتم التعرف على الوجه. يرجى المحاولة مرة أخرى.' };
    }

    const mockData = {
        id: 'face_123',
        identifier: 'أحمد المحمد',
        entryTime: '09:15 ص',
        duration: '5 ساعات و 30 دقيقة',
        amountDue: 75.0,
        entryImageUrl: 'https://picsum.photos/seed/face-entry/600/400',
    };
    
    console.log('Face recognized successfully:', mockData.identifier);
    return { success: true, data: mockData };
}

/**
 * Simulates recognizing a license plate using a 3rd party API.
 * @param imageDataUri - The image data URI captured from the camera.
 * @returns A success or error message with mock session data.
 */
export async function recognizeLPR(imageDataUri: string) {
    console.log('Sending LPR image for recognition...');
    await sleep(1500); // Simulate API latency

    if (Math.random() < 0.15) { // 15% chance of failure
        console.error('LPR recognition failed.');
        return { success: false, error: 'لم يتم التعرف على لوحة الترخيص. يرجى المحاولة مرة أخرى.' };
    }
    
    const mockData = {
        id: 'lpr_456',
        identifier: 'ب ق ر 456',
        entryTime: '11:45 ص',
        duration: 'ساعتان و 45 دقيقة',
        amountDue: 30.0,
        entryImageUrl: 'https://picsum.photos/seed/lpr-entry/600/400',
    };
    
    console.log('LPR recognized successfully:', mockData.identifier);
    return { success: true, data: mockData };
}
