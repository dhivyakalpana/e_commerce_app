import { Worker } from "bullmq"
import { createClient } from "redis"
import { sendEmail } from "../utils/sendEmail.js"


const connection = createClient ({ url : process.env.REDIS_URL });
await connection.connect();


const worker = new Worker ('emailQueue', async job => {
    if (job.name === "sendEmail"){
        await sendEmail (job.data);
    }
}, { connection });


worker.on ('completed', job => console.log (`Job ${job.id} completed`));
worker.on ('failed', (job,err) => console.log(`Job ${job.id} failed: ${err.message}`));

