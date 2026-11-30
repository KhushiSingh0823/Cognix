import { TavilySearch } from "@langchain/tavily";

export const searchTool = new TavilySearch({
    maxResult: 5,
    topic: "general",
    includeImages: true
});