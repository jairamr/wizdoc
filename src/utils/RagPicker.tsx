import { GoogleGenAI } from "@google/genai";

// we want to use the Google api with free tier. When that fails (due to token exhausion or quotas),
// then use OpenRouter. We will use Open Router for all paid services and keep model selection as 'auto'


async function checkWithGoogle() {
    try {
        // hard coding api-key for now...
        const ai = new GoogleGenAI({ apiKey: "AQ.Ab8RN6Izkrgg3FDnnCfG2nc5VUhks_CLhyfCb-FWRNLyPMfJUQ"});
        
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: 'Hello, how are you?',
        });
    } catch (error) {   
        
    }
    
}
