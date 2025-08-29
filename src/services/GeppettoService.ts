import { GeppettoModel } from "@/enums/GeppettoModel";
import OpenAI from "openai";

export class GeppettoService {
    client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
    });

    ask = async (question: string) => {
        return await this.client.responses.create({
            model: GeppettoModel.GPT_4_1_NANO,
            input: question
        });
    }
}