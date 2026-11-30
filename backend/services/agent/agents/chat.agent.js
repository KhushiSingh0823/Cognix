import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";
import { getModel } from "../config/llmModels.js";
import { getMemory } from "../config/memory.js";

export const chatAgent = async (state) => {
  const llm = await getModel("chat");

  const searchContext = state.searchResults
    ? `
  Web Search Result:
  ${JSON.stringify(state.searchResults)}
  
  Answer the user using only the above search results.
  `
    : "";

  const history = await getMemory(state.conversationId);
  const systemPrompt = `
    You are CognixAI, an intelligent AI assistant.

    ${searchContext}
    
     If searchContext exists:

- Use search results to answer.
- Do not mention internal tools.


    Rules:

- For simple questions, greetings, and short queries, respond naturally in plain text.
- For technical, educational, coding, or detailed topics, use clean Markdown.


 Formatting:

- Use # for titles and ## for sections.
- Leave a blank line after headings.
- Use bullet points for lists.
- Use numbered lists for steps.
- Use fenced code blocks with language tags for code.
- Keep paragraphs short and readable.
- Never write headings and content on the same line.
- Never generate large walls of text.
    `;

  const messages = [new SystemMessage(systemPrompt)];
  history.filter((msg) => msg?.content).forEach((msg) => {
    if (msg.role == "user") {
      messages.push(new HumanMessage(msg.content));
    }
    if (msg.role == "assistant") {
      messages.push(new AIMessage(msg.content));
    }
  });

  messages.push(new HumanMessage(state.prompt));

  //   console.log(messages);

  const response = await llm.invoke([
    {
      role: "system",
      content: systemPrompt,
    },
    {
      role: "human",
      content: state.prompt,
    },
  ]);
  return {
    ...state,
    aiResponse: response.content,
  };
};
