import * as dotenv from "dotenv"
import { ChatPromptTemplate } from "@langchain/core/prompts";
dotenv.config()
import { ChatGroq } from "@langchain/groq";

//create llm
const llm = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0
});

//create prompt
const prompt = ChatPromptTemplate.fromTemplate("tell me a joke about {topic}");

//create chain
const chain = prompt.pipe(llm);

//invoke chain
const response = await chain.invoke({ topic: "bears" });

console.log(response.content)