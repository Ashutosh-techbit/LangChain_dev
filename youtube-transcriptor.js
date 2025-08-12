import { YoutubeLoader } from "@langchain/community/document_loaders/web/youtube";

const loader = YoutubeLoader.createFromUrl("https://youtu.be/yA0DVkXhueg?si=izfzvPIIDs3pYRsm", {
  language: "en",
  addVideoInfo: true,
});

const docs = await loader.load();

console.log(docs);