import { queue } from "bullmq" //To create and manage Job Queues (Bring BullMQ queue class)
import { createClient } from "redis" //Import Redis Client to communicate with Redis server

const connection = createClient ({ url: process.env.REDIS_URL }); //Initialize Redis connection using URL from .env
await connection.connect(); //Connect to Redis server
const emailQueue = new Queue ('emailQueue', { connection });


export const addEmailJob = async(data) => {
    await emailQueue.add('sendEmail', data, { attempts : 3});
}


//Queue is an Express App that adds a job. -> Redis Stores it
//Worker (Running Separtely) listens to Redis -> Worker picks up the job -> executes it (send email)



