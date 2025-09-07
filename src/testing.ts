import { OpenRouterChatModel } from "./openrouterChatModel.js";


const chatModel = new OpenRouterChatModel({
    apiKey: process.env.API_KEY as string,
    model: 'deepseek/deepseek-r1:free',
    temperature: 0.7,
});


// Run examples
async function main() {
    const res = chatModel.invoke('Sup bro?');
}

main().catch(console.error);