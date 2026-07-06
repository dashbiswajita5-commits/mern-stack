what is prompt Engineering:-
- helps us to write a good prompt.
- prompt engineering is the practice of designing and refining the instruction (called prompt) given to an AI model to get better ,more accurate And useful output.

what is LLM:-
- LLM stands for large language model.

- it is an ai model trained on massive amount of text data to -
1. understand language
2. predict the next word in a sentence
3. generate meaningful response

ex -google keyword

role of llm in prompt engineering-
- prompt engineering -> How you talk
- LLM -> who you are talking to 

- LLM's helps u s to ->
1. read our prompt
2. interpret our intent
3. generate a good response based on our prompt.

Module-1 -> interoduction to LLM & prompting basics

descriminative AI:-
- it is a AI technique that helps us to classify the data.
ex-
1. Email - spam & not spam
2. Face ID(face recomendation)
3. Netflix recomendation etc..

Generative AI :-
- in this AI ,it not only classify the data but it generate some new data through AI.
- ex-
1. ChatGPT (Text generation/image)
2. MidJourney (image generation)
3. Github Copilot(code geberation) etc..

Evolution of -> RNN, LSTM & transformer

1. RNN (Recurrent Neural Network)
- An RNN is a type of neural network design to process sequential data like...
- text
- speech
- time series etc...
- it process the data step by step.
- it remember privious information using hidden state in RNN.

previos info.-> RNN -> new info.

ex. sentence - "i love AI"
RRN reads it  -"i" -> then "love" ->then "AI"
(like keeping memory of previous word)

the dis-advantages are:-
- it can't remember a long sentence because of short memory.
- struggle with reading long sentence.

2. LSTM:-
- it stands for long short-term memory.
- it is an improved version of RNN.

HOW LSTM WORKS:-
- LSTM uses some gates to control info.
 - forget gate-> removes the useless data.
 - input gate -> adds new data/info.
 - output gate-> decides whats the output.

- basically it acts like a "smart memory system".

Adavantages:-
- it slove RNN's memory problem.
- works well  for 
 - language translation
 - speech recognition
 - time-series prediction 


3. Transformer ->
- it is a modern AI architecture that power LLM's(like ChatGPT).

How it works:-
- uses self-attention mechanism.
(it allows to understand context, relation between wordz in a sequence)
- looks at all words at once, not step by step.

ex. "the animal didn't cross the road because it was  tired"
- in this ex, the transsformer understand "it" refers to animal using attention mechanism.

Advantages:->
- handel long contex very well
- Faster(processing is very first)
- give more accurate o/p than RNN/LSTM.

feature            RNN          LSTM       tranformer
data processsing  sequential  sequential   parallel 
memory            short         long        very long
speed             slow          slow        fast
performance       basic         better      best

Prompt engineering ->
- by the help of transformer we can do the prompt eng in a better way
1. long context:-
transformer helps to memorise the long context given in the prompt.(it works on parallel data processing)
2. contextual understanding:-
- if we can put same word in different form then transformer understand that word properly.
ex. Bank (river bank, financial bank)

- AI don't read our words, it read tokens
- we can't take 1 token as a 1 word , although "unbelievable" word can segrigate to different token.

ex.
- words : "playing" -> play + ing
- words : transformation -> trans + form + ation

-AI did't understand words directlly so we can segrigate different token to form prefix (re-,un-) & suffix (-ing,-ation,-ed) so that AI can recreate some words recognize it properly.

Token ->
AI Tools               approx token limit

ChatGPT                ~128,000 to ~256,000 token
                        (depending on version)
Gemini                 ~1,ooo,000 to ~2,000,000 tokens 
Claude                 ~200,000 tokens (standard)               
                         upto ~1,000,00 token (enterpriz)
preplexity             ~128,000 to ~200,000 tokens 

context window of different LLMS:-
1. ChatGPT -> excelent for long discussion, essays, emails, summarization within it's ~128k - ~256k tokens.
2. Gemini -> processing multiple books , large size docs at once, large codedatabase analysis in one snapshot, complex project takes across long charts etc...
3. Claude -> it ideal for large document reasoing/scanning with more safely.
4. Perplexity AI -> uses in various backend model.

Structure prompting -> 
1. Role (person role)
2. context
3. task (what action we perform)
4. constraints (negative constraints)
5. output

we can take some scenario for prompting ->
use case -1: writting & content creation 
simple prompt -> write a cold email for google internship.
engineering prompt -> "act as a carrier coach. write a personalized cold email to a recruiter at google for a data science internship. Mention my proficiency in python & SQL.keep the tone profesional but eager & limit it to 150 words"

use case 2 : coding & technical task
simple prompt -> fix the code (some code)
E.prompt -> "act as a senior python developer. review the following code for a log-in logics, identify potential security vulnarablilities and logical errors. provide the corrected code with comments explaning each fix."

Module 2 -> core prompting technique ->
1. zero shot prompting : "direct order"
- in this prompting we did't give any example to AI but we provide a small instruction and we think that ny thr help of pre-trained knowledge , AI will provide the answer.
prompt -> classify the sentiment of this review : "the battery life of this laptop is amazing but the screen is a bit dull"
output -> mixed/neutral

2. few shot prompting : the "pattern marker"
- we have faced some problem on zero shot prompting because sometimes it failed but in few shot prompting, we have give 3,4 example to understand the pattern of our prompt then it gives a good response.

ex-
give the customer feedback in json format.
input/prompt :-
example 1: i love the pizza! ->{sentiment:"positive", "label":1}
example 2: the delivery was late -> {sentiment:"negative", "lable":0}
example 3: the food was okay -> {s:"neutral", "label":0,5}

3. chain of thought (COT): the "logical thinker"
- this is the most imp. technique to slove complex problem.if we can putanything in AI, and we give prompt "think step by step" but AI will look in full sentence and create the logic then give the output.so it's create a tittle "hallucination"/confusion .

- use case -> 
- prompt ->"a farmar has 15 sheep.all but 8 die. How much are left ? let's think step-by-step"
1. total sheep - 15
2. all but 8 die means only 8 are left but rest sheep are die.
3. so only 8 sheeps are present.

final ans-8.

4. Instruction prompting : framework 
- in this prompting we can put step by step instruction so that it will give the required output.
- personal(role): "act as a senior python dev"
- constraints(limit): "don't use external libraries. keep code under 20 lines"
- specific instruction : "explain the code like i am 5 years old "
use case -> "act as a polite HR manager.write a rejection email for a candidate who cleared the interview but we can't hire due to budget cuts.Mention that we will keep their cv for future.constrains ->keep a simple & empathetic.don't mention the exact budget amount."

Module 3- advanced prompt engineering framework ->
1. ReAct framework (reason  + action)
- ReAct means reason + acting.
- before some time AI only think or AI only give the result but now in ReAct framework AI will work on the basis of a loop.like it will think first then give the result then think again wheather it's right or worng then again give the result.
Use case -> Researching a market trend using AI with browsing capabilities (like chatGPT with search or perplexity)

prompt -> "slove the following task using a thought-action-observation loop.Task:analyze the current stock performance of NVIDIA compared to its competitors in the last 7 days. instruction:1. start with a 'thought'(what do we need to find?) 2.perform an action(search for the specific data) 3.provide an observation(summarize what we find). 4.repeat untill you can provide a final recomendation for a short-term investor"

2. Three of Thoughts(TOT)

- "three of thoughts" is more efficient than "chain of thoughts",we can cay TOT
is a big brother of COT.
- in "COT" AI can think for only one line but in "TOT" it can segrigate one line into different branches/nodea like as a tree then think it separately.

Use case -> in TOT the strategies are suppose will take A,B &V in these 3 branches of a line suppose we find B wil work better than C/B then they cancelC/A only take B as the resultant.

prompt -> "imagine three different experts are brainstorming a solution to this problem : how can a small local  bakery increases it's sales by 50% in 3 months with a budget of only $500 ?"

