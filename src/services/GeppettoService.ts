import OpenAI from "openai";

export class GeppettoService {
    client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
    });

    ask = async (question: string) => {
        return await this.client.responses.create({
            model: "gpt-4.1",
            input: question
        });
    }
}