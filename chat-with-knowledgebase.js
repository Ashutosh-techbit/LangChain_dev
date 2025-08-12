//in this we provide context by companies for secure/ private response

//import
import * as dotenv from "dotenv"
import { ChatPromptTemplate } from "@langchain/core/prompts";
dotenv.config()
import { ChatGroq } from "@langchain/groq";


//create llms
const llm = new ChatGroq({
  model: "llama-3.3-70b-versatile",
  temperature: 0
});

//create prompt with context
const prompt = ChatPromptTemplate.fromTemplate(`
     Answer this.
     Context : {context},
     Question:{input}
    `);

//create knowldge base


//create chain


//invoke chain
