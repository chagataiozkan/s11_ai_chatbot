import {useMemo, useState} from "react";
import { GoogleGenAI } from "@google/genai";

export function useGemini() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const ai = useMemo(() => {
        const apiKey = import.meta.env.VITE_API_KEY;
        return new GoogleGenAI({apiKey});
    }, []);

    const generate = async (prompt) => {
        setLoading(true);
        setError(null);

        try {
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
            });

            return response.text;
        } catch (error) {
            setError(error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    return {generate, loading, error};
}