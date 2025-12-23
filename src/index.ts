import { Pipeline } from "./processors/Pipeline";
import { ReverseProcessor } from "./processors/ReverseProcessor";
import { UppercaseProcessor } from "./processors/UppercaseProcessor";
import { WordCountProcessor } from "./processors/WordCountProcessor";

const textInput = "Senegal";
const p1 = new UppercaseProcessor();
const p2 = new ReverseProcessor();
const p3 = new WordCountProcessor();

const p = new Pipeline({ enableLogging: true }, p1, p2);
console.log(p.run(textInput));

const pip2 = new Pipeline({}, p3);
const textInput2 = "jose alves";
console.log(pip2.run(textInput2));
