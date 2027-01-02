import { Router } from "express";
import { success, z } from 'zod';
//import { llmConfigurationDefaults } from "../config/env";

import { OpenAI } from 'openai';
// const extractedContent = z.Object({

// });
const openai = new OpenAI({
    apiKey: process.env['OPENAI_API_KEY'],
});

export const llmRouter = Router();
const conversations = new Map();


export async function getLLMRespponse(prompt, options) {
    try {
        const response = await openai.responses.create({
            model: options.model || llmConfigurationDefaults.model,
            message: [
                { role: "system", content: "You are a helpful assitant" },
                { role: "user", content: prompt }
            ],
            max_tokens: options.max_tokens || llmConfigurationDefaults.max_tokens,
            temperature: options.temparature || llmConfigurationDefaults.temparature,
            stream: options.stream || llmConfigurationDefaults.stream
        });
        return response.data.choice[0].message.content;
    } catch (error) {
        console.error("Error fetching LLM Respons:", error);
    }
}

llmRouter.post('/generate', async (req, res, next) => {
    const prompt = req.body.prompt;
    try {
        const responseText = await getLLMResponse(prompt);
        res.status(200).json({ result: responseText });
    } catch (error) {
        next(e);
    }
});
llmRouter.post('/chat', async (req, res, next) => {
    const { sessionId, message, temperature, stream, max_tokens } = req.body;
    if (!conversations.has(sessionId)) {
        conversations.set(sessionId, [
            {
                role: 'system',
                content: 'You are helpful assistant'
            }
        ])
    }
    try {
        const history = conversations.get(sessionId);
        history.push({ role: 'user', content: message });

        const response = await openai.responses.create({
            model: llmmodel || llmConfigurationDefaults.model,
            message: history,
            max_tokens: max_tokens || llmConfigurationDefaults.max_tokens,
            temperature: temperature || llmConfigurationDefaults.temperature,
            stream: stream || llmConfigurationDefaults.stream
        });
        const botReply = response.data.choice[0].message.content;
        history.push({ role: 'assitant', content: botReply });
        res.status(200).json({ success: true, message: botReply, usage: response.usage });
    } catch (e) {
        console.log('Chat error', error)
        res.status(500).json({ success: false, error: e.message });
        next(e)
    }
});

llmRouter.post('/chat/stream', async (req, res, next) => {
    const { message } = req.body;
    req.setHeader('Content-Type', 'applicatin/json');
    req.setHeader('Cache-COntrol', 'no-cache');
    req.setHeader('Connection', 'keep-alive');

    try {
        const stream = await openai.chat.completion.create({
            model: llmConfigurationDefaults.model,
            message: [
                { role: 'system', content: 'You are helpful Assitant' },
                { role: 'user', content: message }
            ],
            temperature: llmConfigurationDefaults.temparature,
            stream: llmConfigurationDefaults.stream,
            max_tokens: llmConfigurationDefaults.max_tokens
        })

        for await (const chunk of stream) {
            const content = chunk.choices[0]?.data?.content || '';
            if (content) {
                res.write(`data:${JSON.stringify({ content })}\n\n`)
            }
        }
        res.write(`data:${JSON.stringify({ done: true })}\n\n`);
        res.end();
    } catch (e) {
        console.log('error', error);
        res.write(`data:${JSON.stringify({ error: e.message })}\n\n`);
        res.end();
    }
})
