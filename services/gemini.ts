// This file is deprecated as Gemini services have been removed.
// Keeping empty exports to prevent build errors in case of residual imports.

export const initializeChat = (): any => {
  console.warn("Chat service is disabled.");
  return null;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  console.warn("Chat service is disabled.");
  return "Chat is currently disabled.";
};
