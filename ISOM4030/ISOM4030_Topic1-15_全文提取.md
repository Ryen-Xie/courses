# ISOM 4030 (L1) — Topic 1-15 讲义全文提取

- 来源：D:\ISOM4030 下 15 份 Topic PDF 讲义（2026-27 Fall，HKUST）
- 提取方式：PDF 文本层 + RapidOCR 图片文字识别；每页页眉的校名/商学院水印已省略
- 说明：纯图形/图表页补充了图示描述，见【图示】字段


---

# Topic 1 - Course Introduction.pdf

共 25 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 1  Course Introduction

【OCR 图内文字】

IS0M4030

【图示】

封面页：蓝色笔刷横幅内白色文字 “ISOM 4030 / Deep Learning for Business Applications”，下方一行 “Topic 1  Course Introduction”。无其它图形。

## 第 2 页

【文本层】

How Much AI Advanced in Just One Year
• Frontier LLMs
• Reasoning
• Agents
• Multimodal
• …

【OCR 图内文字】

How Much Al Advanced in Just One Year
malofscience/18September2025
* Test Coverage
nature
Claude Code v2.0.0
Enterprise
Gemini 3
Seedance
Budit and improve test coverage
2.0
GPT-5
SELF-HELP
Flagship model
Reinforcementlearningteaches
Almodeltoimproveitself
Talkingpolnt
Secondsout
tion
leredlan
DeepseekR1
OpenClaw
EXFOLIATE!EXFOLIATE!
Claude Sonnet 4.5

## 第 3 页

【文本层】

Latest Landscape of Large Language Models
ChatGPT moment

【OCR 图内文字】

Q search...
anthropic
openAl
chinese
google
meta
mistral
other
show only: all
MMLU
Kimi K2 Thinking
03
Claude 3.5Sonnet
GPT01*
.GPT.o1pro.
Qwen3-TD
89.8= human expert
DeepSeek-R1
GPT-5
GPT-Lama 31 405B2
Claude Opus.4
DNova:Pro*3
Qwen3-Next
GPT-4 Classic
Ermie 4.0
80
Grok:4:1Large 3
Claude3.7Sonnet
.Mistral Medium 3
Claude 2.1
Nemotron-4-340B
Claude2Yi-34B
Deepseek2v3.2
U-PaLM
Gemini2.0
Kimi K2.5
Falcon 180B
ODBRX
Gemini-1.5
Claude4.0Sonnet
Titan.
-ChatGPT-(gpt-3.5-turbo)-
70+ IDEAL
.phi:3-mini..
Liama2
Pixtral-126
LLaMA-65B
Chinchilla
NeMo
Ermie 3.5
K2
OLlama 3.23B
60
Grok 4
Skywork-13B
RakutenAl-7B
Gopher
●Minitron-4B
Granite
●Nemotron-322B
Baichuan 2
Pile-T5
OLMoE-1B-7B
Galactica
JetMoE-8B
Griffin
Atlas
40
GPT-3
+BLOOM
·HLAT
BloombergGPT
UL220B
Command-Ro
Hawk
GPT-NeoX
RWKV-v5 Eagle 7B
Rene
Mistral 7B
RoBERTa
Mamba
OrApplerOn-Device Jun 24
20
AMD-Llama-135m
2022
2023
2024
2025
pre-2022
2026
David McCandless, Tom Evans, Paul Barton
MMLU = benchmark for measuring LLM capabilities
Informationisbeautiful//Jan2026
* = parameters undisclosed / source: LifeArchitect // data

## 第 4 页

【文本层】

What’s inside modern LLMs?
Transformer
Architecture
Transformer network 3D visualizer:
https://bbycroft.net/llm
• Modern LLMs are massive statistical artifacts
with specialized mathematical operations
arranged in very particular ways.
• Training the model encodes real-world knowledge
in billions of parameters interspersed throughout
the network.
Iteratively adjusting parameters is akin to a
DJ twiddling knobs on a DJ mixer
Source: https://arxiv.org/pdf/1706.03762.pdf

## 第 5 页

【文本层】

An Example of a Web Dataset
URL Filtering
Text
Extraction
Language Filtering
Gopher Filtering
MinHash Dedup
C4 Filters
Custom Filters
PII Removal
Source: https://huggingface.co/spaces/HuggingFaceFW/blogpost
-fineweb-v1
15-trillion tokens, 44TB disk space

【OCR 图内文字】

FäneWeb
Thefinestcollectionofdatathewebhastooffer
Pll Removal

## 第 6 页

【文本层】

Language models compress the Internet
Chunk of the Internet,
~ dozens terabytesof text
lossy, probabilistic
"zip file of the Internet"
Several months of training on
(hundreds of) thousands of GPUs;
Cost millions of dollars
E.g., Llama 3.1 405B:
2 terabytes in size

【OCR 图内文字】

parameters.zip

## 第 7 页

【文本层】

“Internet Document Simulator”
Prompt
Response
or completion
“Vague recollection of Internet documents”

【OCR 图内文字】

Demo
Llama-3.1-405B-BASE
API
ZIP
parameters.zip
Here'sthetop1olandmarkstosee inBeijing:
TheGreat Wallof ChinaThe GreatWall isamust-seewhen inBeijing.It is oneof theSeven Wondersof theWorld and istheonlyman-made
structurevisiblefromspace.TheGreatWallwasoriginallybuiltasafortificationtokeepouttheinvadingMongoltribes.Thewall spans
over8oookilometersandisan incrediblefeatofengineering.
TheForbiddenCityTheForbiddenCityisapalacecomplexinBeijingthatwashometotheemperorsof theMingandQingdynasties.Itis
thelargestpalacecomplexintheworldand isaUNEscoWorldHeritageSite.TheForbiddenCityisamust-seeforanyoneinterested in
Chinesehistoryand culture.
TheTempleofHeavenTheTempleofHeavenisacomplexofreligiousbuildings inBeijingthatwasusedbytheemperorsoftheMingand
QingdynastiesforannualceremoniesofprayertoHeaven.TheTempleofHeavenisaUNEscoWorldHeritageSiteandisamust-seefor
anyoneinterestedinChinesereligionandculture.
The SummerPalaceThe SummerPalaceisa complexof palaces and gardens inBeijingthat wasusedasa summerresidencebythe
emperorsoftheQingdynasty.TheSummerPalaceisaUNEscoWorldHeritage
EntertexthereandAlwillhelpcompletethesentence

## 第 8 页

【文本层】

LLM Training Pipeline
•
Fine-tuned on curated conversation data with human
-written prompts
and responses
•
Learn to follow instructions and produce contextually appropriate
answers
•
Supervised Learning; Often a one-time effort
Randomly Initialized
Transformer network
Base Model
LLM Assistant
Human-aligned LLM
Assistant
Reinforcement Learning
Fine-tuning
•
Optimized using reward signals (e.g., derived from human feedback)
•
Align outputs with nuanced human preferences, style, and ethical
considerations
•
Reinforcement Learning; Can be iteratively refined with ongoing
feedback
Pretraining
•
Trained on a massive corpus of Internet documents
•
Learns general language patterns (e.g., grammar, semantics,
knowledge)
•
Supervised learning; Usually a single large-scale of training
Supervised Fine-
tuning

## 第 9 页

【文本层】

Doing Next-word Prediction At the Core
• Use supervised learning to repeatedly predict the next word (known as
language modeling)
As the proctor started the clock, the students opened their exams.
As the proctor started the clock, the
Output (B)
Input (A)
As the proctor started the clock, the students
As the proctor started the clock, the students opened
As the proctor started the clock, the students opened their
students
opened
their
exams

## 第 10 页

【文本层】

AI Model Performance In the Past 5 Years
Source: Plot created by Jason Wei
(%)

【OCR 图内文字】

Al Model Performance In the Past 5 Years
100
Trivia questions
80
(TriviaQA)
60
Variousexams
(MMLU)
Graduate-level
Accuracy
STEM(GPQA)
(%)40
Grade-school
Prestigious math
math(GSM8K)
exam (AIME)
20
Competition
SWEtasks(SWE
Humanity's
math (MATH)
benchverified)
lastexam"
2021
2022
2023
2020
2024
2025

## 第 11 页

【文本层】

AI Investing
Source: https://nof1.ai/
See more AI trading competitions:
https://rockalpha.rockflow.ai/
Each model is given $10,000
of real money, in real markets,
with identical prompts and input
data.
The Contestants
•
Claude 4.5 Sonnet,
•
DeepSeek V3.1 Chat,
•
Gemini 2.5 Pro,
•
GPT 5,
•
Grok 4,
•
Qwen 3 Max

## 第 12 页

【文本层】

The Rise of Agentic AI

【OCR 图内文字】

The Rise of Agentic Al
DemisHassabis
Sam Altman
ThrilledtokickofftheGemini2.0erawithGemini2.0Flash,anupdateto
ourworkhorsemodelthatoutperformseven1.5Proattwicethespeed.It
hasreallygreatmultilingual skills,andcannativelycall tools,likeGoogle
Search.It'sthefirstreleaseintheGemini2.0familyofmodels,withmore
WearenowconfidentweknowhowtobuildAGlaswehave
tocomesoon.
traditionally understood it.Webelievethat,in2025,wemayseethe
Thisis really justthebeginning.2025will betheyearofAlagentsand
firstAlagents"jointheworkforce"andmateriallychangetheoutput
Gemini 2.0 will bethegenerationof modelsthatunderpinouragent-
ofcompaniesWecontinuetobelievethatiterativelyputtinggreat
basedwork.We'resh
AI Agents Hackathon 2025
inthehandsofpeopleleadstogreat,broadly-distributed
Flash's new capabiliti
OverviewRules
Sutmission
Discussions
fora universal Alassi
omes.
Microsoft
future of human-ager
ANTHROPIC
ClovdeAplSolutionsReseareh CommitmentsLeors News
TryCld
anAl-poweredcode
Al Agents Hackathon
Building effective
Aprit8-April30,2025
We're also sharing a f
agents
navigatevideogames
Alagentshavebeenmakingsignificantstridesintheircapabilities,drivenby
breakthroughs in Al, a
advancements inartificial intelligencetechnologies.With afocus on enhancing
大Build,Innovate,and#Hacktogether!然
theirutility,companiesandresearchersarecontinuously exploringwaystoimprove
these intelligentsystems.By2025,it is expected thatAlagents will'demonstrate
2025itheyearofAagensButwhatexactly isanagenndhowcanyoubuildone?whetheryoureseasoneddevelperorjus
substantialimprovements,includingbettertoolusage,enhancedcontextual
startingout,thisFREEthreeweekvirtualhackathonisyourchanceodivedeepintoAlagentdevelopment
momledssonsemlivnubeoringmworksikmntiKeluw
as
AzureAIAgentsSDKandtheMicrosoft365AgentsSDK.
highlightedbyAnthropic'schiefscientistJaredKaplan.

## 第 13 页

【文本层】

Empowering LLMs with the Agent Framework
LLM
Reasoning &  Planning
Toolset
Use tools
Return
results
...
Web search
Code executor
Other AI models
An agent can use tools,
pursue goals, and
complete multi-step
tasks on behalf of a user.
LLM-based Agent System

【OCR 图内文字】

OtherAl models

## 第 14 页

【文本层】

Knowledge Cutoff
• An LLM’s knowledge cutoff refers to the most recent point in time when the model’s training data was
last updated; It serves as a proxy for the model’s knowledge about the world.

【OCR 图内文字】

ChatGPT v
Share
GPT-5.4（Default
5.4
Compare
Bestintelligenceatscaleforagentic,coding,and
Try in Playground
professional workflows
REASONING
SPEED
PRICE
INPUT
OUTPUT
$2.5·$15
Medium
Text, image
Highest
Input·Output
GPT-5.4 isourfrontiermodelforcomplexprofessionalwork.
?1,050,000contextwindow
Learnmore inourlatestmodelguide.Reasoning.effort
128,000 max output
supports: none (default), low, medium, high and xhigh.
tokens
Aug 31,2025knowledge
Reasoningtoken support

## 第 15 页

【文本层】

LLMs Can Hallucinate
• Data sources llama 3 was trained on only contain
knowledge until the end of 2023.
It may generate factually
incorrect content, a
phenomenon called
hallucination.

【OCR 图内文字】

Presidential elections were held in the United
2024UnitedStatespresidentialelection
States on November 5, 2024.[al The Republican
Party's ticket-Donald Trump,whowas the45th
November 5, 2024[a]
←2020
presidentof theUnitedStates from2017to2021,
2028 →
and JD Vance, the junior U.S.senator from Ohio
538membersoftheElectoral College
defeatedtheDemocraticParty'sticket-Kamala
270 electoral votes neededtowin
Harris,theincumbentU.S.vicepresident,andTim
Opinionpolls
Walz, the 41st governor of Minnesota.[41[7]
63.9% (√ 2.7 pp)[1]
The incumbentpresident, JoeBiden of the
Democratic Party, initially ran for re-election as the
party's presumptive nominee[8][9] However,
Biden'sperformance in the June2024presidential
debate intensified concerns about his age and
health, leading to calls within his partyfor him to
leave the race.[10] After initially declining to
Nominee
Donald Trump
Kamala Harris
Demo
API
铃Llama-3.1-405B-BASE
Party
Republican
Democratic
Home state
Florida
California
Running mate
JDVance
Tim Walz
Electoral vote
312
226
Presidential elections wereheld inthe United States onNovember5,2o24.[3]TheRepublicanParty's ticket-Donald Trump,whowas the
45thpresidentoftheUnitedStatesfrom2017to2021,
andRonDeSantis,the46thgovernorofFloridafrom2019to2023-defeatedtheDemocraticParty'sticketof incumbentpresident Joe
BidenandvicepresidentKamala Harris,as wellas the LibertarianParty's ticket of JoeExotic and John McAfee.Trumpbecamethefirst
presidentsinceGroverCleveland in1892towina second non-consecutiveterm,andthefirstRepublicansinceBenjaminHarrison in1888to
wintheelectoral votewhilelosingthepopularvote.TrumpalsobecamethefirstRepublicansinceRonaldReagan in1984towinover4o0
electoralvotes.Presidential electionresultsmap.ReddenotesstateswonbyTrump/DeSantis,bluedenotesthosewonbyBiden/Harris,and
lightbluedenotesthefaithlesselector'svoteinWashington,D.C.Numbersindicateelectoral votesallottedtothewinnerofeachstate.Biden
securedtheDemocratic nominationwithoutany seriousopposition,whileTrumpnarrowlydefeatedRonDeSantis inthe2o24Republican
primaries that wereheldfromFebruaryto June.Bidenranona campaign of socialliberalismandprogressivism,promotinghis
accomplishmentsinhisfirstterm,suchashishandlingoftheCoviD-19pandemicandhispassageoftheAmericanRescuePlan.Trumpran
onaconservative
EntertexthereandAlwillhelpcompletethesentence

## 第 16 页

【文本层】

Tool Use  — Web Search
User prompt, e.g.,
“Who is the current U.S.
president?”
User prompt + Search results
LLM
Internet
search tool
Final answer
Search query
Search results
...

【OCR 图内文字】

ChatGPT
Ask anything
ThinkingV
ChatGPT can make mistakes. Check important info. See Cookie Preferences.

## 第 17 页

【文本层】

Tool Use  — Code Executor
User prompt, e.g.,
“Count how many dots this
string has: …”
Code Executor
Program
result
LLM
Final answer

【OCR 图内文字】

ChatGPT4oV
Share
JU
Analyzed
python
Always show details
Copy
#Given string of dots
dot_string =
#Countthe number of dots
dot_count = dot_string.count('.')
dot_count
55

## 第 18 页

【文本层】

• Offload specialized tasks (e.g., Web queries, Python
-based calculations, etc.) to dedicated tools.
• LLMs focus on higher-level planning and synthesis.
LLMs Act Like Autonomous Agents
1.
Thought: Do I need to use a tool?
2.
Action: Tool name I want to use
3.
Action Input: The input of the tool.
4.
Observation: The results from the tool.
LLM
Reasoning &  Planning
Toolset
“Who is the current
U.S. president?”
Use tools
Return
results
“Donald Trump”
...
Web search
Code executor
Other AI models
LLM-based Agent System

## 第 19 页

【文本层】

LLMs can break down complex tasks to
subgoals and solve them step by step
“If I have 7 trillion
dollars today, can I
buy Apple, Nvidia,
and Microsoft? If
not, how much
more money do I
need?”
Thought: I need to find the current market capitalization of Apple, Nvidia, and Microsoft to
understand how much it would cost to buy all of them.
Action: use search tool with the query "current market capitalization of Apple, Nvidia, and
Microsoft"
Observation: "Nvidia's market cap stood at $1.832 trillion, while Alphabet's was at $1.814 trillion,
bringing Nvidia behind just Microsoft (MSFT) at $3.015 trillion and Apple (AAPL) at $2.836 trillion."
Thought: Now that I have the market cap for all companies, let's add them together and see if $7
trillion is enough.
Action: use code tool to add up 1.832 trillion, 3.015 trillion, and 2.836 trillion
User prompt
Observation: 7683000000000
Thought: The amount of money needed in addition to the $7 trillion is $683 billion.
Action: finish and output "You need an additional $683 billion to be able to buy Apple, Nvidia, and
Microsoft."

## 第 20 页

【文本层】

LLM agents transformed various applications
Code generation
Cursor, GitHub Copilot, Devin, Google Jules…
Personal assistant
Google Astra, OpenAI GPT-4o,…
Computer use
Anthropic Claude, Google Jarvis, OpenAI Operator
Robotics
Figure AI, Tesla Optimus, NVIDIA GR00T…
•
Finance
•
Education
•
Law
•
Healthcare
•
Cybersecurity
•
…

## 第 21 页

【文本层】

TradingAgents: An Example of A Multi-agent
Trading Framework
•
Inspired by real-world trading
firms.
•
LLM-powered agents in
specialized roles for financial
information preprocessing
•
Improves trading performance
via dynamic collaboration.
Demo: https://www.youtube.com/watch?v=90gr5lwjIho

【OCR 图内文字】

Risk Management Team
yahoo!
Buy Evidence
Market
Aggressive
Bullish
Neutral
Hppai
EODHD
Conservative
Social
Manager
Media
Discussion
Transaction
Bloomberg
reddit
Trader
Proposal
Decision
FinHub
REUTERS
News
OpenAl o1Deep Thinking
Bearish
Sell Evidence
Analyst: Gathers market key poi
Company
Insider
Execution
Funda-
Risk Team:
History
Transactions
Team
Profile
Researcher Team
mentals
Manages risk
Analysts Team
Four analysts concurrently gather relevant market information.
Research Team
The team discusses and evaluates the collected data.
Based on the researchers' analysis, the trader makes the trading decision.
The team assesses the decision against market conditions to mitigate risks.
Fund Manager
The fund manager approves and executes the trade.
Demo: https://wwwyoutube.com/watch?y=9Qgr5lwjlho

## 第 22 页

【文本层】

Why Take This Course?
• Gain an in-depth understanding of where AI excels and where it falls short
• Boost your productivity — Master deep learning and AI tools to become
10x
professionals
• Drive business innovation —  Leverage AI to deliver next-generation products and help
shape the future of business

## 第 23 页

【文本层】

Details, Details…
• Textbook: No required one
• Components of the final grade:
• Lab submissions: 10%
• 3 assignments: 15% each
• A paper-based open-note exam:  45%

## 第 24 页

【文本层】

Prerequisites

【OCR 图内文字】

. Knowledge of calculus and linear algebra, Math 53/54 or equivalent.
: Probability and Statistics, Cs70 or Stat 134. Cs70 is bare minimum
preparation, a stat course is better.
Machine Learning: Cs189, strongly encouraged but not required.
Berkeley
Programming, Cs61B or equivalent. Assignments will mostly use
Python.
UNIVERSITYOFCALIFORNIA

## 第 25 页

【文本层】

Disclaimer!
• We have referred to the following resources in this course:

【OCR 图内文字】

Carnegie
Berkeley
Mellon
ERSITY
University
UNIVERSITYOFCALIFORNIA
1891
ARBOR
Hugging Face
DeepLearning.Al


---

# Topic 2 - Deep Learning Basics.pdf

共 18 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 2    Deep Learning Basics

【OCR 图内文字】

IS0M4030

【图示】

封面页：同款蓝色笔刷横幅 “ISOM 4030 / Deep Learning for Business Applications”，下方 “Topic 2  Deep Learning Basics”。

## 第 2 页

【文本层】

Deep Learning Basics

【图示】

章节页：整页背景为显微镜下植物茎横切组织（蓝紫色染色的细胞网状结构），居中叠字 “Deep Learning Basics”。

## 第 3 页

【文本层】

The Nobel Prize in Physics 2024
Awarded toJohn J. HopfieldandGeoffrey
E. Hinton“for foundational discoveries and
inventions that enable machine learning
with artificial neural networks”

## 第 4 页

【文本层】

AI vs. ML vs. DL
Deep Learning
Artificial Intelligence
Machine Learning
Artificial intelligence: Ability of
a machine to mimic intelligent
behaviour
Machine learning: A field of
study that gives a computer
the ability to learn through
experience and data
Deep learning: A subfield of machine
learning that extracts patterns from
data using neural networks

## 第 5 页

【文本层】

A Machine Learning Problem
Input Features
X
True Labels
Y
y = b + w x
Model
Parameters
e.g., b and w
Predictions
Ŷ
Cost
Output Ŷ
vs
True Y
x = -1,  0,  1,  2,  3,  4
y = -3, -1,  1,  3,  5,  7
Learn from being given “right answers”
Data
Model

【OCR 图内文字】

vs

## 第 6 页

【文本层】

0
100
200
300
400
0
500
1000
1500
2000
2500
Housing Price Prediction
Size (in feet2)
Model 1:      f(x; w, b) = b + w x
Size (feet2)
(x)
Price ($1000)
(y)
2104
400
1416
232
1534
315
852
178
…
…
0
100
200
300
400
0
500
1000
1500
2000
2500
Housing Price
(in $1000’s)

【OCR 图内文字】

(y)

## 第 7 页

【文本层】

0
100
200
300
400
0
500
1000
1500
2000
2500
0
100
200
300
400
0
500
1000
1500
2000
2500
Can We Fit a Curve to Data?
0
100
200
300
400
0
500
1000
1500
2000
2500
Housing Price
(in $1000’s)
Size (in feet2)
Question: What would be the model specification that
allows us to fit such a curve?

## 第 8 页

【文本层】

0
100
200
300
400
0
500
1000
1500
2000
2500
0
100
200
300
400
0
500
1000
1500
2000
2500
Can We Fit a Curve to Data?
Model 2:     f(x; w, b) = b + w1 x + w2 x2 + w3 x3
0
100
200
300
400
0
500
1000
1500
2000
2500
Housing Price
(in $1000’s)
Size (in feet2)

【OCR 图内文字】

f(x; W, b) = b + W, X + Wz x2+ W x3

## 第 9 页

【文本层】

Housing Price Prediction with More Input
Features
Size (x1)
# Bedrooms (x2)
Zip Code (x3)
Wealth(x4)
Price (y)
2104
5
⋮
⋮
400
1416
3
232
1534
3
⋮
⋮
315
852
2
178
…
…
…
…
…
f(x; w, b) = b + w1 x1 + w2 x2+ w3 x3 + w4 x4
Size (x1)
Zip Code (x3)
# Bedrooms (x2)
∑
Price y
Wealth (x4)
w2
w3
w4
w1
b
A function representation
A network representation

## 第 10 页

【文本层】

Housing Price Prediction with Learned
Representations
Size (x1)
Zip Code (x3)
# Bedrooms (x2)
Price y
Wealth (x4)
Family Size h1
Walkability h2
School Quality h3
Learned features or
representations
Size
Zip Code
# Bedrooms
Price y
Wealth
Hidden layer
Input layer
Output layer
A Feedforward Network

## 第 11 页

【文本层】

Neurons in the Brain
US National Institutes of Health, National Institute on Aging

【OCR 图内文字】

Dendrites
Axon
Electrical Impulses
Neurotransmitter
Molecules
Receptor
Synapse

## 第 12 页

【文本层】

σ z =
1
1 + e−z
z
Sigmoid function
Activation function
x3
x2
x1
x4
w1
w4
∑
σ (∑wi xi+ b)
σ
b
w3
w2
Output layer
Hidden layer
Input layer
A loose analogy between biological
neurons and artificial neurons

【OCR 图内文字】

Dendrites
Cell body
with nucleus
W1
Myelin sheath
X2
W2
Axon
Synapse
W3
o (Z W; X;+ b)
W4

## 第 13 页

【文本层】

Building neural networks as if we’re building
with Lego
A 2-layer Neural Network
A 3-layer Neural Network
A deep neural network
…
Training data
Objective
Fully-connected or dense layers
Layer-wise organization

## 第 14 页

【文本层】

Why Deep Learning?
• Domain knowledge is required!
• This feature engineering pipeline is time
-consuming, brittle, and not scalable in practice.
Input image
Hand-engineered features
Learning algorithm, e.g., SVM
Lines &
Edges
Trunk,
Tusks,
Legs, etc.

【OCR 图内文字】

0.5
0.1
0.2
0.6
0.7

## 第 15 页

【文本层】

• Deep learning allows us to learn higher-level, more abstract representations directly from raw data
• Reduce the needs for domain knowledge and feature engineering.
Why Deep Learning?
Input image
Low-level features:
Lines & Edges
Mid-level features
Eyes, Noses & Ears
High-level features
Facial Structures
…
…
…
Deep learning is
representation learning!
Feature extraction
+ Learning
algorithm

## 第 16 页

【文本层】

Raw data can take variousforms
• Images
• Text
• Audio
• Biological data
• And many others
Characters:     I     S     O     M           4     0     3     0
Words:       deep           learning         for          business        applications

## 第 17 页

【文本层】

Deep Learning in a Nutshell
• Composed of multi-layer general modules (instead of specialized features)
• Learn multiple levels of representations
• Implement extremely intricate input
–output mappings
Input
Output
. . .
Fully-connected layer
Convolutional layer
σ
σ
tanh
tanh
σ
Long Short-term Memory Cell
Multi-Head
Self-Attention
Feed Forward
Add & Norm
Add & Norm
Transformer Encoder Block

## 第 18 页

【文本层】

Deep Learning Frameworks

【OCR 图内文字】

Keras
mxnet
Microsoft
Cognitive
Toolkit
PyTorch
TensorFlow
theano
torch

【图示】

“Deep Learning Frameworks” 标题 + 8 个深度学习框架标识：Keras（红色 K 方块）、MXNet（蓝色圆形 mxnet）、Microsoft Cognitive Toolkit（圆形三节点标志）、TensorFlow（橙色 T 箭头）、PyTorch（红色火焰）、Torch（青色节点图）、Apache MXNet（彩色 “16/A” 标志）、Theano（文字标识）。


---

# Topic 3 - Loss Function & Gradient Descent.pdf

共 36 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 3    ML Fundamentals I:
Loss Function & Gradient Descent

【OCR 图内文字】

IS0M4030
ML Fundamentals l:

## 第 2 页

【OCR 图内文字】

MASTERING MACHINELEARNING

【图示】

章节页：深色科技感背景，一只透明蓝色机械手爪悬停在发光电路板/代码纹理上方，叠着蓝色横条与白色英文 “MASTERING MACHINE LEARNING”。

## 第 3 页

【文本层】

Linear Regression
Housing Price
(in 1000’s of dollars)
0
100
200
300
400
500
0
0.5
1
1.5
2
2.5
3
Size (in 1000 feet2)
Given the “right answer” for each
example in the dataset
Learn a rule or model that can
predict a number for a new example
Infinitely many possible outputs

【OCR 图内文字】

1.5
0.5
2.5

## 第 4 页

【文本层】

Size (feet2)
(x)
Price ($1000)
(y)
2104
400
1416
232
1534
315
852
178
…
…
Terminology
Training Set
Notation:
x = input variables
features
y = output variables
target variables
m = number of training examples
x(i), y(i) = ith training example
Feature
x
Model
Parameters /coefficients /weights
w, b
Prediction
ŷ
or ŷ = f(x; w, b) = w x + b
fw,b(x) = w x + b
A parametric model:
Label
Feature
An example
A data point

## 第 5 页

【文本层】

Scoring the “Fit”: The Cost Function
• Model:                                       f(x; w, b) = b + w x
• The cost (or loss) function: mean of squared errors or residuals
Housing Price
(in 1000’s of dollars)
0
100
200
300
400
500
0
0.5
1
1.5
2
2.5
3
Size (in 1000 feet2)
J w, b =
1
2 m ෍
i=1
m
y i −ŷ i
2
=
1
2 m ෍
i=1
m
y i −f x i ; w, b
2
error
x(i), y(i)
x(i), ŷ(i)

## 第 6 页

【文本层】

Objective
• Goal: Find w and b such that f(x(i); w, b) is close to y(i) for all training examples
x(i), y(i)
Choose w and b to minimize
J w, b
= 1
2m ෍
i=1
m
y i −f x i ; w, b
2
w = 0,b = 150
J(w, b) = 25779.65
w = 20,b = 200
J(w, b) = 11151.72
w = 0,b = 220
J(w, b) = 9289.82
w = 71,b = 130
J(w, b) = 2107.93

## 第 7 页

【文本层】

J w, b = 1
2m ෍
i=1
m
y i −f x i ; w, b
2
Visualizing the Cost Function:
3D Surface Plot
3D Surface Plot
A bowl-shaped (convex)cost function

【OCR 图内文字】

400000
2m
300000
200000
100000
400
300
200
-100

## 第 8 页

【文本层】

Contour Lines: Intuition
Source: https://gisgeography.com/contour
-lines-topographic-map/

## 第 9 页

【文本层】

J w, b = 1
2m ෍
i=1
m
y i −f x i ; w, b
2
Visualizing the Cost Function
3D Surface Plot
3D Contour Plot
w and b that make J w, b attain its minimum

【OCR 图内文字】

2m
400000
300000
200000
100000
400
-200
300
-100

## 第 10 页

【文本层】

Visualizing the Cost Function
3D Contour Plot
2D Contour Plot

【OCR 图内文字】

336981.83
300
400000
300000
J(w, b)
200
200000
2623.78
100000
100
400
207913.81

## 第 11 页

【文本层】

Gradient Descent Intuition
w
b
J w, b
• Intuition: Going downhill step by step
• Outline:
•
Start with some w and b
•
Take a step in a direction that decreases J(w, b)
•
Repeat until we (hopefully) end up at a minimum
•
But how to find the “best” descent direction to take the
next step?

【OCR 图内文字】

0-
0.2
0.9
0.4
0.8
0.7
0.6
0.5
03
0.1

## 第 12 页

【文本层】

What is the “best” descent direction?
• Direction of steepest descent: a direction in the parameter space that takes us downhill the most for
a
unit stride.
J w, b
The best direction
appears perpendicular
to the contour line
passing through the
current location.

【OCR 图内文字】

300
400000
000008
200
200000
100000
100
500
400
336981.83

## 第 13 页

【文本层】

A Steepest-Descent Step as a Vector
Δw
Δb
•
A vector is defined by its length and the direction it points
•
It can be broken down into parts along each axis,
collectively represented as
Δb
Δw
.

【OCR 图内文字】

400
300
AW
Ab
200
100
336981.83

## 第 14 页

【文本层】

Revision: Derivatives & Partial Derivatives
• A derivative of a function with respect to its
input measures how quickly the function
’s
output changes when we slightly nudge the
input.
• E.g., dJ w1
dw measures the rate of change in J
when we vary w slightly at w1
• Partial derivatives simply extend this concept to
functions of several variables.
w0
J w
w
w1
𝜕J w0
𝜕w
𝜕J w1
𝜕w

## 第 15 页

【文本层】

Exercise
(2, 2)
f x, y = x2 + 1
2 y2 + x y
y
x
(−2, 1)
• Given f x, y = x2 + 1
2 y2 + x y, what are the following
partial derivatives?
•
𝜕f x, y
𝜕x
and
𝜕f x, y
𝜕y
at x = 2 and y = 2
•
𝜕f x, y
𝜕x
and
𝜕f x, y
𝜕y
at x = −2 and y = 1

【OCR 图内文字】

ax
ay
(2, 2)

## 第 16 页

【文本层】

Cheat Sheet for Derivative Rules
• Quotient rule:  d
dx
f x
g x
= f′ x g x −f x g′ x
g x
2
• Chain rule:   d
dx f g x
= d
dg f g x
d
dx g x
• Derivative of exponential functions:   d
dx ex = ex
• Derivative of logarithmic functions: d
dx ln x
= 1
x
• Constant multiple rule:   d
dx cf x
= c d
dx f x
• Sum rule:   d
dx f x + g x
= d
dx f x + d
dx g x
• Power rule:   d
dx xn = n xn−1

## 第 17 页

【文本层】

Exercise
(2, 2)
f x, y = x2 + 1
2 y2 + x y
y
x
(−2, 1)
𝜕f x, y
𝜕x
= 2x + y
𝜕f x, y
𝜕y
= 1
2 × 2y + x = y + x
𝜕f x, y
𝜕x
= 6 and
𝜕f x, y
𝜕y
= 4 at (2, 2)
𝜕f x, y
𝜕x
= −3 and
𝜕f x, y
𝜕y
= −1 at (−2, 1)
6
4
−1
−3
Importantly,
•
At each position, the partial derivatives give us a vector.
•
The vector changes as the location changes.

## 第 18 页

【文本层】

Geometric Properties of Gradient Descent
• The gradient ∇J w, b =
𝜕J w, b
𝜕w
𝜕J w, b
𝜕b
gives the direction of steepest
ascent, which is perpendicular to the contour line
.
• Negating it gives the direction of steepest descent: −∇J w, b
• Repeat updating the values for w and b: w
b ←w
b −
𝜕J
𝜕w
𝜕J
𝜕b
b
w
𝜕J
𝜕b
𝜕J
𝜕w
• But ∇J w, b determines not only the direction of the next step but also its size.
• It is getting smaller and smaller towards 0, as the parameters approach a minimum.

## 第 19 页

【文本层】

Gradients are just learning signals
Input Features
X
True Labels
Y
y = b + w x
Model
Parameters
e.g., b and w
Predictions
Ŷ
Cost
Output Ŷ
vs
True Y
x = -1,  0,  1,  2,  3,  4
y = -3, -1,  1,  3,  5,  7
Data
Model
Errors + intuition
Educated guesses
vs.
Gradient signals
Systematic updates

【OCR 图内文字】

VS.

## 第 20 页

【文本层】

Learning Rate α
• The actual update rule:
wt
bt
←
wt−1
bt−1
− α
∂J wt−1, bt−1
∂w
∂J wt−1, bt−1
𝜕b
• The learning rateα determines how large of a step
to take in the direction of the negative gradient
.
• Goal: Induce the most rapid minimization possible
• An important hyperparameter to tune!

【OCR 图内文字】

15.0
12.5
10.0
7.5
5.0
25
0.0

## 第 21 页

【文本层】

Too Small
Wt ←Wt−1 −α ∇J W
• Small learning rates converge slowly and get stuck in false local minima (where gradient equals
0)
Initial Guess
W
J W

【OCR 图内文字】

wt ← wt-1 -α VJ(W)
250
200
150
100
50

## 第 22 页

【文本层】

Too Large
Wt ←Wt−1 −α ∇J W
• Large learning rates overshoot, become unstable and diverge
Initial Guess
J W
W

【OCR 图内文字】

wt ← wt-1 -αVJ(W)
250
200
150
100
50

## 第 23 页

【文本层】

“Just Right”
Wt ←Wt−1 −α ∇J W
• “Just right” learning rates converge smoothly and avoid local minima
Initial Guess
W
J W

【OCR 图内文字】

wt ← wt-1 -α VJ(w)
250
200
150
100
50

## 第 24 页

【文本层】

Gradient Descent Algorithm
• Repeat until convergence {
wt ←wt−1 −α 𝜕
𝜕w J wt−1, bt−1
bt ←bt−1 −α 𝜕
𝜕b J wt−1, bt−1
}
• Vector form:
wt
bt
←
wt−1 −α 𝜕
𝜕w J wt−1, bt−1
bt−1 −α 𝜕
𝜕b J wt−1, bt−1
Simultaneously
update w and b

【OCR 图内文字】

ab
aw

## 第 25 页

【文本层】

What are
𝜕J w, b
𝜕w
and
𝜕J w, b
𝜕b
when y = b + w x ?
(Optional)
• Recall the expression for the mean squared error cost function:
J w, b = 1
2m ෍
i=1
m
b + w x i −y i
2

【OCR 图内文字】

aw
ab
2m

## 第 26 页

【文本层】

What are
𝜕J w, b
𝜕w
and
𝜕J w, b
𝜕b
when y = b + w x ?
(Optional)
• Recall the expression for the mean squared error cost function:
J w, b = 1
2m ෍
i=1
m
b + w x i −y i
2
𝜕
𝜕w J w, b = 1
2m ෍
i=1
m
𝜕
𝜕w
b + w x i −y i
2
= 1
2m ෍
i=1
m
2 b + w x i −y i
𝜕
𝜕w b + w x i −y i
= 1
m ෍
i=1
m
b + w x i −y i
x i = 1
m ෍
i=1
m
є i x i
𝜕
𝜕b J w, b = 1
m ෍
i=1
m
b + w x i −y i
𝜕
𝜕b b + w x i −y i
= 1
m ෍
i=1
m
є i

## 第 27 页

【文本层】

Convergence Speed When the Cost Surface is a
Quadratic Bowl
• If the ellipse is very elongated, the direction of steepest
descent is almost perpendicular to the direction towards the
minimizer (the long axis)!
• The gradient is big in the direction in which we only want
to travel a small distance.
• The gradient is small in the direction in which we want to
travel a large distance
• Direction of steepest descent does not point at the minimizer
unless the ellipse is a circle.
• Question: Is it possible to transform them into more circular ones?
w
b

## 第 28 页

【文本层】

How to Make the Contours More
Circular?
• Simple: Feature scaling!
• Wenormalizetheinputstohavezeromeanandunitstandar
d deviation (denoted by
xnormalized or z)
• I.e., z i = x i − ഥx
෡σ
where  തx = 1
m σi=1
m x i and ොσ2 = 1
m σi=1
m x i −തx
2
• In machine learning, we don’t really care about the
magnitudes of parameter estimates.
Normalized
features
Non-normalized
features

## 第 29 页

【文本层】

Gradient Descent with Input Normalization

【OCR 图内文字】

15.0
12.5
10.0
Learning rate a: 0.4
Learning rate α: 1.5
7.5
Learning rate α: 1.65
5.0
25
0.0

## 第 30 页

【文本层】

Multiple Features (Input Variables)
Size (x1)
# Bedrooms (x2)
# Floors (x3)
...
Age (xn)
Price (y)
2104
5
1
⋮
45
400
1416
3
2
40
232
1534
3
2
⋮
30
315
852
2
1
36
178
…
…
…
…
…
…
Label
Features
An example
A data point
Notation:
m = number of examples
x(i)  or x(i) = features of ith training example
xj (i) = value of feature j in ith training example
n = number of features
xj = jth input variable or feature

## 第 31 页

【文本层】

Multiple Linear Regression
• Previously:
f(x; w, b) = w x + b
• Now:
• Feature vector: x = x1 , x2 , ⋯, xn and weight vector: w = w1 , w2 , ⋯, wn
• Sum of element-wise products in vector dot product notation:
f(x ; w, b) = w ·x + b
f(x ; w, b) = w1 x1 + w2 x2 + ⋯+ wnxn + b = ෍
j=1
n
wj x𝑗+ b

## 第 32 页

【文本层】

Where there is more than one feature
• Better fit on training data

【OCR 图内文字】

700
600
Housing Price
500
400
300
MeanSqauredError:2043.28
MeanSqauredError:2058.13
200
5432
Bedrooms
3.5
40
of
2.5
3.0
2.0
15
0.5
10
4.5
Size

## 第 33 页

【文本层】

Gradient for Multiple Linear Regression
(Optional)
The mean squared error cost function:
J w, b = 1
2m ෍
i=1
m
y i −f x i ; w, b
2
= 1
2m ෍
i=1
m
y i −෍
j=1
n
wj x𝑗+ b
2
𝜕
𝜕w1
J w, b = 1
m ෍
i=1
m
f x i ; w, b −y i
x1 i = 1
m ෍
i=1
m
є i x1 i
⋮
𝜕
𝜕wn
J w, b = 1
m ෍
i=1
m
f x i ; w, b −y i
xn i = 1
m ෍
i=1
m
є i xn i
𝜕
𝜕b J w, b = 1
m ෍
i=1
m
f x i ; w, b −y i
= 1
m ෍
i=1
m
є i
𝜕
𝜕wj
J w, b = 1
m ෍
i=1
m
f x i ; w, b −y i
xj i = 1
m ෍
i=1
m
є i xj i
Generally,

## 第 34 页

【文本层】

In Matrix-Vector Notation (Optional)
ŷ i = σj=1
n wj xj i + b = x i ∙w + b
x1 1
x2 1
…
xn 1
x1 2
x2 2
…
xn 2
⋮
⋮
⋱
⋮
x1 m
x2 m
…
xn m
w1
w2⋮
wn
+
b
b
⋮
b
ŷ 1
ŷ 2
⋮
ŷ m
=
x 1 ∙w + b
x 2 ∙w + b
⋮
x m ∙w + b
=
# X is a 2-dimensional array of shape (m, n)
# w is a 2-dimensional array of shape (n, 1)
# yhat is a 2-dimensional array of shape (m, 1)
yhat = np.dot(X, w) + b
# equivalently
yhat = X @ w + b
𝜕
𝜕wj
J w, b = 1
m ෍
i=1
m
є i xj i = 1
m є ∙xj
𝜕
𝜕wj
J w, b = 1
m
xj 1
xj 2
⋮
xj m
∙
ŷ 1 −y 1
ŷ 2 −y 2
⋮
ŷ m −y m
# X is a 2-dimensional array of shape (m, n)
# both yhat and y are arrays of shape (m, 1)
np.dot(X.T, yhat – y) / m
# equivalently
X.T @ (yhat – y) / m
An (m, n) array, denote it by X
Calculate model predictions
Calculate partial derivatives
∇J w, b = 1
m X⊤(ŷ −y)

## 第 35 页

【文本层】

Ilya Sutskever & His Quote about Linear Algebra
PhD student of Geoffrey Hinton
Co-founder and former chief scientist at OpenAI
Left OpenAI in 2024 after a “coup” attempt against
Sam Altman
TIME100 AI honoree:
2026, 2024 & 2023

【OCR 图内文字】

Given that the brain is just a bunch of big matrix vector products, linear
algebra deserves more appreciation
7:28AM·May20,2022
117
43
738
81
Co-founder and former chief scientist at OpenAl

## 第 36 页

【文本层】

Implementing Gradient Descent using NumPy
(Optional)
# Step 0 - Initialize parameters b and w randomly
b, *w = np.random.randn(n + 1)
w = np.array(w)
# Set learning rate
lr = 0.1
# Specify number of iterations
n_iterations = 100
for epoch in range(n_iterations):
# Step 1 - Compute model's predicted output
yhat = np.dot(X, w) + b
# Step 2 - Compute the loss using all data points
# Compute individual errors
error = yhat - y
# Compute mean squared error (MSE)
loss = (error ** 2).mean() / 2
# Step 3 - Compute gradients for weights and bias
b_grad = error.mean()
w_grad = (X.T @ error) / m
# Step 4 - Update parameters
b = b - lr * b_grad
w = w - lr * w_grad
print(b, w)


---

# Topic 4 - Classification.pdf

共 27 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 4   ML Fundamentals II:   Classification

【OCR 图内文字】

Topic 4 ML Fundamentals Il:

【图示】

封面页：蓝色笔刷横幅 “ISOM 4030 / Deep Learning for Business Applications”，下方 “Topic 4  ML Fundamentals II:  Classification”。

## 第 2 页

【文本层】

Classification: Breast Cancer Detection
0
1
Benign
Malignant
Tumor Size (diameter in cm)
Tumor Size (cm)
(x)
Malignant?
(y)
10
1
2
0
5
1
12
1
…
…
Training Set
Label
Feature
An example
A data point
A binary classification problem
because there are only two possible outcomes

【OCR 图内文字】

XXX
0-
10
12

## 第 3 页

【文本层】

0
1
Benign
Malignant
Tumor Size (diameter in cm)
Malignant
Benign
• Problem: When a new patient walks in,
how can we determine the malignancy
of the tumor based on its size?
• Goal: find a partitioning of the feature
space that makes the examples in each
resulting region as pure as possible in
terms of their classes
Classification: Breast Cancer Detection
A new patient’s tumor

## 第 4 页

【文本层】

Can we use linear regression to do classification?
0
1
Benign
Malignant
Malignant?0.5
(Yes)
(No)
•
A linear regression prediction:
ŷ = f x; w, b = w x + b
•
Classification:
If f x; w, b ≥0.5  ⟶  1
If f x; w, b < 0.5  ⟶  0
•
Problems:
• Susceptible to outliers
• ŷ can be > 1 or < 0
What about using a function with its range restricted to
[0, 1]?
Tumor Size x

## 第 5 页

【文本层】

Formulation of Logistic Regression
0
1
Benign
Malignant
(Yes)
Tumor Size x
(No)
A logistic regression prediction:
ŷ = f x; w, b =
1
1 + e−w x + b ;  and 0 < f x; w, b < 1
Classification:
Malignant?0.5
1
z
σ z =
1
1 + e−z
Saturating
Saturating
z = w x + b
Sigmoid or
Logistic function
0
0.5
e ≈2.71828
is equivalent to  ቊ
if z = w x + b ≥0
if z = w x + b < 0
ቊ
if f x; w, b ≥0.5
if f x; w, b < 0.5
Decision Boundary!

## 第 6 页

【文本层】

Probabilistic Interpretation
• f x; w, b can be interpreted as P(y = 1|x; w, b)
• Probability that y is 1, given input x and parameters w, b
• E.g., f x; w, b = 0.7 means there is a 70% chance that y is 1
• Equivalently, P(y = 0|x; w, b) = 1 −P(y = 1|x; w, b) = 0.3
1
z = w x + b
σ z =
1
1 + e−z
Sigmoid function
0
0.5

## 第 7 页

【文本层】

Adding features makes separation easier
Malignant
Benign
Tumor Size x1
Age x2
Add features can reduce the number of misclassified points
that end up in the wrong half-space
Tumor Size x1
f x1 , x2 ; w1 , w2 , b =
1
1 + e−w1 x1 + w2 x2 + b
f x ; w, b =
1
1 + e−wx + b

【OCR 图内文字】

1 + e-(W X,+ W, X2+ b)

## 第 8 页

【文本层】

The Graph of Logistic Function with 2
Features
x1
x2
x1
x2

【OCR 图内文字】

XX
X2
X1
X.

【图示】

“The Graph of Logistic Function with 2 Features”：左图把一维 S 形 logistic 曲线沿 x1 方向拉伸成 3D 曲面，底部为一类样本（蓝圈）、顶部为另一类（红叉）；右图用两个倾斜平面（x1、x2 坐标轴）示意把空间中的红叉样本与蓝圈样本分开的决策面。

## 第 9 页

【文本层】

-1
Concept Check: Nonlinear Decision
Boundary
x1
x2
1
-1
1
A reasonable decision boundary should no longer be
a straight line.
Question:
How would you draw a decision boundary to create a
desired partitioning between circles and crosses?

## 第 10 页

【文本层】

• Model specification:
z = w1 x12 + w2 x22 + w3 x1 + w4 x2 + b
• Decision boundary:
x12 + x22 −1 = 0
• σ z =
1
1 + e−z where z = x12 + x22 −1
-1
Nonlinear Decision Boundary
x1
x2
1
-1
1
z > 0
z < 0

【OCR 图内文字】

z = W,X?+W,×?+ W,X, +W4X² + b
X2 +×,² -1= 0
where z = x² + x,² - 1

## 第 11 页

【文本层】

Concept Check: Can we have something like this?
x1
x2
z = b + w1x1 + w2x2
+ w3x12 + w4x22 + w5x1x2
+ w6x13 + w7x12x2 + ⋯
+ ⋯

【OCR 图内文字】

z = b+ W,X,+W2X2
+ W,x? + W4x,?+ WsXX2
+ W6x3 + W,xx + ..

## 第 12 页

【文本层】

Training Set
Tumor Size (cm) (x1)
...
Patient’s Age (years) (xn)
Malignant? (y)
10
⋮
52
1
2
73
0
5
⋮
55
0
12
49
1
…
…
…
…
Labels
Features
An example
A data point
Notation:
m = number of examples
x(i)  or x(i) = features of ith training example
How to choose w = w1 , w2 , ⋯, wn and b?
xj (i) = value of feature j in ith training example
n = number of features
xj = jth input variable or feature
Given z = w · x + b, f x ; w, b = σ z = σ w · x + b =
1
1 + e−w · x + b

## 第 13 页

【文本层】

• Use squared error y i −f x i ; w, b
2
again?
Logistic Regression Cost Function
Non-convex
Convex
1
0

【OCR 图内文字】

-f(x();w,b))
Local Minimum
Global Minimun
Global Minimum

## 第 14 页

【文本层】

Cross-entropy Loss: Intuition
• Cross-entropy loss (a.k.a. negative log-likelihood loss):
J w, b = 1
m σi=1
m
−1 −y i
log 1 −ŷ i
−y i log ŷ i
where ŷ = f x ; w, b
• Recall that ŷ i and 1 −ŷ i represent the model’s predicted probability distribution over the positive and negative classes
for the ith example.

## 第 15 页

【文本层】

Cross-entropy Loss: Intuition
• Cross-entropy loss (a.k.a. negative log-likelihood loss):
J w, b = 1
m σi=1
m
−1 −y i
log 1 −ŷ i
−y i log ŷ i
where ŷ = f x ; w, b
• y i and 1 −y i represent the ith example’s true probability distribution
over the positive and negative classes.
Malignant y i = 1
0
0.5
1
y i = 1
1 − y i = 0
0
0.5
1
ŷ i
1 −ŷ i
0
0.5
1
ŷ i
1 −ŷ i
True probabilities
Predicted
probabilities
Scenario 1:    ŷ i = 0.8
Scenario 2 :  ŷ i = 0.4
Question:
Which predicted distribution is more
consistent with what we observe in
data?
Which prediction produces a larger
additive term for J w, b

## 第 16 页

【文本层】

Cross-entropy Loss: Intuition
Benign y i = 0
0
0.5
1
ŷ i
1 −ŷ i
0
0.5
1
ŷ i
1 −ŷ i
True probabilities
Scenario 1:    ŷ i = 0.15
Scenario 2 :  ŷ i = 0.55
0
0.5
1
y i = 0
1 − y i = 1
• Cross-entropy loss (a.k.a. negative log-likelihood loss):
J w, b = 1
m σi=1
m
−1 −y i
log 1 −ŷ i
−y i log ŷ i
where ŷ = f x ; w, b
• y i and 1 −y i represent theith example’s true probability distributionover the positive and negative classes.
Question:
Which predicted distribution is more
consistent with what we observe in
data?
Which prediction produces a larger
additive term for J w, b
Predicted
probabilities

## 第 17 页

【文本层】

Cross-entropy Loss
• Cross-entropy loss (a.k.a. negative log-likelihood loss):
J w, b = 1
m σi=1
m
−1 −y i
log 1 −ŷ i
−y i log ŷ i
where ŷ = f x ; w, b
• It quantifies how far the predicted distribution deviates from the true distribution.
• Our objective is, again, to minimize J over w and b.
• J w, b is convex and thereby has a single global minimum.
• But we cannot solve for it analytically! Again, use gradient descent for parameter learning.
True Label
1 −y i
y i
Reduces to
Malignant y i = 1
0
1
−log ŷ i
Benign y i = 0
1
0
−log 1 −ŷ i

## 第 18 页

【文本层】

Gradient Descent for Logistic Regression
• Repeat until convergence {
wjt = wjt−1 −α
𝜕
𝜕w J wt−1, bt−1
bt = bt−1 −α
𝜕
𝜕b J wt−1, bt−1
}
Simultaneously update w and b
Same concepts:
• Monitor gradient descent
• Vectorized implementation
• Feature scaling

【OCR 图内文字】

wt =w
aw
ab

## 第 19 页

【文本层】

What is dσ z
dz when σ z =
1
1 + e−z ? (Optional)
dσ z
dz
= d
dz
1
1 + e−z
=
d
dz 1
1 + e−z −d
dz 1 + e−z
1 + e−z 2
=
−d
dz e−z
1 + e−z 2
=
e−z
1 + e−z 2 =
1
1 + e−z
e−z
1 + e−z = σ z
1 −σ z

【OCR 图内文字】

do(z)
when o(z) =

## 第 20 页

【文本层】

Gradient of Cross-entropy Loss (Optional)
J w, b = 1
m ෍
i=1
m
−y i log f x i ; w, b
−1 −y i
log 1 −f x i ; w, b
But in linear regression:      f(x; w, b) = w · x + b
In Logistic regression:          f x ; w, b = σ w · x + b =
1
1 + e−w · x+ b
𝜕
𝜕wj
J w, b = 1
m ෍
i=1
m
f x i ; w, b −y i
xj i
𝜕
𝜕b J w, b = 1
m σi=1
m
f x i ; w, b −y i
Looks like derivatives
for linear regression

## 第 21 页

【文本层】

Multi-class Classification
x1
x2
x1
x2
Binary classification
Multi-class classification
• Email tagging: Work, friends, family, hobby, …
• Object detection: Pedestrian, car, bicycle, truck, road
sign…

【OCR 图内文字】

Clouds
xxx
X1

## 第 22 页

【文本层】

Multiple Outputs
Pedestrian class 1
Car class 2
Motorcycle class 3
Truck class 4
Specify a model that can output C values at a
time
Ideally, the designated unit outputs
1, while the
others all output 0.
In practice, the model outputs a discrete
probability distribution over C classes.
No. of output units
equals no. of classes
…
E.g.,
Feed in a
motorcycle
example
0
0
1
0
Model
Prediction ŷ
Feature x

## 第 23 页

【文本层】

How to let the model produce
C outputs?
…
Model
Prediction ŷ
Feature x
z1
z2
⋮
zC
x1 +
x2 + ⋯ +
xn
⋮
x1 +
x2 + ⋯ +
xn
x1 +
x2 + ⋯ +
xn
= w21
w22
w2n
+ b2
= wC1
wC2
wCn
+ bC
Just use C sets of parameters!
But these outputs are arbitrary values!
We want them to be non
-negative and add up to 1!
= w11
w12
w1n
+ b1

## 第 24 页

【文本层】

Softmax Function
• Transform z1 , z2 , …, zC with the softmax function:
softmax z =
ez1
σk=1
C
ezk
,
ez2
σk=1
C
ezk
, ⋯,
ezC
σk=1
C
ezk
Every entry is now in (0, 1)
and they sum up to 1
“max” because “amplifies” probability of largest
zk
“soft” because still assigns some probability to smaller zk
softmax
p1
p2
⋮
pC
z1
z2
⋮
zC
Arbitrary Values
Probabilities
1.3
5.1
2.2
0.7
1.1
0.02
0.9
0.05
0.01
0.02
Arbitrary Values
softmax
Probabilities
• This generalization of logistic regression is called softmax regression.

## 第 25 页

【文本层】

One-Hot Encoding
• Each class label is encoded in one-hot format
• No. of distinct vectors = No. of classes
• Clearly, a one-hot vector has a probabilistic interpretation.
• 100% sure that an example belongs to a certain class (because we observe it).
• Trivially, all its entries sum up to 1.
1
0
0
0
0
1
0
0
0
0
1
0
0
0
0
1
Pedestrian class 1
Car class 2
Motorcycle class 3
Truck class 4
softmax
Predicted
Probabilities
0.1
0.2
0.6
0.1
0
0
1
0
One-hot
vector y(i)
…
Model
Prediction ŷ(i)
Feature x
ith example: motorcycle
True
Probabilities

## 第 26 页

【文本层】

Multi-class Cross-entropy Loss
• The multi-class cross -entropy loss:
J W, b = 1
m σi=1
m
σk=1
C
−yk(i) log ŷk(i)
where ŷ i = f x i ; W, b
• It quantifies the discrepancy between two discrete probability distributions
.
• Our objective is to minimize the loss w.r.t. model parameters.
Predicted
probabilities ŷ(i)
0.1
0.2
0.6
0.1
0
0
1
0
True
probabilities y(i)
෍
k=1
4
−yk(i) log ŷk(i) = − log 0.6
The inner summation is a sum over (C − 1) zero
values, since yk = 1 only at a single index
ith example: motorcycle

## 第 27 页

【文本层】

Concept Check
• For a 5-class classification problem, a model may produce the following predictions for an example
from the 4th class. Which prediction adds the lowest cross-entropy loss to the overall loss function?
• Recall: J W, b = 1
m σi=1
m
σk=1
C
−yk(i) log ŷk(i)
[0.1,       0.1,       0.2,      0.5,      0.1]
[0.05,   0.05,   0.6,     0.2,    0.1]
[0.1,     0.08,   0.04,   0.72,    0.06]


---

# Topic 5 - Model Generalization.pdf

共 20 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 5    ML Fundamentals III:
Model Generalization

【OCR 图内文字】

ML Fundamentals Ill:

【图示】

封面页：蓝色笔刷横幅 “ISOM 4030 / Deep Learning for Business Applications”，下方 “Topic 5  ML Fundamentals III:  Model Generalization”。

## 第 2 页

【文本层】

Simulating Training Data
Generate a sample of training data from a
known underlying function, y = f(x)
(shown by the dashed curve).
• Sample a set of x values
• Compute the corresponding y values
using the function.
• Add random noise to reflect real-world
variation.
x
y
Observed data: y = f(x) + ϵ

## 第 3 页

【文本层】

Model Complexity & Capacity
y = b + w1 x
y = b + w1 x + w2 x2
y = b + w1 x + w2 x2 + w3 x3
A model with higher level of complexity is more capable of capturing
nuanced relationships.
True function
Learned model

【OCR 图内文字】

15
10
0.5
0.0
Training MSE: 0.144
Training MSE: 0.139
Training MSE: 0.031
0.2
0.4
0.6
0.8
y=b+w,x
y=b+W,x+W2x2
y=b+W,X+W,x2+W,x3

## 第 4 页

【文本层】

The Problem of Overfitting
High-capacity models may “overfit” the data, learning complex relationships that are not really present.
1st sample
2nd sample
How can we find the right level of complexity?

【OCR 图内文字】

Degree-10 Polynomial
Degree-1 Polynomial
Degree-3 Polynomial
Degree-20 Polynomial
15
10
0.5
0.0
Training MSE: 0.144
Training MSE: 0.031
Training MSE: 0.012
Training MSE: 0.000
0.2
0.6
0.8
0.4
Degree-1o Polynomial
Degree-2o Polynomial
L5
Training MSE: 0.092
Training MSE: 0.024
Training MSE: 0.007

## 第 5 页

【文本层】

Overfitting: The downside of using powerful models
• The training data contains information about the
patterns in the mapping from input to
output (e.g., f(x)).
• This part persists in future examples.
• But any finite training set also contains sample-specific variation (e.g., ϵ).
• It is difficult to distinguish genuine patterns from accidental, sample-specific variation.
• A highly flexible model can fit sample-specific variation really well. (This hurts
generalization!)

## 第 6 页

【文本层】

Model Training & Evaluation
• Remember:Fitting the training data is only an intermediate goal.
• Our real quest is to discovergeneral patternsbased on which we can make accurate
predictions on new examples when they come from the same underlying population.
• Question: How can we evaluate a model’s generalization performance?

## 第 7 页

【文本层】

Model Training & Evaluation
• The true measure of generalization quality can be calculated only when we can apply
the model to an infinite stream of new examples.
• In practice, we only evaluate the model on a finite holdout set of examples by
calculating Jtest.
• Note: Jtest is an estimate of generalization quality.
• A 70/30 or 80/20  train/test split is a common choice for shallow models.

## 第 8 页

【文本层】

How do we calculate Jtest?
✕
✕
✕
✕
✕
✕
✕
✕
✕
✕
✕
✕
✕
✕
x
y
True function
Learned model
✕
Training data
Holdout data
✕
✕
✕
✕
✕
✕
• Recall:
J w, b = 1
2m ෍
i=1
m
y i −f x i ; w, b
2
• At this point, w and b are no longer unknown
quantities. They are learned parameters.
• Plug the (x, y) pairs of all the holdout
examples into the cost function.

## 第 9 页

【文本层】

Fitting Graph & Model Selection
•
Low-complexity models underfit the data,
typically producing large training and test errors.
•
The training error will monotonically decrease as
model complexity increases.
•
The test error tends to decrease only up to the
point where overfitting of the training data begins.
•
Problem: Jtest is likely to be an optimistic estimate
of the generalization quality.
Model Complexity
J
Overfitting
Underfitting
Ideal Range
Training data
Test data

## 第 10 页

【文本层】

Training/Validation/Test Split
• Use Jvalidation to perform model selection
• Use Jtest to estimate generalization quality of the
final model
• Now, Jtest is a fair estimate
• Rules of thumb:
• Traditionally, a 60/20/20 split
• For big data, 98/1/1 , 99.5/0.25/0.25 or so
Training
Test
Validation
Model Complexity
J
Overfitting
Underfitting
Ideal Range
Training data
Validation data

## 第 11 页

【文本层】

How to Choose the “Right” Level of Complexity?
Ideal Range

【OCR 图内文字】

0.200
Training data
Training MSE
Validation data
Validation MES
10
0.175
Mean Squared Error
0.150
0.125
0.0
0.100
-0.5
0.075
0.050
0.025
-1.5
0.2
06
0.8
Polynomial Order
Degree-1 Polynomial
Degree-3 Polynomial
Degree-10 Polynomial
Degree-20 Polynomial
Training MSE: 0.01
Training MSE: 0.14
Training MSE: 0.03
Training MSE: 0.00
Validation MSE: 0.12
Validation MSE: 0.04
Validation MSE: 0.20
Validation MSE: 1356073.23
0.4

## 第 12 页

【文本层】

Overfitting in Classification
x1
x2
x1
x2
x1
x2
Underfit
“Just right”
Overfit
f x ; w, b = σ g x ; w, b
g x ; w, b = b + w1x1 + w2x2
g x ; w, b = b + w1x1 + w2x2
+ w3x1
2 + w4x2
2 + w5x1x2
g x ; w, b = b + w1x1 + w2x2
+ w3x1
2 + w4x2
2 + w5x1x2
+ w6x13 + w7x12x2 + ⋯
+ ⋯
Model Complexity
No. of
misclassifications

## 第 13 页

【文本层】

Addressing Overfitting
• Approach 1 — Get more data!
• Almost always the best bet if data is cheap and you have enough compute power
to train on more data.

## 第 14 页

【文本层】

Addressing Overfitting:
Collect More Training Examples

【OCR 图内文字】

Degree-3 Polynomial
Degree-10o Polynomial
Degree-1 Polynomial
Degree-20 Polynomial
15
10
0.5
0.0
Training MSE: 0.03
Training MSE: 0.01
Training MSE: 0.14
Training MSE: 0.00
Validation MSE: 0.12
Validation MSE: 0.04
Validation MSE: 0.20
ValidationMSE:1356073.23
0.2
0.4
0.6
0.8
Degree-1o Polynomial
Training MSE: 0.13
Validation MSE: 0.01
Validation MSE: 0.09
Validation MSE: 0.03

## 第 15 页

【文本层】

Addressing Overfitting
• Approach 2 — Control a model’s capacity
• Manual selection
• Regularization (a.k.a. weight decay)
• Early stopping (later)
• Noise (later)

## 第 16 页

【文本层】

Regularization to Reduce Overfitting
f x ; w, b = b + w1 x + w2 x2 + w3 x3
f x ; w, b = b + w1 x + w2 x2 + w3 x3
+ w4 x4 + w5 x5 + ⋯ + w10 x10
What if we restrict w4 = w5 = ⋯ = w10 = 0?
What if we could shrink their magnitudes?

【OCR 图内文字】

Degree-3 Polynomial
Degree-10 Polynomial
Degree-10 Polynomial with
Shrunken Coefficients
f(x;, b) = b + W,× + Wzx² + Wsx3
f(x;w,b) = b + W,× + Wz×2 + W,x3
+ W4 x4 + Wsx5+ .. +W1o x10
What if we restrict W4 = Ws = ... = Wo = o?

## 第 17 页

【文本层】

Avoiding Overfitting from Training
• Regularization: Optimize some combination of fit and simplicity
• Regularizing a model by penalizing complexity
min
w, b[Loss x; w, b + λ penalty w ]
• The estimated w are shrunken towards 0 compared with the one learned without the
penalty term.
• λ is a new hyperparameter to tune.

## 第 18 页

【文本层】

Different Choices of Regularization Parameter
A 10th order polynomial:
Underfit
“Just right”
Overfit
f x ; w, b = b + w1 x + w2 x2 + w3 x3
+ w4 x4 + w5 x5 + ⋯ + w10 x10

【OCR 图内文字】

f(x;w,b) = b + W,× + Wzx² + W,x3
+W4 x4 + W, x5 + ... + W1o x10
入=100
入=0.001
入=0
15
0.5
0.0
Training MSE: 0.20
Training MSE: 0.03
Training MSE: 0.01
Validation MSE:0.26
Validation MSE: 0.03
Validation MSE: 0.20
0.4
0.2
0.6
0.8

## 第 19 页

【文本层】

Different Choices of penalty w
• “L2-regularization” (the sum of the squares of the weights)
Jregularized = min
w, b
Loss x; w, b + λ
2m ෍
j=1
n
wn2
• “L1-regularization” (the sum of the absolute values of the weights)
• Automatically perform feature selection (w will have a lot of 0’s)
Jregularized = min
w, b Loss x; w, b + λ
m ෍
j=1
n
wn

## 第 20 页

【文本层】

Comparison among Regularized Models
A common scale used for a search forλ is a logarithmic scale, e.g., [0.001, 0.01, 0.1,  1, 10, 100]
λ = 0.001

【OCR 图内文字】

Degree-1 Polynomial
Degree-3 Polynomial
Degree-10 Polynomial
Degree-20 Polynomial
15
0.5
Training MSE: 0.14
Training MSE: 0.03
Training MSE: 0.01
Training MSE: 0.00
Validation MSE: 0.12
Validation MSE: 0.04
Validation MSE: 0.20
ValidationMSE:1356073.2
0.2
0.4
0.6
0.8
Degree-1oPolynomial
Training MSE: 0.05
Validation MSE: 0.03
Validation MSE: 0.05


---

# Topic 6 - Feedforward Networks I.pdf

共 46 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 6   Feedforward Networks I:
Architecture, Forward propagation & Backpropagation
1

【OCR 图内文字】

14030

## 第 2 页

【文本层】

A Revisit on Housing Price Prediction
Size (x1)
# Bedrooms (x2)
Zip Code (x3)
Wealth (x4)
Price (y)
2104
5
⋮
⋮
400
1416
3
232
1534
3
⋮
⋮
315
852
2
178
…
…
…
…
…
f(x; w, b) = b + w1 x1 + w2 x2 + w3 x3 + w4 x4
Size (x1)
Zip Code (x3)
# Bedrooms (x2)
∑
Price y
Wealth (x4)
w2
w3
w4
w1
b
A function representation
A network representation

## 第 3 页

【文本层】

A Revisit on Housing Price Prediction
Size (x1)
Zip Code (x3)
# Bedrooms (x2)
Price y
Wealth (x4)
Family Size h1
Walkability h2
School Quality h3
Learned features or representations
-
More abstract
-
More invariant to nuisances
-
Easier for predicting label
Size
Zip Code
# Bedrooms
Price y
Wealth
Hidden layer
Input layer
Output layer
A Feedforward Network

## 第 4 页

【文本层】

Output layer
Price y
Perceptron
Hidden layer
Input layer
Activation function
σ z =
1
1 + e−z
z
Sigmoid function
x3
x2
x1
x4
w1
w4
∑
σ (∑ wi xi + b)
b
w3
w2
A single neuron ≈ Logistic regression

【OCR 图内文字】

X1
X2
(Z W; X;+ b)
W4

## 第 5 页

【文本层】

x2
σ
∑
w21
w11
b1
b2
w12
w22
w11
w12
b1
Forward Propagation
w23
w13
x1
x3
σ
∑
σ
∑
ŷ
Input layer
Hidden layer
Output layer
Input layer
Hidden layer
Output layer

## 第 6 页

【文本层】

b1
ŷ
b2
w11
w12
Forward Propagation: Computing Layer
-1
Features
σ
∑
w23
w21
w22
σ
∑
1st hidden unit
z1[1] = w11[1] x1 + w12[1] x2  + w13[1] x3  + b1[1] = w1[1] · x + b1[1]
a1[1] = σ(z1[1] )
σ
∑
w11
b1
x1
x2
w12
w13
x3

【OCR 图内文字】

ist hidden unit
a[1] = 0(z,[1] )

## 第 7 页

【文本层】

b1
ŷ
w11
w12
σ
∑
σ
∑
w11
b1
w12
w13
Forward Propagation: Computing Layer
-1
Features
2nd hidden unit
z2[1] = w21[1] x1  + w22[1] x2 + w23[1] x3  + b2[1] = w2[1] · x + b2[1]
a2[1] = σ(z2[1] )
x1
x3
x2
b2
σ
∑
w23
w21
w22

【OCR 图内文字】

a,[1] = o(z,[1] )

## 第 8 页

【文本层】

b1
ŷ
Forward Propagation: Computing Layer
-1
Features
w11
w12
σ
∑
x1
x2
x3
b1[1]
b2[1]
w11[1]
w12[1]
w13[1]
w21[1]
w22[1]
w23[1]
=                                                      +
z[1]     =      W [1]  x      +     b [1]
b [1]
W [1]
z1[1]
z2[1]
1st hidden unit
z1[1] = w11[1] x1 + w12[1] x2  + w13[1] x3  + b1[1] = w1[1] · x + b1[1]
2nd hidden unit
z2[1] = w21[1] x1  + w22[1] x2 + w23[1] x3  + b2[1] = w2[1] · x + b2[1]
b2
σ
∑
σ
∑
w11
b1
x1
w23
w21
w22
x3
w12
w13
x2

## 第 9 页

【文本层】

Forward Propagation: Computing Model Output
w11
b1
w12
w13
b2
w23
w21
w22
σ
∑
σ
∑
x1
x3
x2
Output
z1[2] = w11[2] a1 [1] + w12[2] a2 [1] + b1[2] = w [2] · x + b1[2]
a1[2] = σ(z1[2] )
ŷ
w11
w12
b1
σ
∑
a2 [1]
a1 [1]

【OCR 图内文字】

a[2] = 0(z,[2] )

## 第 10 页

【文本层】

When we have many hidden layers
റz [1] = W [1] x + b [1]
a [1] = σ(റz [1] )
Input layer
Hidden layer 1 Hidden layer 2
Hidden layer L-1 Output layer
…
W [1] , b [1]
W [2] , b [2]
W [L-1] , b [L-1]
W [L] , b [L]
Parameters:
Forward Propagation
റz [2] = W [2] a [1] + b [2]
a [2] = σ(റz [2] )
റz [L-1] = W [L-1] a [L−2] + b [L-1]
a [L-1] = σ(റz [L-1] )
റz [L] = W [L] a [L−1] + b [L]
ŷ = a [L] = σ(റz [L] )
…
Collectively,
ŷ = a
[L] = σ W
[L] σ(W
[L−1] σ( … σ(W
[2] σ(W
[1]x + b [1] ) + b [2] ) + … ) + b [L−1] ) + b [L]

## 第 11 页

【文本层】

Concept Check
Question: How many weights and bias terms
does this 3-layer feedforward model have?

【OCR 图内文字】

000

## 第 12 页

【文本层】

Concept Check
Number of weights associated with layer l :
number of neurons in layer l−1 × number of neurons in layer
l
3       ×         4    +   4
Number of bias terms for layer l :
number of neurons in layer l
4       ×         3    +   3
3       ×         1    +   1

【OCR 图内文字】

Number of weights associated with layer I :
000
number of neurons in layer I-1 × number of neurons in layer
Number of bias terms for layer I :
number of neurons in layer I

## 第 13 页

【文本层】

Examples of Activation Functions
In recent years, the sigmoid and the tanh activation functions have been increasingly
replaced with the ReLU and its variants, because the latter makes neural networks train
much faster in practice (e.g., 6x)

【OCR 图内文字】

Rectified LinearUnit (ReLU)
LeakyReLU
f(x) =
f(x) = 1-e-2x
f(x) = max(x, 0)
1+ e-x
f(x)=max(x,0.1x)
1 + e-2x
0.5
0.0
-1
-2
-3
1.0

## 第 14 页

【文本层】

Why do we need non-linear activation functions?
• The purpose of activation functions is to introduce non-linearities into the network.
What if we wanted to build a neural network to
distinguish greenvs.redpoints?

【OCR 图内文字】

0.9
0.8
0.7
0.6
0.5
0.4
0.3
0.1
0.2

## 第 15 页

【文本层】

No activationproduces linear decision
boundariesregardless ofthe networksize
Non-linearities allow us to approximate
arbitrarily complexfunctions
Why do we need non-linear activation functions?

【OCR 图内文字】

0.9
0.8
0.7
0.6
0.5
0.4
0.1
0.2
0.3
8'0

## 第 16 页

【文本层】

Why do we need non-linear activation functions?
Malignant
Benign
Tumor Size x1
Age x2
f x1 , x2 ; w1 , w2 , b =
1
1 + e−w1 x1 + w2 x2 + b
Without nonlinear activation in the hidden layers,
even a deep stack of layers is equivalent to a single
layer.
w1 x1 + w2 x2 + b = 0
Demo: http://playground.tensorflow.org/

## 第 17 页

【文本层】

Why do we need non-linear activation functions?
(Optional)
• Let W = W [3] W [2] W [1] and b = W
[3] W
[2] b
[1] + W
[3] b
[2] + b
[3], we have
a [3] = Wx + b
• Without nonlinear activation in hidden layers, even a deep stack of layers is equivalent to
a single
layer.
റz [1] = W [1] x  + b [1]
a [1] = റz [1]
റz [2] = W [2] a [1] + b [2]
a [2] = റz [2]
a [3] = W
[3] W
[2] W
[1] x + b
[1] + b
[2] + b
[3]
റz [3] = W [3] a [2] + b [3]
a [3] = റz [3]

## 第 18 页

【文本层】

w1[2]
w2[2]
w3[2]
Universal Approximator
y
x1
a1
a2
a3
Pre-activations
w11[1]
w21[1]
w31[1]
Activations
Contributions
to output
With enough hidden units, even a
shallow network can describe any
function (a.k.a. input/output mapping)
to arbitrary precision.

【OCR 图内文字】

z11 = wl1×1 + b[1]
al1 = a(|)
w[2la[]
z = w×1 + b[1]
al1I = a(zl)
w[2]a[1]
all = a()
w[2la[1]
+ w[2a[] + w2]al] + b[2]

## 第 19 页

【文本层】

Width vs. Depth
• Width: More neurons per layer
increase the capacity to approximate
complex functions
• Depth: More layers compose simple
features into increasingly higher-level
representations.
Edges/Textures
Fewer hidden units
More hidden units
Parts
Wholes

## 第 20 页

【文本层】

Blue
Green
Red
A Binary Classification Example
y: 1 (cat) vs. 0 (not cat)
64  64  3
255
100
99
…
22
123
94
…
82
77
⋮
⋮
⋱
⋮
67
83
…
142
255
134
134
…
22
123
94
…
4
13
⋮
⋮
⋱
⋮
67
83
…
94
255
231
231
…
22
123
94
92
…
2
120
92
95
…
⋮
⋮
⋮
⋱
⋮
67
83
77
…
202
…
…
…
Turn the values in the RGB matrices into a feature vector that
meets the input specification of a feed
-forward network
255
231
231
⋮
255
134
134
⋮
255
100
99
⋮

## 第 21 页

【文本层】

Cost Function & Optimization Algorithm
• Binary cross-entropy loss:
J W = 1
m ෍
i=1
m
−1 −y i
log 1 −ŷ i
−y i log ŷ i
• How to find values of parameters:
Gradient descent!
• Wt ←Wt−1 −α ∇J W
• However, W consists of a vast number of parameters
spread across many layers.
J W
W
W: Neural network parameters
• To train the model: Optimize parameters to minimize the loss

## 第 22 页

【文本层】

∇J W, b =
What is the Gradient for a Deep Learning Model?
𝜕J
𝜕w11[1]
𝜕J
𝜕w12[1]
𝜕J
𝜕w13[1]
𝜕J
𝜕w21[1]
𝜕J
𝜕w22[1]
𝜕J
𝜕w23[1]
⋮
𝜕J
𝜕w41[1]
𝜕J
𝜕w42[1]
𝜕J
𝜕w43[1]
𝜕J
𝜕w11[2]
𝜕J
𝜕w12[2]
𝜕J
𝜕w13[2]
𝜕J
𝜕w14[2]
⋮
𝜕J
𝜕w41[2]
𝜕J
𝜕w42[2]
𝜕J
𝜕w43[2]
𝜕J
𝜕w1[3]
𝜕J
𝜕w2[3]
𝜕J
𝜕w3[3]
But these partial derivatives cannot be
calculated all at once, again due to the
hierarchical nature of deep learning models.
We need a backward pass to calculate them.

## 第 23 页

【文本层】

Backpropagation: Intuition
• Suppose we tweak w12[1] slightly, it will impact not only a1[1], but alsoall the neurons in the
subsequent layers, thereby affecting the output and the cost
J.
w12[1]
J = 1
m ෍
i=1
m
−y i log a[3] −1 −y i
log 1 −a[3]
• w12[1] t ←w12[1] t−1 −α
𝜕J
𝜕w12[1].
• Recall:
𝜕J
𝜕w12[1] measures how fast the loss changes w.r.t. changes in w12[1].
• To know
𝜕J
𝜕w12[1], we need to know
𝜕J
𝜕a1[1], and in turn to know
𝜕J
𝜕a[2] and
𝜕J
𝜕a[3].
𝜕J
𝜕w12[1]
𝜕J
𝜕a1[1]
𝜕J
𝜕a[2]
𝜕J
𝜕a[3]

## 第 24 页

【文本层】

• We call
𝜕J
𝜕a[l]
the error gradient at layer l and denote it by da[l].
• Backpropagation: Go through a
backward pass to calculate da [l] layer by layer throughout the
network.
Backpropagation
da [3]
da [2]
da [1]
Backpropagation

【OCR 图内文字】

the error gradient at layer I and denote it by da['.
00

## 第 25 页

【文本层】

Backprop is way more involved than forward
prop! (Optional)
• Error gradients can be calculated backward layer by layer using a general
formula:
da [l-1] = da [l] ∘
𝜕a1[l]
𝜕z1[l] ,
𝜕a2[l]
𝜕z2[l] , … W l
where da [l] = da1[l], da2[l], … and
da [l] ∘
𝜕a1[l]
𝜕z1[l] ,
𝜕a2[l]
𝜕z2[l] , … = da1[l] 𝜕a1[l]
𝜕z1[l] , da2[l] 𝜕a2[l]
𝜕z2[l] , …
• Fortunately, modern deep learning frameworks can calculate gradients
automatically for us, once we specify the calculations for the forward pass
.

## 第 26 页

【文本层】

Updating Parameters
• Step 1: Take a batch of training data and perform
forward propagation to compute the loss.
• Step 2: Backpropagate error gradients to get the gradient of the loss with respect to each weight.
• Step 3: Use the gradients to update the weights of the network.
Input layer
Hidden layer 1 Hidden layer 2
Hidden layer L-1 Output layer
…
a [1]
a [2]
a [L-1]
da [L-1]
da [2]
da [1]
a [L]
da [L]

## 第 27 页

【文本层】

Hyperparameters
• Both the number of layers and their widths are
hyperparameters.
• Typically, we choose the layer widths to be
divisible by larger powers of 2.
• This is computationally efficient due to the way memory is allocated and addressed in hardware.
Input layer
Hidden layer 1 Hidden layer 2
Hidden layer L-1 Output layer
…
W [1] , b [1]
W [2] , b [2]
W [L-1] , b [L-1]
W [L] , b [L]
Parameters:

## 第 28 页

【文本层】

Tensorflow & Keras
Your code
tensorflow.keras
TF-only
features
Keras API
import tensorflow as tf
from tensorflow import keras

## 第 29 页

【文本层】

Tensorflow Implementation for Binary
Classification
from tensorflow.keras import Sequential, Input
from tensorflow.keras import layers, losses, optimizers
model = Sequential()
# specify the model architecture
model.add(Input(shape=(64, 64, 3)))
model.add(layers.Flatten())
model.add(layers.Dense(256, activation='relu'))
model.add(layers.Dense(64, activation='relu'))
model.add(layers.Dense(1, activation='sigmoid'))
# choose a loss function to use
loss = losses.BinaryCrossentropy()
# choose an optimization algorithm to use; later
optimizer = optimizers.*(...)
model.compile(...)
model.fit(x_train, y_train)
model.predict(x_new)
…
…
…
12288 units
256 units
64 units
1 units
The shape of x_train :  (mtrain, 64, 64, 3)
The shape of x_new : (mnew, 64, 64, 3)
ŷ

## 第 30 页

【文本层】

x1 +
x2 + ⋯ +
xn
= w31
w32
w3n
+ b3
= w41
w42
w4n
+ b4
Recap: Multi-class Classification
with Shallow Models
Pedestrian class 1
Car class 2
Motorcycle class 3
Truck class 4
z1
z2
z4
x1 +
x2 + ⋯ +
xn
x1 +
x2 + ⋯ +
xn
x1 +
x2 + ⋯ +
xn
= w21
w22
w2n
+ b2
= w11
w12
w1n
+ b1
softmax
Predicted
Probabilities
0.1
0.2
0.6
0.1
0
0
1
0
One-hot
vector y(i)
…
Model
Prediction ŷ(i)
True
Probabilities
Feature
x
z3

## 第 31 页

【文本层】

Recap: Multi-class Classification
with Shallow Models
Pedestrian class 1
Car class 2
Motorcycle class 3
Truck class 4
softmax
Predicted
Probabilities
0.1
0.2
0.6
0.1
0
0
1
0
One-hot
vector y(i)
…
Prediction ŷ(i)
True
Probabilities
Feature x
+
x1
x2
⋮
xn
w41
w42
⋯
w4n
w11
w12
⋯
w1n
w21
w22
⋯
w2n
w31
w32
⋯
w3n
b1
b2
b3
b4

## 第 32 页

【文本层】

Multi-class Classification in Deep Learning
…
…
…
…
C units
softmax
No activation
One level only; shallow
…
…
C units
softmax
Hierarchical; deep

## 第 33 页

【文本层】

Recap: Multi-class Cross-entropy Loss
• The multi-class cross -entropy loss:
J = 1
m ෍
i=1
m
෍
k=1
C
−yk(i) log ŷk(i)
• Recall: Cross entropy compares two probability distributions:
Predicted
probabilities ŷ(i)
0.1
0.2
0.6
0.1
0
0
1
0
True
probabilities y(i)
෍
k=1
4
−yk(i) log ŷk(i) = − log 0.6
The inner summation is a sum over (C − 1)
zero values, since yk = 1 only at a single
index
ith example: motorcycle

## 第 34 页

【文本层】

Keras Implementation for Multi-class
Classification
12288 units
256 units
64 units
4 units
No activation
softmax
…
…
…
from tensorflow.keras import Sequential, Input
from tensorflow.keras import layers, losses, optimizers
model = Sequential()
# specify the model architecture
model.add(Input(shape=(64, 64, 3)))
model.add(layers.Flatten())
model.add(layers.Dense(256, activation='relu'))
model.add(layers.Dense(64, activation='relu'))
model.add(layers.Dense(4, activation='softmax'))
# choose a loss function to use
loss = losses.SparseCategoricalCrossentropy()
# choose an optimization algorithm to use; later
optimizer = optimizers.*(...)
model.compile(...)
model.fit(x_train, y_train)
model.predict(x_new)

## 第 35 页

【文本层】

Loss Function Implementations in Keras
• Mean square error:
• Binary cross-entropy:
• Multi-class cross-entropy:
MeanSquaredError(..., name='mean_squared_error')
BinaryCrossentropy(from_logits=False, ...,
name='binary_crossentropy')
SparseCategoricalCrossentropy(from_logits=False, ...,
name='sparse_categorical_crossentropy')
CategoricalCrossentropy(from_logits=False, ...,
name='categorical_crossentropy')
Specify the loss function using the named argument
loss of model.compile(...)
•
The named argument can either be the name of a
loss function; or
•
a tf.keras.losses.Loss instance.
Require labels to be encoded
in one-hot format
Expect class indices to start  from 0
tf.keras.losses

## 第 36 页

【文本层】

Geoffrey Hinton -  “Godfather of Deep Learning”
• 2018 Turing Award recipient & 2024 Nobel Prize
in Physics laureate
• Key contributions featured in this course:
• Backpropagation (1986)
• ReLU (2010)
• Alexnet (2012)
• Dropout (2014)
• And many more  ...
An interview with Geoffrey Hinton by Andrew Ng:
https://www.youtube.com/watch?v=
-eyhCTvrEtE

## 第 37 页

【文本层】

Appendix for Back Propagation
(Optional)

【图示】

章节页：植物组织显微镜图（蓝紫染色细胞）为背景，居中叠字 “Appendix for Back Propagation (Optional)”。

## 第 38 页

【文本层】

Graphical Representation for
the Chain Rule of Calculus
z(w, b) = w x + b
ŷ = σ z
J ŷ = −y log ŷ −1 −y log 1 −ŷ
z = w x + b
ŷ = σ z
w
b
J ŷ = −y log ŷ −1 −y log 1 −ŷ
dJ
dŷ = −y
ŷ + 1−y
1−ŷ
dŷ
dz = ŷ(1 −ŷ)
𝜕z
𝜕w = x
𝜕z
𝜕b = 1
and
=
dŷ
dz
=
𝜕z
𝜕w
dJ
dŷ
dJ
dŷ
dJ
dz
dJ
dz
𝜕J
𝜕w
A naïve version of backpropagation
=
𝜕z
𝜕b
𝜕J
𝜕b
dJ
dz

## 第 39 页

【文本层】

Backpropagation through a Single Perceptron
• Recall:                                  ak[l] = h( zk[l] )
zk[l] = wk1[l] a1[l−1] + wk2[l] a2[l−1]
+ wk3[l] a3[l−1] + wk4[l] a4[l−1] + bk[l]
• If
𝜕J
𝜕ak[l] is known, we can calculate
𝜕J
𝜕wkj[l] as:
𝜕J
𝜕wkj[l] =
𝜕J
𝜕zk[l]
𝜕zk[l]
𝜕wkj[l] =
𝜕J
𝜕ak[l]
𝜕ak[l]
𝜕zk[l] aj[l−1]
• Additionally, we propagate the gradient signal to the previous
layer:
𝜕J
𝜕aj[l−1] =
𝜕J
𝜕zk[l]
𝜕zk[l]
𝜕aj[l−1] =
𝜕J
𝜕ak[l]
𝜕ak[l]
𝜕zk[l] wkj
wk1
wk4
∑
bk
wk3
wk2
𝜕J
𝜕ak[l]
a1[l-1]
a2[l-1]
a3[l-1]
a4[l-1]
ak[l]
zk[l]
𝜕J
𝜕zk[l]
𝜕J
𝜕 aj[l−1]
Merely an application of the chain rule of calculus!

## 第 40 页

【文本层】

Calculating
𝜕J
𝜕wkj[L] and
𝜕J
𝜕bkj[L]
•
𝜕J
𝜕wj
[3] =
𝜕J
𝜕a[3]
𝜕a[3]
𝜕z[3]
𝜕z[3]
𝜕wj
[3] =
𝜕J
𝜕a[3]
𝜕a[3]
𝜕z[3] aj
[2]
•
𝜕J
𝜕b[3] =
𝜕J
𝜕a[3]
𝜕a[3]
𝜕z[3]
𝜕z[3]
𝜕b[3] =
𝜕J
𝜕a[3]
𝜕a[3]
𝜕z[3]
• The same as the ones for logistic regression
• We call
𝜕J
𝜕a[L]
the error gradient at layer L and
denote it by da[L].
a[3]
da [3]
Recall:
J = 1
m ෍
i=1
m
−y i log a[3] −1 −y i
log 1 −a[3]
a[3] = h(z[3])
z[3] = w1[3] a1[2] + ⋯+ w3[3] a3[2] + b[3]

## 第 41 页

【文本层】

Calculating
𝜕J
𝜕wkj[L−1] and
𝜕J
𝜕bk[L−1]
• If da [2] is known,
𝜕J
𝜕w32[2] = da3[2] 𝜕a3[2]
𝜕z3[2] a2[1]
• The other derivatives in this layer are calculated
in the same way.
• Note that da3[2] = da[3] 𝜕a[3]
𝜕z[3]
𝜕z[3]
𝜕a3[2] = da[3] 𝜕a[3]
𝜕z[3] w3[3]
• All the elements in da [2] can be calculated from
da [3].
• Error gradients are backpropagated layer by layer
through the network to calculate the gradient
.
Recall:
ak[2] = h(zk[2])
zk[2] = wk1[2] a1[1] + ⋯+ wk4[2] a4[1] + bk[2]
a[2]
da [3]
da [2]
Backpropagation

## 第 42 页

【文本层】

Calculating
𝜕J
𝜕wkj[L−2] and
𝜕J
𝜕bk[L−2]
Recall:
ak[1] = h(zk[1])
zk[1] = wk1[1] x1 + ⋯+ wk3[1] x3 + bk[1]
da [3]
da [2]
da [1]
a[1]
Backpropagation
• If da [1] is known,
𝜕J
𝜕w12[2] = da1[1] 𝜕a1[1]
𝜕z1[1] x2
• The other derivatives in this layer are calculated in
the same way.
• Note that da1[1]
= da1[2] 𝜕a1[2]
𝜕z1[2]
𝜕z1[2]
𝜕a1[1] + da2[2] 𝜕a2[2]
𝜕z2[2]
𝜕z2[2]
𝜕a1[1] + da3[2] 𝜕a3[2]
𝜕z3[2]
𝜕z3[2]
𝜕a1[1]
= da1[2] 𝜕a1[2]
𝜕z1[2] w11[2] + da2[2] 𝜕a2[2]
𝜕z2[2] w21[2] + da3[2] 𝜕a3[2]
𝜕z3[2] w31[2]
• All the elements in da [1] can be calculated from da [2].

## 第 43 页

【文本层】

Backprop in Matrix Notation
da1
[1] = da1
[2] 𝜕a1
[2]
𝜕z1[2] w11
[2] + da2
[2] 𝜕a2
[2]
𝜕z2[2] w21
[2] + da3
[2] 𝜕a3
[2]
𝜕z3[2] w31
[2]
da2[1] = da1[2] 𝜕a1[2]
𝜕z1
[2] w12[2] + da2[2] 𝜕a2[2]
𝜕z2
[2] w22[2] + da3[2] 𝜕a3[2]
𝜕z3
[2] w32[2]
da3
[1] = da1
[2] 𝜕a1
[2]
𝜕z1
[2] w13
[2] + da2
[2] 𝜕a2
[2]
𝜕z2
[2] w23
[2] + da3
[2] 𝜕a3
[2]
𝜕z3
[2] w33
[2]
da4
[1] = da1
[2] 𝜕a1
[2]
𝜕z1
[2] w14
[2] + da2
[2] 𝜕a2
[2]
𝜕z2
[2] w24
[2] + da3
[2] 𝜕a3
[2]
𝜕z3
[2] w34
[2]
da[1] = da1[1], da2[1], da3[1], da4[1]
= da1[2] 𝜕a1[2]
𝜕z1[2] , da2[2] 𝜕a2[2]
𝜕z2[2] , da3[2] 𝜕a3[2]
𝜕z3[2]
w11[2]
w12[2]
w13[2]
w14[2]
w21[2]
w22[2]
w23[2]
w24[2]
w31[2]
w32[2]
w33[2]
w34[2]
• Generally, in matrix notation: da [l-1] = da [l] ∘
𝜕a1[l]
𝜕z1[l] ,
𝜕a2[l]
𝜕z2[l] , … W l

## 第 44 页

【文本层】

Recall: What is da
dz when a = σ z =
1
1 + e−z ?
dσ z
dz
= d
dz
1
1 + e−z
=
d
dz 1
1 + e−z −d
dz 1 + e−z
1 + e−z 2
=
−d
dz e−z
1 + e−z 2
=
e−z
1 + e−z 2 =
1
1 + e−z
e−z
1 + e−z
= σ z
1 −σ z
= a 1 −a

【OCR 图内文字】

when a = o(z) =
zp
= (z)(1(z)) =α(1α)

## 第 45 页

【文本层】

Why ReLU makes neural networks train much
faster?
Sigmoid
ReLU
0.25
dσ z
dz
= σ z
1 −σ z
σ z =
1
1 + e−z
dσ z
dz
= σ z
1 −σ z
attains a maximum at 0.25 when σ z = 0.5.
h z = max(0, z)
da [l-1] = da [l] ∘
𝜕a1[l]
𝜕z1[l] ,
𝜕a2[l]
𝜕z2[l] , … W l
𝜕J
𝜕wkj[l] = dak[l] 𝜕ak[l]
𝜕zk[l] aj[l−1]
wkj[l] t ←wkj[l] t−1 −α
𝜕J
𝜕wkj[l]

## 第 46 页

【文本层】

Vanishing Gradients on Sigmoids
• So, every time the error gradient flows through a sigmoid function, its magnitude always
diminishes by at least one quarter.
• da [l] decreases exponentially across layers.
• da [l-1] = da [l] ∘
𝜕a1[l]
𝜕z1[l] ,
𝜕a2[l]
𝜕z2[l] , … W l
• Note: Most of the elements in the middle vector are tiny numbers when
a = σ z .
• This would make upstream layers of a network train much slower than
downstream ones.
• W[l] t ←W[l] t−1 −α ∇J W[l]
• The error gradient used to calculate ∇J W[l] is da [l] .


---

# Topic 7 - Feedforward Networks II.pdf

共 49 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 7     Feedforward Networks II:
Optimization, Regularization & Hyperparameter Tuning
1

【OCR 图内文字】

14030
Feedforward Networks Il:

## 第 2 页

【文本层】

Recap: Forward Prop and Back Prop
• Forward propagation: Take a batch of training data and perform forward propagation to compute the
loss.
• Backpropagation: Backpropagate the loss to get the gradient of the loss with respect to each weight.
Input layer
Hidden layer 1 Hidden layer 2
Hidden layer L-1 Output layer
…
a [1]
a [2]
a [L-1]
da [L-1]
da [2]
da [1]
a [L]
da [L]

## 第 3 页

【文本层】

Computationally Expensive
• Gradient updates based on all training examples could be very expensive to
compute for large neural networks, because:
• The number of parameters is quite large.
• The number of data points is generally also very large.
• Very bad idea for pretty much all neural networks!

## 第 4 页

【文本层】

Minibatch Learning
J =
1
m ෍
i
−y i log ŷ i
−1 −y i
log 1 −ŷ i
• Solution: Compute gradients based on
minibatches (fixed-size subsets) of training examples
• Minibatch learning is used almost universally in training deep neural networks.
1
ℬ෍
i ∈ℬ

【OCR 图内文字】

iEB

## 第 5 页

【文本层】

Minibatch Learning
A single pass over the entire dataset is called an epoch,
during which we perform ൗ
m
ℬ updates to the parameters.
Gradient
based on ℬ1
Gradient
based on ℬ2
Gradient
based on ℬ3
wt, 1
wt, 0
wt, 2
wt, 3 = wt+1, 0
The training set is divided
up into batches

【OCR 图内文字】

based on B2
based on B
based on B3

## 第 6 页

【文本层】

Full-Batch vs. Minibatch Learning
• Full-batch learning always travels
perpendicular to the contour lines.
• Minibatch learning zigzags around the
direction of steepest descent:
w2
w1
w2
w1
Gradient descent based on minibatches is also known as
stochastic gradient descent.

【OCR 图内文字】

W1
W2

## 第 7 页

【文本层】

• The trajectory of stochastic gradient descent becomes noisier as the minibatch size decreases
• But it still makes good progress on average!
Minibatch Learning with Different Batch Sizes

【OCR 图内文字】

15.0
12.5
10.0
7.5
50
Minibatch size: 100
Minibatchsize:10
25
Minibatch size: 5
00
0'9

## 第 8 页

【文本层】

Learning Curves
Sometimes cost functions can look
funnylossfunctions.tumblr.com.

【OCR 图内文字】

Minibatch size =100
20
(full batch)
Minibatchsize=10
Minibatchsize=5
15
10
Minimum: 0.125
12
14
16
18
Numer of updates

## 第 9 页

【文本层】

Concept Check: Is there a flaw here?
• Train a dog/cat image classifier using mini-batch gradient descent; The classes are
balanced.
• You have split your dataset into train, validation, and test sets.
• Within the training set, the images are ordered in such a way that all the dog images come
first and all the cat images come after.

## 第 10 页

【文本层】

Concept Check: Is there a flaw here?
• Train a dog/cat image classifier using mini-batch gradient descent; The classes are
balanced.
• You have split your dataset into train, validation, and test sets.
• Within the training set, the images are ordered in such a way that all the dog images come
first and all the cat images come after.
In practice: Shuffle the dataset (like a deck of cards) once
in advance;
Then, construct each batches out of consecutive samples.

## 第 11 页

【文本层】

Choosing Minibatch Size
• The minibatch size is a hyperparameter that needs to be set.
• For small datasets (e.g., < 2000 examples), just use full-batch gradient descent
• For large neural networks with large and redundant training sets
• Typically, a power of 2 (e.g., 64, 128, 256, 512, or 1024) for computational efficiency on
modern hardware.
• Make sure minibatches fit in GPU/CPU memory

## 第 12 页

【文本层】

The Loss Surface for Large Networks
• The loss surface for large networks could be very
complicated.
• Most zeros of the loss gradient are in fact saddles.
• Saddle point: A point where
• The loss gradient is zero
• The surface increases in some directions, but decreases in
others
• Gradient descent algorithms often get “stuck” in saddle
points.

## 第 13 页

【文本层】

The Loss Landscape of Neural Nets
Neural Network Params
Loss
Pretty hard to visualize, because neural networks
have very large numbers of parameters
But we can give it a try with some clever
dimensionality reduction tricks
Source: https://arxiv.org/pdf/1712.09913.pdf

## 第 14 页

【文本层】

Popular Hypotheses
• In large networks, saddle points are far more common than local
minima.
• Frequency of occurrence exponential in network size
• Most local minima are equivalent
and close to global minimum
• This is not true for small networks.
Source: https://arxiv.org/pdf/1412.0233.pdf

【OCR 图内文字】

nhidden
25
50
100
250
500
0.08
0.09
loss
0.10

## 第 15 页

【文本层】

How to deal with extremely hilly loss
landscape?
• Idea 1: Try lots of different learning rates and see what works “just right”
• Idea 2: Design an adaptive learning rate that “adapts” to the landscape.
• Learning rates are no longer fixed and can be made larger or smaller depending on:
• How large gradient is; how fast learning is happening; size of particular weights;
etc
• Examples of adaptive optimization algorithms: Adam,
Adagrad, RMSProp, etc.

## 第 16 页

【文本层】

Effects of Learning Rate Magnitudes
Epoch
Loss
good learning rate
low learning rate
very high learning rate
high learning rate
Plateau
• A practical guideline that allows us to search over the space of this hyperparameter more efficiently:
... ,        0.0001 ,        0.001 ,           0.01 ,           0.1 ,            1 ,        ...

## 第 17 页

【文本层】

Learning Rate Decay
• When the cost function is not convex, having a large learning rate can actually help escape
local optima and get out of plateaus.
• However, always having a large learning rate will ensure that you never ever find a solution.
Plateau
Reduce
learning
rate helps
Good local optimum
Bad local optimum

## 第 18 页

【文本层】

Case Study: AlexNet
AlexNet (2012), a deep convolutional neural network architecture
, achieved a near-human-
level accuracy in image recognition tasks and won
the ImageNet challenge in 2012.

【OCR 图内文字】

dense
192
8h
128
224
1000
Stride
55
Max
128Max
Pooling
2048

## 第 19 页

【文本层】

Concept Check:  Why accuracy jumps when we
reduce LR?
AlexNet trained on ImageNet
Epoch: number of passes over the
dataset
Accuracy
α = 0.01
α = 0.001
α = 0.0001
Validation accuracy
Training accuracy

【OCR 图内文字】

0.85
0.65
0.60
0.55
0.50
0.45
0.40
0.35
0.30
0.25
0.20
0.10
30
35
40
50
55
60
45
65

## 第 20 页

【文本层】

3D loss landscape visualizer: https://losslandscape.com/explorer

【图示】

章节页：紫红色云雾状 3D 损失曲面渲染图（山谷状高低起伏的地形），左下角小字 “3D loss landscape visualizer: https://losslandscape.com/explorer”。

## 第 21 页

【文本层】

Concept Check:  Why accuracy jumps when we
reduce LR?
High learning rate
explores broad basin
Lower learning rate
resolves finer structure
Smallest learning rate settles
into deep, narrow ravine
Entering a deeper region
can lead to a jump in
accuracy.
Loss

## 第 22 页

【文本层】

Learning Rate Decay Schedule
• Option 1: Decrease the learning rate every fixed number of steps
• Option 2: Adjust the learning rate only when needed
• Step 1: Train with a fixed learning rate until loss stagnates
• Step 2: Let α ←ρα, where typically ρ < 0.1
• Step 3: Return to step 1 and continue training from where we left off
ReduceLROnPlateau(monitor='val_loss', factor=0.1, patience=10, ...)
E.g.,  ExponentialDecay(initial_learning_rate, decay_steps, decay_rate, ...)
tf.keras.optimizers.schedules
tf.keras.callbacks

## 第 23 页

【文本层】

Intuition:  Separating learning rates for
different dimensions
• Observation: Steps in “oscillatory”
directions show high variance.
• We want to choose the right learning rate
for each dimension to damp oscillations.
• Algorithms such as Adam, Adagrad, and
RMSPropcaneffectivelyshrinklearning rate
alongoscillatory directions.
• Many of the convergence issues arise
because we force the same learning rate on all
parameters.
α1
α2

## 第 24 页

【文本层】

Comparison among Different Optimization
Algorithms
Source: https://medium.com/@LayanSA/complete
-guide-to-adam-optimization-1e5f29532c3d

【OCR 图内文字】

OptimizerComparison
SDG
SGDwithMomentum
AdaGrad
RMSprop
-20
-4
-40

## 第 25 页

【文本层】

How to choose among all these optimizers?
• A rule of thumb:
• Adam is a good default choice in many cases; it often works okay even with
constant learning rate.
• Some variants of SGD can outperform Adam but may require more tuning of
learning rate and its decay schedule.

## 第 26 页

【文本层】

Putting It All Together
import tensorflow as tf
from tensorflow.keras import layers, Sequential
from tensorflow.keras import losses, optimizers
# model Specification
model = Sequential([...])
# choose the right loss function
loss_fn = losses.SparseCategoricalCrossentropy()
# pick your favorite optimizer
opt_algo = optimizers.Adam(...)
model.compile(optimizer=opt_algo, loss=loss_fn)
model.fit(x_train, y_train)
model.predict(x_new)
Can be replaced with any
Keras optimizer

## 第 27 页

【文本层】

Recap: Feature Scaling
• We want all input features to be roughly on the same scale.
• Simple solution: Normalize the inputs to have zero mean and unit standard deviation

## 第 28 页

【文本层】

Normalizing Activations?
What if we start getting really different scales for each dimension here?
Question: Can we normalize these activations, too?
Input layer
Hidden layers
Output layer
a [2]
W [3] , b [3]

【OCR 图内文字】

a[2]

## 第 29 页

【文本层】

Batch Normalization
• Batch normalization is a popular and effective technique that
consistently accelerates the convergence of deep network.
• It normalizes the activations of a layer over each minibatch.
• Makes deep networks much easier to train by putting the
parametersa priorion similar scales.
• Improves the gradient flow through the network.
• Allows for higher learning rates
• Acts as a form of regularization (later)
Source: https://arxiv.org/pdf/1502.03167.pdf

## 第 30 页

【文本层】

Batch Normalization (Optional)
• Step 1: Standardize the output of a layer
based on the statistics of the current minibatch ℬt
⋮
E.g.  8 features
minibatch
mean
minibatch standard
deviation
ොμℬt =
μ1
μ2
⋮
μ8
ොσℬt =
σ1
σ2
⋮
σ8
ℬ examples in ℬt
z i = x i −ොμℬt
ොσℬt
⋮
μ1 , σ1

【OCR 图内文字】

μ2
08
IBI examples in Bt
x() -μBt
6Bt
μ, 01

## 第 31 页

【文本层】

Batch Normalization (Optional)
• Step 2: Rescale each dimension withγj and shift the output with βj. Learn them as part of
model training.
• If we denote a normalized example by
z i , the output of Batch Norm is γۨ
z i + β .
γ =
γ1
γ2
⋮
γ8
β =
β1
β2
⋮
β8
E.g.  8 features
scale
parameter
shift
parameter
γ1
γ2
⋮
γ8
ۨ
z1 i
z2 i
⋮
z8 i
+
β1
β2
⋮
β8
z i

## 第 32 页

【文本层】

Batch Normalization During Inference (Optional)
• During training, the mean and variance
estimates are calculated for each minibatch.
• Can’t do this at inference time!
• During inference, we should use some
fixed statistics of the entire dataset.
At the end of training, save the final values of μt and σ2t as μ and σ2
μt ←𝜌 μt−1 + 1 −𝜌 ොμℬt
σ2t ←𝜌 σ2t−1 + 1 −𝜌 ොσ2ℬt
Exponential moving averages
of the mean and variance
So, batch norm functions differently between
training& inference modes.

## 第 33 页

【文本层】

Implementation in Keras
BatchNormalization(...,
center=True, scale=True,
beta_initializer='zeros', gamma_initializer='ones',
...)
Sequential([...,
Dense(unit=64, activation='relu'),
BatchNormalization(),
...])
tf.keras.layers.BatchNormalization
Sequential([...,
Dense(unit=64),
BatchNormalization(),
ReLU(),
...])
After activation step:
Before activation step:

## 第 34 页

【文本层】

Combatting Overfitting of Deep Learning Models
• Neural networks are over-parameterized, possessing many more parameters than are
needed to fit the training data. They
tend to fit it perfectly.
• There are several ways of controlling the capacity of neural networks to prevent overfitting:
• Weight decay
• Early stopping
• Noise injection
• Typically, a combination of several of these methods
is used.

## 第 35 页

【文本层】

Regularizing Neural Networks: Weight Decay
• In deep learning, weight decay remains a popular tool for addressing overfitting.
• Penalize large weights using penalties or constraints on their squared values (L2
regularization) or absolute values (L1 regularization).
kernel_regularizer=regularizers.L2(0.01)
or regularizers.L1(0.001)
tf.keras.regularizers
tf.keras.layers.Dense
regularizers

## 第 36 页

【文本层】

Early Stopping
• If we have lots of data and a big model, it’s very expensive to keep re
-training it with
different weight penalties or different architectures.
• It is much cheaper to start with very small weights and let them grow until the
performance on the validation set starts getting worse.
• Smaller weights give the network less capacity.
• The capacity of the model is limited because the weights have not had time to grow big.

## 第 37 页

【文本层】

• In practice, stop training when the validation error has not decreased for some number of
epochs (called apatience period).
Regularizing Neural Networks: Early Stopping
Loss
Stoptraining here!
Overfitting
TrainingEpochs
Underfitting
Validation
Training
tf.keras.callbacks.EarlyStopping

## 第 38 页

【文本层】

Regularizing Neural Networks: Dropout
• While training, randomly “drop” neurons with some probability
p during each forward/
backward pass.
A sub-
network
sampled on
one step
Full network
A different
sub-network
sampled on
a different
step

## 第 39 页

【文本层】

Different layers can have different dropout probabilities.
In layer 1:
Dropout Prob. = 0.4
In layer 3:
Dropout Prob. = 0.2

【OCR 图内文字】

Dropout Prob. = o.2
a2
iteration: 1
* prediction

## 第 40 页

【文本层】

How could Dropout possibly be a good Idea?
• Forces the network to have a redundant representation
• Intuition: Can’t rely on any one feature
; Try to spread out weights
cat score
has an ear
has a tail
is furry
has claws
mischievous
look
X
X

## 第 41 页

【文本层】

Why having redundant representations
is a good thing?
• The resulting model will have difficulty
distinguishing a cat vs. non-cat, when it is
fed a hairless cat or a fluffy-looking being.
A hairless cat
A fluffy-looking goldfish
• If the network sees a lot of fluffy/furry cats during training, an easy
shortcut is to just use “is furry” to predict “cat”.
• E.g., Set a very high weight on “is furry”

## 第 42 页

【文本层】

Different Behaviors Between Training &
Inference (Optional)
If we denote the output of a
neuron by x, the expected output
from this neuron is
1 −p x + p 0
during training.
Trainning
Prediction
At inference time, no dropout
At training time, the output of each
neuron is set to 0 with probability p
So, expected output at training time
≠ output at prediction time
Question:  How to keep the same expected output?
Solution: We typically divide the output of each neuron by1 −p at trainning time.

## 第 43 页

【文本层】

Implementation in Keras
Dropout(rate, seed=None, ...)
Sequential([...,
Dense(unit=64, activation='relu'),
Dropout(rate=0.2),
...
])
Even the state-of-the-art neural networks get a 1–2% accuracy boost
simply by adding dropout
tf.keras.layers.Dropout

## 第 44 页

【文本层】

How to combine Batch Norm and Dropout
• Each mini-batch is scaled by the mean/variance computed
on just that mini-batch.
• So similar to dropout, Batch Norm adds some noise to each hidden layer’s activations. This has a
slight regularization effect!
• But it is just a secondary (serendipitous) benefit!
• Side note: Minibatch gradient descent with small batch sizes can introduce a similar regularizing
effect due to the randomness it injects into the learning process.
• Don't place a Batch Norm after a Dropout
• If you were to do so, the variance learned by Batch Norm during training would not apply to the
untouched inputs during testing.

## 第 45 页

【文本层】

Hyperparameter Tuning

【图示】

章节页：金属旋钮/推子特写照片（虚化景深），叠字 “Hyperparameter Tuning”。

## 第 46 页

【文本层】

A Variety of Hyperparameters
• With all these tricks, we have a lot of hyperparameters
• Some of them affect optimization (training)
• Learning rate
• Batch normalization
• etc.
• Some of them affect generalization (validation)
• Dropout
• Weight decay
• Architecture (# and size of layers)

## 第 47 页

【文本层】

How do we pick them?
• Recognize which is which: this can really matter!
• Bad learning rate, etc. Their effects show up very early on in the
training process.
• Effect of architecture usually only apparent after training is
done.
Epoch
Loss
good learning rate
low learning rate
very high learning rate
high learning rate
Accuracy still going up,
you need to train longer
Train
Validation
Time
Accuracy
Train
Validation
Huge train/validation gap means overfitting!
Increase regularization, get more data
Time
Accuracy
Train
Validation
Time
Accuracy
No gap between train/validation means underfitting.
train longer, use a bigger model

## 第 48 页

【文本层】

How do we pick them?
• Some hyperparameters are more important than others
• Use random hyperparameter search instead of grid one
ImportantParameter
UnimportantParameter
Grid Layout
ImportantParameter
UnimportantParameter
Random Layout
Source: https://jmlr.org/papers/volume13/bergstra12a/bergstra12a.pdf

## 第 49 页

【文本层】

How do we pick them?
• Coarse to fine: start with broad sweep, then
zero in
• First stage: only a few epochs to get rough
idea of what values work
• Second stage: finer search, longer running
time
• repeat as necessary
for count in range(100):
reg = 10 ** np.random.uniform(-5, 5)
lr = 10 ** np.random.uniform(-3, -6)
for count in range(100):
reg = 10 ** np.random.uniform(-4, 0)
lr = 10 ** np.random.uniform(-3, -4)
adjustrange


---

# Topic 8 - Convolutional Networks I.pdf

共 52 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 8 Convolutional Networks I:
Image Classification with CNNs

## 第 2 页

【文本层】

Computer Vision
“What does it mean, to see? The plain man's answer (and Aristotle's, too) would be,
to know what is where by looking.”
— David Marr, Vision(1982)

## 第 3 页

【文本层】

To discover from images what is present in the world,
where things are,
what actions are taking place, to predict and anticipate events in the world

【OCR 图内文字】

BUSLANE
BUSES.ONLY
7A-7IM
MON-FRI

## 第 4 页

【文本层】

The Rise and Impact of Computer Vision
Robotics
Biology & Medicine
Autonomous Driving
Accessibillity
Mobile
Computing

【OCR 图内文字】

1:20PM
Manoher Paluri
wh 6 t 40:14-P% - a
Withmycollegebuddies inmyfavorite place
ready foragreatwoekend!
BostonDynamics
Imagemaycontain:tree,sky,outdoor
Lkus G Co
ther Like
Comroem
*Share
HDR
Mitchell Fukumoto
VIDEO

## 第 5 页

【文本层】

Images areNumbers
Blue
Green
Red
An image is just a matrix of numbers [0,255], i.e., 1080 1080 3 for an RGB image
255
100
99
…
22
123
94
…
82
77
⋮
⋮
⋱
⋮
67
83
…
142
255
134
134
…
22
123
94
…
4
13
⋮
⋮
⋱
⋮
67
83
…
94
255
231
231
…
22
123
94
92
…
2
120
92
95
…
⋮
⋮
⋮
⋱
⋮
67
83
77
…
202

【OCR 图内文字】

99
22
82
77
94
92
95
29
83

## 第 6 页

【文本层】

Image Classification
• Given multiple categories of images, what are key features that distinguish one
category from another?
Wheels, License
Plate,  Headlights
Door,  Windows,  Steps
Nose Eyes,Mouth

【OCR 图内文字】

M#12.JN9299

## 第 7 页

【文本层】

Manual FeatureExtraction
Problems?
Definefeatures
Domainknowledge
Detect features to classify
Viewpoint Variation
Scale Variation
Illumination Conditions
Intra-Class Variation
Background Clutter
Deformation
Occlusion

## 第 8 页

【文本层】

Learning FeatureRepresentations
• Can we learn a hierarchy of features directly from the data  instead of hand
engineering?
Low-level features
Mid-level features
High-level features
Edges, Darkspots
Eyes, Nose, Ears
Facial Structure

## 第 9 页

【文本层】

Example Dataset: CIFAR10
plane
car
bird
cat
deer
dog
frog
horse
ship
truck
…
…
10 units
softmax
10 classes
50,000 training images
10,000 testing images
Each image is 32 × 32 × 3

【OCR 图内文字】

6op

## 第 10 页

【文本层】

Example for 2× 2 image, 3 classes
(Ship/Cat/Dog)
Inputimage  (2,2)
56
231
24
2
56
234
24
2
0.2
-0.5
0.1
2.0
1.5
1.3
2.1
0.0
0.0
0.25
0.2
-0.3
1.1
3.2
-1.2
=
-98.3
441.8
61.5
+
Stretch pixels into column
W
b
x
+
f(x; W)        =

【OCR 图内文字】

56
1.1
-0.5
0.1
2.0
3.2
0.0
2.1
1.3
24
-1.2
-0.3

## 第 11 页

【文本层】

Interpreting a Linear Classifier
56
234
24
2
0.2
-0.5
0.1
2.0
1.5
1.3
2.1
0.0
0.0
0.25
0.2
-0.3
1.1
3.2
-1.2
=
-98.3
441.8
61.5
+
Stretch pixels into column
56
234
24
2
f(x; W) = W x + b
56
234
24
2
Instead of stretching pixels
out into columns, we can
equivalently stretch rows
of W into images!
0.2
-0.5
0.1
2.0
1.5
1.3
2.1
0.0
0.0
0.25
0.2
-0.3
1.1
3.2
-1.2
-98.3
441.8
61.5
+
+
+
=
=
=

## 第 12 页

【文本层】

Two views of the same operation
0.2
-0.5
0.1
2.0
56
234
24
2
∙
0.2
-0.5
0.1
2.0
56
234
24
2
Element-wise multiplication (i.e., multiply entries
position by position)
followed by summing over the resulting products
Dot product of two vectors (after
flattening)

【OCR 图内文字】

56
0.2
-0.5
0.1
2.0
24

## 第 13 页

【文本层】

Interpreting a Linear Classifier:
Visual Viewpoint
• Linear classifier
learns one
“template” per
category.
• But, context
correlations and
appearance
diversity can easily
overwhelm the
learned templates
plane
car
bird
cat
deer
dog
frog
horse
ship
truck
56
234
24
2
0.2
-0.5
0.1
2.0
1.5
1.3
2.1
0.0
0.0
0.25
0.2
-0.3
plane                      car                        bird                        cat
deer
dog                      frog                      horse                    ship
truck

## 第 14 页

【文本层】

FeedforwardNetworks
…
…
…
10 units
softmax
1st layer can be viewed as a bank of templates;
2nd layer recombines templates
Discernable spatial structures start to emerge!
But most templates are still not interpretable!
100 units

【OCR 图内文字】

gst layer can be viewed as a bank of templates;

## 第 15 页

【文本层】

Translation Invariance
• For a image recognition task, the location of a
pattern isn’t important;
Only the presence of the
pattern matters
• E.g., what a cat looks likedoes not depend
uponwhere it is located.
• Need a network that will “fire”regardless of the
precise location of the target object
Prediction: Cat

## 第 16 页

【文本层】

Locality
=?
We want to be able to classify an X as an X even if it’s
shifted, shrunk, rotated, and
deformed.
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1
1
-1 -1 -1 -1 -1
1
-1
-1 -1
1
-1 -1 -1
1
-1 -1
-1 -1 -1
1
-1
1
-1 -1 -1
-1 -1 -1 -1
1
-1 -1 -1 -1
-1 -1 -1
1
-1
1
-1 -1 -1
-1 -1
1
-1 -1 -1
1
-1 -1
-1
1
-1 -1 -1 -1 -1
1
-1
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 -1 -1 -1 -1 -1
1
-1 -1
-1
1
-1 -1 -1
1
-1 -1 -1
-1 -1
1
1
-1
1
-1 -1 -1
-1 -1 -1 -1
1
-1 -1 -1 -1
-1 -1 -1
1
-1
1
1
-1 -1
-1 -1 -1
1
-1 -1 -1
1
-1
-1 -1
1
-1 -1 -1 -1 -1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1

## 第 17 页

【文本层】

Instead, Looking for Local Patterns
=
=
=

【图示】

“Instead, Looking for Local Patterns”：两张 12×12 左右的黑白棋盘格图像，左侧图像中用蓝色、红色、黄色三个小方框分别圈出左上、中部、左下的 3×3 局部小块，并用 “=” 连线指向右侧图像中相同形状的局部小块，示意同一局部模式在图像不同位置重复出现（卷积核的局部感受野与平移共享）。

## 第 18 页

【文本层】

Recap: Viewing Weights as Templates
56
234
24
2
0.2
-0.5
0.1
2.0
1.5
1.3
2.1
0.0
0.0
0.25
0.2
-0.3
1.1
3.2
-1.2
-96.8
437.9
61.95
+
+
+
=
=
=
Input:
A grayscale image, i.e., a 2-
dimensional array of pixelvalues
Template
matching
scores

【OCR 图内文字】

56
24
-0.5
1.5
1.3
0.0
0.1
2.0
2.1
-0.3
3.2
1.1
-1.2

## 第 19 页

【文本层】

Convolution
1 number
• Instead of “global templates”, we use
“local templates”, called filters.
• Slide (convolve) overall spatial
locations and produce a 2-
dimensional array of numbers as
output.
• The “patchy” operation is called
convolution.
An array of numbers

## 第 20 页

【文本层】

Filters to Detect Local Features
1
-1 -1
-1
1
-1
-1 -1
1
1
-1
1
-1
1
-1
1
-1
1
-1 -1
1
-1
1
-1
1
-1 -1
Filter 1
Filter 2
Filter 3
Filters
We can have different filters detect
different interesting local patterns.

## 第 21 页

【文本层】

-1 -1 -1 -1 -1 -1 -1 -1 -1
-1
1 -1 -1 -1 -1 -1
1 -1
-1 -1
1 -1 -1 -1
1 -1 -1
-1 -1 -1
1 -1
1 -1 -1 -1
-1 -1 -1 -1
1 -1 -1 -1 -1
-1 -1 -1
1 -1
1 -1 -1 -1
-1 -1
1 -1 -1 -1
1 -1 -1
-1
1 -1 -1 -1 -1 -1
1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
1
-1 -1
-1
1
-1
-1 -1
1
The ConvolutionOperation
1
1
1
1
1
1
1
1
1
Add theoutputs
Element-wise
multiply
9 × 9
3 × 3
9
7 × 7

## 第 22 页

【文本层】

1
1
-1
1
1
1
-1
1
1
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1
1 -1 -1 -1 -1 -1
1 -1
-1 -1
1 -1 -1 -1
1 -1 -1
-1 -1 -1
1 -1
1 -1 -1 -1
-1 -1 -1 -1
1 -1 -1 -1 -1
-1 -1 -1
1 -1
1 -1 -1 -1
-1 -1
1 -1 -1 -1
1 -1 -1
-1
1 -1 -1 -1 -1 -1
1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
1
-1 -1
-1
1
-1
-1 -1
1
The ConvolutionOperation
Add theoutputs
Element-wise
multiply
9 × 9
9
5
7 × 7
The filtering output somehow indicates how well the feature is represented in
different portions of the image.
3 × 3

## 第 23 页

【文本层】

The ConvolutionOperation
• We slide the filter over the input image, element
-wise multiply, and add the outputs:
7
-1
1
3
5
-1
3
-1
9
-1
3
-1
1
-1
1
-1
9
-3
1
-1
5
3
3
-3
5
-3
3
3
5
-1
1
-3
9
-1
1
-1
1
-1
3
-1
9
-1
3
-1
5
3
1
-1
7
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1
1 -1 -1 -1 -1 -1
1 -1
-1 -1
1 -1 -1 -1
1 -1 -1
-1 -1 -1
1 -1
1 -1 -1 -1
-1 -1 -1 -1
1 -1 -1 -1 -1
-1 -1 -1
1 -1
1 -1 -1 -1
-1 -1
1 -1 -1 -1
1 -1 -1
-1
1 -1 -1 -1 -1 -1
1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
1
-1 -1
-1
1
-1
-1 -1
1
A  feature map
Convolution
Operator

## 第 24 页

【文本层】

Using multiple filters to extract
different features
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 -1 -1 1 -1 -1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 -1 -1 1 -1 -1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 -1 -1 1 -1 -1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
1
-1
-1
-1
1
-1
-1
-1
1
1
-1
1
-1
1
-1
1
-1
1
-1
-1
1
-1
1
-1
1
-1
-1
0.77 -0.11
0.11
0.33
0.55 -0.11
0.33
-0.11
1.00 -0.11
0.33 -0.11
0.11
-0.11
0.11
-0.11
1.00
-0.33 0.11
-0.11
0.55
0.33
0.33 -0.33
0.55 -0.33
0.33
0.33
0.55 -0.11
0.11
-0.33 1.00 -0.11
0.11
-0.11
0.11
-0.11
0.33 -0.11
1.00 -0.11
0.33 -0.11
0.55
0.33
0.11
-0.11
0.77
0.33 -0.55
0.11
-0.11
0.11
-0.55
0.33
-0.55
0.55 -0.55
0.33 -0.55
0.55 -0.55
0.11
-0.55
0.55 -0.77 0.55 -0.55
0.11
-0.11
0.33 -0.77
1.00 -0.77
0.33 -0.11
0.11
-0.55
0.55 -0.77 0.55 -0.55
0.11
-0.55 0.55 -0.55
0.33 -0.55
0.55 -0.55
0.33 -0.55
0.11
-0.11
0.11
-0.55
0.33
0.33 -0.11
0.55
0.33
0.11
-0.11
0.77
-0.11
0.11
-0.11
0.33 -0.11
1.00 -0.11
0.55 -0.11
0.11
-0.33 1.00
-0.11
0.11
0.33
0.33 -0.33 0.55 -0.33 0.33
0.33
0.11
-0.11
1.00
-0.33 0.11
-0.11
0.55
-0.11
1.00 -0.11
0.33 -0.11
0.11
-0.11
0.77 -0.11
0.11
0.33
0.55 -0.11
0.33

## 第 25 页

【文本层】

Featuremaps are sometimes visually
meaningful
Original
Sharpen
Edge Detect
“Strong” Edge Detect
0
−1
0
−1
5
−1
0
−1
0
0
1
0
1
−4
1
0
1
0
−1
−2
−1
0
0
0
1
2
1

## 第 26 页

【文本层】

Learning Weights in Filters
1 number
A small pattern
A collection of weights
Instead of tuning the numbers in a filter manually, we
can use a neural networkto learn its elements
automatically from data.

## 第 27 页

【文本层】

Convolutional Layer
32 × 32 × 3 colorimage
5 × 5 × 3 filter
convolve (slide) overall
spatial locations
Filters can have depth
32
32
3
28
28
1
Output of the filtering
operation + bias = 1number

【OCR 图内文字】

28

## 第 28 页

【文本层】

Convolutional Layer
convolve (slide) overall
spatial locations
28
1
1
28
32 × 32 × 3 image
5 × 5 × 3 filter
32
32
3

【OCR 图内文字】

28

## 第 29 页

【文本层】

Convolutional Layer
6 5 × 5 × 3 filters
Stack themto
geta 28 × 28 × 6 outputvolume!
Also, 6 biasterms
6 feature maps, each28 × 28 × 1
Convolution Layer
32
32
3

【OCR 图内文字】

32

## 第 30 页

【文本层】

Convolutional Neural Networks
CONV, e.g.,
6 5 × 5 × 3 filters
CONV, e.g.,
10 5 × 5 × 6 filters
...
ConvNetis a sequence of Convolution Layers
28
28
6
24
24
10
CONV
32
32
3

【OCR 图内文字】

32
28
24

## 第 31 页

【文本层】

IntroducingNonlinearities
• Apply after every convolution operation (i.e., after convolutionallayers)
• ReLU: pixel-by-pixel operation that replaces all negative values by zero.
Non-linearoperation!
Only non-negativevalues
Black = negative; white =positivevalues
tf.keras.layers.ReLU
tf.keras.layers.Activation('relu')

## 第 32 页

【文本层】

What do Conv filters learn?
• First-layer conv filters: local image templates
(Often learns oriented edges, opposing colors)
AlexNet: 64 filters, each 11 × 11 × 3
Source: https://dl.acm.org/doi/pdf/10.1145/3065386
ReLU(x)
x

## 第 33 页

【文本层】

What do Conv filters learn?
• Deeper conv layers: Harder to visualize
• Tend to learn larger structures e.g. eyes, letters
6th layer conv layer from an ImageNet model
Source: https://arxiv.org/pdf/1412.6806
ReLU(x)
x

【OCR 图内文字】

Source: https://larxiv.org/pdf/1412.6806

## 第 34 页

【文本层】

Concept Check: How many parameters?
64
64
3
Case 1:   A single neuron in a fully-connected
layer
Case 2:   A single feature map with a 5 × 5 convolution filter
64
64
3

【OCR 图内文字】

Case 2: A single feature map with a 5 X 5 convolution filter
64

## 第 35 页

【文本层】

Concept Check: How many parameters?
64
64
3
Case 1:   A single neuron in a fully-connected
layer
Case 2:   A single feature map with a 5 × 5 convolution filter
64
64
3
64 × 64 × 3 + 1 = 12289
5 × 5 × 3 + 1 = 76
A drastic reduction in
number of parameters!

【OCR 图内文字】

Case 2: A single feature map with a 5 X 5 convolution filter

## 第 36 页

【文本层】

Problem: Feature Maps Shrink with Each Layer
Also, the edge and corner pieces are used less than middle pieces.
nout = nin −f + 1
where f denotes the
filter size.

## 第 37 页

【文本层】

• Solution: Add zero padding around the input before sliding the filter
Padding
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
0
nout = nin −f + 2p + 1
where f denotes the
filter size, and p
denotes the size of zero
padding.
.

## 第 38 页

【文本层】

Concept Check
• What is the size of zero padding if we want to preserve the spatial dimensionality?
5 × 5 filter
7 × 7 input
7 × 7 output

## 第 39 页

【文本层】

Concept Check
• What is the size of zero padding if we want to preserve the spatial dimensionality?
5 × 5 filter
7 × 7 input
7 × 7 output
nout = nin −f + 2p + 1

## 第 40 页

【文本层】

Receptive Fields
For convolution with filter size f, each element in the output
depends on a f × f receptive field in the input

## 第 41 页

【文本层】

Receptive Fields
Each successive convolution adds f – 1 to the receptive field size.
The receptive field size of the  l-th layer is 1 + l × f – 1
Problem: For large images, we need many layers for each output
to “see” the whole image.
Solution: Downsampleinside the network

## 第 42 页

【文本层】

StridedConvolution: Downsampling
Stride = 1
Stride = 2
• Stridespecifies how much we move the
convolution filter at each step.
• The size of an output feature map
:
nout = nin −f + 2p
s
+ 1
where f denotes the filter size, s denotes the
stride, and p denotes the size of zero padding
3 × 3
2 × 2
5 × 5
5 × 5

## 第 43 页

【文本层】

Implementation in Keras
• LayerDimensions:
h × w × d
where h and w are spatialdimensions, and
d (depth) = number of filters.
• Every filter is also associated with a bias term
• The stride s
• Zero padding
• “Valid”: No padding
• “Same”: Pad so that output size is the same as the input
size.
width
height
depth
tf.train.MomentumOptimizer
tf.keras.layers.Conv2D(filters=d, kernel_size=(h, w), strides=s, padding='same')

## 第 44 页

【文本层】

Pooling: Another Way to Downsample
• Downsize spatial dimensions while keeping depth unchanged
• Applied channel-wise: each feature map is pooled independently
•
Why useful?
•
Accelerate the growth of
theeffective receptive field
•
Improve computational efficiency
Pool
Depth: 64
Height:
224
Width:
224
Depth: 64
Width:
112
Height:
112

## 第 45 页

【文本层】

Max Pooling
•
Divide the depth slice into a grid of
non-overlappingtiles
•
No learnable parameters
•
Hyperparameters:
•
Filter size
•
Stride
•
Pooling function, e.g., max, average,
etc.
1
3
2
4
5
6
7
8
3
2
1
0
1
2
3
4
Max pooling
with 2 × 2 filters
and stride 2
Single depth slice
Width
Height
tf.keras.layers.MaxPool2D(pool_size=f, strides=s, ...)
6
8
4
3

## 第 46 页

【文本层】

Downsampling
Representations
max pooling
with a filter size
of 2 × 2 and a
stride of 2
Convolution

【OCR 图内文字】

10

【图示】

“Downsampling Representations”：左侧手写数字 8（MNIST 样本，点阵化），经 “Convolution” 箭头（配一个 3×3 卷积核小图）得到右侧竖排的 4 张特征图（同一数字 8 的不同局部响应），再经 “max pooling with a filter size of 2 × 2 and a stride of 2” 箭头得到更小尺寸的特征图，示意“卷积 + 池化”逐步降采样。

## 第 47 页

【文本层】

Putting It All Together
ReLU(x)
x
Color Image
224 × 224 × 3
Activation Map
224 × 224 × 1
Downsized Activation Map
112 × 112 × 1
Activation
Function
Max
Pooling
3 × 3 × 3 filter
Batch Normalization also makes deep CNNs much easier to train
.

【OCR 图内文字】

RGB

## 第 48 页

【文本层】

Representational Learning in Deep CNNs
Low-level features
Mid-level features
High-level features
Edges, Darkspots
Conv Layer 1
Eyes, Nose, Ears
Conv Layer 2
Facial Structure
Conv Layer 3

## 第 49 页

【文本层】

CNNs for Classification Case Study: VGG-16
• Contains 16 convand fc
layers.
• Only use 3 × 3 conv filters
with stride 1 and pad 1, and
2 × 2 max pool with stride 2
Convolution + ReLU
Max Pooling
Fully-connected + ReLU
Feature Extractor
Classifier

【OCR 图内文字】

Conv-1
Conv-2
Coy-3
2 X 2 max pool with stride 2
Conv-4
Conv-5
FC-6
FC-7
FC-8
1X1 X4096
1 x1 x 1000
14x 14 x 512
28x28×512
7x7X512
56x56x256
112/×112×128
224×224x 64

## 第 50 页

【文本层】

CNNs for Classification: FeatureExtractor
• Learn features in input image through
convolution
• Introduce nonlinearity through
activation function
• Reduce dimensionality and preserve
spatial invariance withpooling
Convolution + ReLU
Max Pooling
Fully-connected + ReLU
Feature Extractor
Classifier

【OCR 图内文字】

Conv-1
Conv-2
Coy-3
Conv-4
Conv-5
FC-6
FC-7
FC-8
1X1X4096
1 x1 x1000
14 x14 x 512
28x28×512
7X7X 512
56x56x256
112/×112×128
224 x 224x 64

## 第 51 页

【文本层】

CNNs for Classification: Classifier
Convolution + ReLU
Max Pooling
Fully-connected + ReLU
Classifier
• Conv and pool layers output high-
level features of input
• Fully connected layer uses these
features for classifying input
image
• Express output as probability of
image belonging to a particular
class

## 第 52 页

【文本层】

BeyondClassification
ObjectDetection
SemanticSegmentation
Grass, Cat, Tree, Sky
ImageCaptioning
The cat is in the
grass.
DOG, DOG, CAT


---

# Topic 9 - Convolutional Networks II.pdf

共 39 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 9   Convolutional Networks II:
Advanced CNN Architectures & Applications

【OCR 图内文字】

Topic 9 Convolutional Networks Il:

## 第 2 页

【文本层】

ImageNet Large Scale Visual Recognition Challenge (ILSVRC)
28.2
25.8
16.4
11.7
7.3
6.7
3.6
3
2.3
5.1
0
5
10
15
20
25
30
2010
2011
2012
2013
2014
2015
2016
2017
2018
Human
Lin etal.
Sanchez&
Perronnin
Krizhevsky etal.
(AlexNet)
Zeiler
&
Fergus
Simonyan&
Zisserman
(VGG)
He et al .
(ResNet)
Russakovsky etal.
Shao etal.
Hu etal.
(SENet)
Szegedy et al.
(GoogLeNet)
Shallow
8 layers
8 layers
19layers
22layers
152layers
152layers
152layers

## 第 3 页

【文本层】

Case Study: AlexNet
13
13
Conv 11 × 11, Stride 4
96 filters
96
55
55
27
27
Overlapping
MaxPool 3 × 3
Stride 2
96
13
13
256
6
6
256
227
227
3
27
27
256
13
13
256
Overlapping
MaxPool 3 × 3
Stride 2
Conv 5 × 5, Pad
2
256 filters
Conv 3 × 3, Pad 1
384 filters
Overlapping
MaxPool 3 × 3
Stride 2
13
384
Conv 3 × 3, Pad 1
384 filters
13
384
Conv 3 × 3, Pad 1
256 filters
4096
4096
1000
FC
FC
FC
Details:
•
First use of ReLU
•
Dropout 0.5
•
SGD with batch size 128
•
Learning rate 0.01,
reduced by 10 when val
accuracy plateaus
•
L2 weight decay 0.0005

## 第 4 页

【文本层】

Case Study: VGGNet
• First architecture that uses principled design:
• All conv are 3 × 3 stride-1 pad-1
• All max pool are 2 × 2 stride-2
• Use a block of conv layers before a pool layer
• After pool, double the number of channels
• VGG-16 and VGG-19 only differs in the number of conv layers
used for the later 2 conv blocks
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
Input
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv,512
Pool
FC4096
FC1000
Softmax
FC 4096
3x3 conv, 512
3x3 conv, 512
Pool
Input
Pool
Pool
Pool
Pool
Softmax
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
FC 4096
FC 1000
FC 4096
VGG16
VGG19

## 第 5 页

【文本层】

Case Study: VGGNet
• Question: What is the effective receptive field  of three
3 × 3 conv (stride 1) layers?
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
Input
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv,512
Pool
FC4096
FC1000
Softmax
FC 4096
3x3 conv, 512
3x3 conv, 512
Pool
Input
Pool
Pool
Pool
Pool
Softmax
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
FC 4096
FC 1000
FC 4096
VGG16
VGG19
A stack of three 3 × 3 conv (stride 1) layers has same effective
receptive field as one 7 × 7 conv layer.
But deeper, more nonlinearities
And fewer parameters: 3 × 32 vs. 72 per channel

## 第 6 页

【文本层】

28.2
25.8
16.4
11.7
7.3
6.7
3.6
3
2.3
5.1
0
5
10
15
20
25
30
2010
2011
2012
2013
2014
2015
2016
2017
2018
Human
Lin et
al
Sanchez&
Perronnin
Krizhevsky etal
(AlexNet)
Zeiler
&
Fergus
Simonyan&
Zisserman
(VGG)
He et al
(ResNet)
Russakovsky et
al
Shao etal
Hu etal
(SENet)
Szegedy et al
(GoogLeNet)
Shallow
8 layers
8 layers
19layers
22layers
152layers
152layers
152layers
“Revolution of depth”
ImageNet Large Scale Visual Recognition Challenge (ILSVRC)

## 第 7 页

【文本层】

He Kaiming
• Currently an associate professor at MIT
• Previously worked at Microsoft and Facebook
• A CUHK alumnus
• 2023 Future Science Prize Laureate

【OCR 图内文字】

Kaiming He
FOLLOW
AssociateProfessor,EECS,MIT
Verified email at mit.edu - Homepage
Computer VisionMachine Learning
TITLE
CITED BY
YEAR
Deep Residual Learning for Image Recognition
351098
2016
KHe, XZhang,S Ren, J Sun
Computer Vision and Pattern Recognition (CVPR), 2016

## 第 8 页

【文本层】

• What happens when
we continue stacking deeper layers on a “plain” convolutional neural network?
• Hypothesis: the problem is an optimization problem, deeper models are harder to optimize
Case Study: ResNet
Iterations
20-layer
Trainingerror
56-layer
Validation error
Iterations
56-layer
20-layer
The deeper model performs worse, but it’s not caused by overfitting.

## 第 9 页

【文本层】

• Problem: How can we make deep models easier to train so that
adding extra layers is
granted not to  hurt performance?
• Solution: Using residual (skip) connections.
• Instead of x[l] = layer(x[l−1]), we let x[l] = x[l−1] + layer(x[l−1]).
• layer(x[l−1]) learns “the residual”, x[l] −x[l−1] .
Residual (Skip) Connections
x[l−1]
layer
Learning the residual is often easier than learning
the full transformation from scratch
x[l]

## 第 10 页

【文本层】

ResNet: A Stack of Residual Blocks
• Every residual block has two 3 × 3 conv layers
• Periodically, double # of filters and downsample
spatially using stride 2 (/2 in each dimension).
Reduce the activation volume by half.
Input
Softmax
7x7 conv, 64, /2
FC 1000
Pool
3x3 conv, 64
3x3 conv, 64
3x3 conv, 128
…
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512, /2
3x3 conv, 128
3x3 conv, 128
3x3 conv, 128
3x3 conv, 128
3x3 conv, 128, /2
3x3 conv, 64
3x3 conv, 64
3x3 conv, 64
3x3 conv, 64
Total depths of 18, 34, 50,
101, or 152 layers for
ImageNet
Source: https://arxiv.org/pdf/1512.03385
relu
relu
x[l−1]
x[l+1]
conv
conv
x[l]
Residual Block

## 第 11 页

【文本层】

• Residual (skip) connections are thought to smooth the loss landscape and make training
easier!
Source: https://arxiv.org/pdf/1712.09913.pdf
Residual Connections
without residual connections
with residual connections
More visualizations: https://www.telesens.co/loss-landscape-viz/viewer.html

【OCR 图内文字】

Source: https:/larxiv.0rg/pdf/1712.09913.pdf

## 第 12 页

【文本层】

Keras Implementation for Skip Connections
tf.keras.layers.Add
...
x2 = keras.layers.Conv2D(6, 3, padding='same')(x1)
x2 = keras.layers.ReLU()(x2)
x3 = keras.layers.Conv2D(6, 3, padding='same')(x2)
x3 = keras.layers.ReLU()(x3)
added = keras.layers.Add()([x1, x3]) # or simply x1 + x3
...
# out = keras.layers.Dense(4)(added)
relu
relu
x[l−1]
x[l+1]
conv
conv
x[l]
Residual connections require branching and merging of 2 paths.
Sequential API doesn’t support this; Use functional API

## 第 13 页

【文本层】

Data Augmentation
• Create virtual training samples
• Rotation
• Random cropping
• Color shifting
• Geometric distortion
Augmented Images
Original Image

【OCR 图内文字】

Horizontal
Vertically
Blur
Darker
Brighter
Grayscale
Noise added

## 第 14 页

【文本层】

Transfer Learning with CNNs
Image
MaxPool
Conv-64
Conv-64
MaxPool
Conv-128
Conv-128
MaxPool
Conv-256
Conv-256
MaxPool
Conv-512
Conv-512
MaxPool
Conv-512
Conv-512
FC-1000
FC-4096
FC-4096
1. Pre-TrainedonImageNet
2. Small Dataset (C classes)
Image
MaxPool
Conv-64
Conv-64
MaxPool
Conv-128
Conv-128
MaxPool
Conv-256
Conv-256
MaxPool
Conv-512
Conv-512
MaxPool
Conv-512
Conv-512
FC-1000
FC-4096
FC-4096
Replace this,
reinitialize the
weights,
and train
Image
MaxPool
Conv-64
Conv-64
MaxPool
Conv-128
Conv-128
MaxPool
Conv-256
Conv-256
MaxPool
Conv-512
Conv-512
MaxPool
Conv-512
Conv-512
FC-1000
FC-4096
FC-4096
Freezethese
Freezethese
With bigger
dataset,train
morelayers
Lower learningrate
when fine-tuning;  1/10 of
original LR is a good
starting point
3. BiggerDataset
Train these layers

## 第 15 页

【文本层】

Beyond Classification
ObjectDetection
SemanticSegmentation
Grass, Cat, Tree, Sky
ImageCaptioning
The cat is in the
grass.
DOG, DOG, CAT

## 第 16 页

【文本层】

Driving Scene
Segmentation

【OCR 图内文字】

road
sidewalk
building
wall
fence
pole
trafhic light
trafhicsign
vegetation
sky
person
rider
car
truck
bus
train
motorcycle
bicycle

【图示】

“Driving Scene Segmentation”：上方为行车记录仪视角的城市街道彩色照片；下方为同一场景的语义分割伪彩色结果。右侧图例按颜色列出类别：road（道路）、sidewalk（人行道）、building（建筑）、wall（墙）、fence（围栏）、pole（杆）、traffic light（交通灯）、traffic sign（交通标志）、vegetation（植被）、terrain（地形）、sky（天空）、person（人）、rider（骑行者）、car（小汽车）、truck（卡车）、bus（巴士）、train（列车）、motorcycle（摩托）、bicycle（自行车）。

## 第 17 页

【文本层】

Semantic Segmentation
Source: https://arxiv.org/pdf/1411.4038.pdf
Label each pixel with a semantic category!
Loss function: Average multi-class cross -entropy loss  across pixels
Grass
Cat
Sky
Tree
Same width
Same
height
No. of units in the non-spatial
dimension equals no. of classes
. . . . . .
Pixel-level
prediction

## 第 18 页

【文本层】

Semantic Segmentation
Source: https://arxiv.org/pdf/1411.4038.pdf
Grass
Cat
Sky
Tree
. . .
Fully Convolutional Network
However, doing all the convolutions at the full spatial resolution
is very computationally expensive!

## 第 19 页

【文本层】

Semantic Segmentation
Source: https://arxiv.org/pdf/1411.4038.pdf
Network designed with all convolutional layers,
with downsampling
and upsampling operations
Grass
Cat
Sky
Tree

## 第 20 页

【文本层】

Learnable Upsampling with
Transposed Convolution
2
1
3
2
1
2
1
2
0
1
0
2
1
1x2
2x2
1x2
2x2
0x2
1x2
0x2
2x2
1x2
nin = 2, nout = 4, stride = 2, p = 1
tf.train.MomentumOptimizer

## 第 21 页

【文本层】

Transposed Convolution
2
1
3
2
0
2
4
4
2
1x1
2x1
1x1
2x1
0x1
1x1
0x1
2x1
1x1
1
2
1
2
0
1
0
2
1

【图示】

“Transposed Convolution”：2×2 输入矩阵 [[2,1],[3,2]] 与 3×3 卷积核 [[1,2,1],[2,0,1],[0,2,1]]，经粉色箭头得到带灰色边框的 7×7 输出网格；网格内只写了符号占位（例如 1x1、2x1、0x1 等，表示输入元素与卷积核元素相乘后落在哪个位置），灰色区域为补零/边界部分，尚未填入数值。

## 第 22 页

【文本层】

Transposed Convolution
2
1
3
2
0
4
0
1
4
2
2
1
1x3
2x3
1x3
2x3
0x3
1x3
0x3
2x3
1x3
1
2
1
2
0
1
0
2
1

【OCR 图内文字】

0×3
23

【图示】

“Transposed Convolution”（续）：同一组输入与卷积核，输出网格开始填入乘积结果：0、4、0、1（第一行），10（第二行首列），以及 1x2、2x2、0x2（第三行）、0x2、2x2、1x2（第四行）等，示意每个输出单元由哪些输入×卷积核项累加得到。

## 第 23 页

【文本层】

Transposed Convolution
2
1
3
2
0
4
0
1
10
5
2
1
0
3
6
3
1x2
2x2
1x2
2x2
0x2
1x2
0x2
2x2
1x2
1
2
1
2
0
1
0
2
1

【OCR 图内文字】

10
0×2
Ox2

【图示】

“Transposed Convolution”（续）：同一转置卷积的最终输出网格，已填满累加数值（如 0、4、0、1；10；1x2、2x2、0x2；6、0x2、2x2、1x2 等），灰色格为边界补零区域，展示 2×2 输入上采样为更大特征图的计算全过程。

## 第 24 页

【文本层】

Transposed Convolution
2
1
3
2
0
4
0
1
10
7
6
3
0
7
0
2
6
3
4
2
1
2
1
2
0
1
0
2
1
tf.keras.layers.Conv2DTranspose

【OCR 图内文字】

10

## 第 25 页

【文本层】

U-Net Architecture
3×3 Convolution (ReLU)
2×2 max pooling
2×2 Transposed Convolution
1×1 Convolution (Sigmoid)
Skip Connection and Concatenation
Source: https://arxiv.org/pdf/1505.04597
Downsampling phase (encoding)
•
Increases field of view
•
Lose spatial information
Upsampling phase (decoding)
•
Create high resolution mapping
Combine high-level context with
low-level detailed features

## 第 26 页

【文本层】

Medical Image Segmentation
Source: https://arxiv.org/pdf/2310.07781
Ground
truth
Prediction

【OCR 图内文字】

78.43%
73.17%
66.15%
53.79%
87.38%
72.79%
92.13%
89.26%
91.60%
70.05%

## 第 27 页

【文本层】

Object Detection
Source: https://arxiv.org/pdf/1504.08083.pdf
• Input: Single color image
• Output: A set of detected objects
• Challenges:
• Need to output variable numbers of
objects per image;
• Need to predict ”what” (category label)
as well as “where” (bounding box)

## 第 28 页

【文本层】

Object Detection: A Multitask Problem
(Classification + Localization)
x, y
h
w
Defined in terms of
4 numbers
Fully connected:
Output unit: 1000
Fully connected:
Output unit: 4
Class scores:
Cat: 0.9,
Dog: 0.05,
Car: 0.01, …
Box coordinates
(x, y, h, w)
Cross-entropy
Loss
L2 loss
+  =  loss
Treat localization as a regression problem!
”what”
”where”
A weighted sum

## 第 29 页

【文本层】

You Look Only Once (YOLO)
• Data: Images annotated with bounding boxes
, each
indicating one object to detect and its class.
• Divide each image into an S × S grid (e.g., 7 × 7),
with each grid cell responsible for detecting the
object assigned to it
• Every object is assigned to the grid cell that
contains the center of its bounding box
.
Dog
Car
Bike

## 第 30 页

【文本层】

Encoding Labels
=
1
bx
by
bh
bw
1
0
0
• For each grid cell, we want to predict the probability that
the cell is associated with an object (actually a bounding
box)
• For each grid cell with an associated object, further
predict (bx, by, bh, bw) of the bounding box, and the
probability of the object belonging to each of the classes.
y(5, 2)
Dog
Bike
Car
=
1
bx
by
bh
bw
0
1
0
y(4, 3)
=
0
?
?
?
?
?
?
?
y(1, 1)
7 × 7 × 8
…
…
…

## 第 31 页

【文本层】

Model Architecture & Loss Function
• Use a CNN architecture to generate the output
volume
• Use sum of squared errors for bounding box
predictions, and binary cross-entropy for both
objectness and class probabilities.
• But why binary cross-entropy ?
• Classes are often not mutually exclusive.
• When computing the loss, ignore the entries marked
with question mark placeholders.
…
A CNN architecture that maps each input
image to a 7 × 7 × 8 output volume
Output
volume

## 第 32 页

【文本层】

Prediction
Question: How can we remove superfluous and unnecessary bounding boxes?
=
ොpobj
෠bx
෠by
෠bh
෠bw
ොpdog
ොpbike
ොpcar
ොy(i, j)
The trained model will output
one bounding box per grid cell,
so we end up with an excess of bounding boxes.
Objectness
score
Class
confidence

【OCR 图内文字】

6x
by
bw

## 第 33 页

【文本层】

Non-max Suppression
• Assign the class and score to a box based on which class
has the highest score
• E.g., if the dog class score is maximal, assign both
scoredog
and “dog” to the box
(5, 2), i.e., score(5, 2)= score(5, 2), dog
• Next, discard boxes with low class scores(based on some
pre-defined cutoff, e.g., 0.5)
Dog: 0.92
Dog: 0.58
Dog: 0.75
=
ොpobj
෠bx
෠by
෠bh
෠bw
ොpdog
ොpbike
ොpcar
ොy(5, 2)
• For each box, compute a final score for
each class: multiply the probability that
there is an object ොpobj by the probability
that the object belongs to a certain class.
E.g.,
• score(5, 2), dog = ොpobj × ොpdog
• score(5, 2), bike = ොpobj × ොpbike
• score(5, 2), car = ොpobj × ොpcar
Class
confidence
Objectness
score

## 第 34 页

【文本层】

Non-max Suppression
• Select only one box when several boxes overlap and
detect the same object.
• Repeat:
• Select the box that has the highest score
• Compute the overlap of this box with all other boxes, and
remove boxes that overlap significantly (iou
≥iou_threshold)
• Intersection over union (IoU):
Dog: 0.92
Dog: 0.58
Dog: 0.75
IoU = Area of overlap
Area of union

## 第 35 页

【文本层】

Moving Object Detection

【OCR 图内文字】

ntre1ght (79)

【图示】

“Moving Object Detection”：行车记录仪视角的多车道道路照片，画面中多辆汽车被青色矩形框标出，框上标注 “vehicle 1.0” 等置信度标签；左上方交通灯方向另有蓝色 “traffic signal” 检测框，示意目标检测在视频帧上的应用。

## 第 36 页

【文本层】

Problem Solving:  How to tackle this problem?
Face / Hand / Pose Landmarking

【图示】

“Problem Solving: How to tackle this problem?” 下方副标题 “Face / Hand / Pose Landmarking”：5 张示例照片——三张人脸（上方叠加青蓝色网格状面部关键点），一张手握树枝（手部关键点骨架，带 FIST 字样），一张俯卧撑姿势的人体（骨架关键点），示意基于 CNN 的关键点检测。

## 第 37 页

【文本层】

Training
Annotate each face image with a fixed
number of facial landmarks, e.g. 68,
Use a CNN architecture to predict the x, y
coordinates of all landmarks
Trained with the L2 loss function
A vector of the
coordinates of all
landmarks

## 第 38 页

【文本层】

Inference

【OCR 图内文字】

3:21
google.com/search?q=t
Try on models
Everlane Women's Super-Soft Short
Sleeve Polo Shirt
★★★★★11reviews
WTypically $28
Everlane4.4/5★
$28.00
Userreviews

## 第 39 页

【文本层】

Image Captioning
Image Captioning: CNN + RNN
CNNpretrained
onImageNet
Source: https://cs.stanford.edu/people/karpathy/cvpr2015.pdf
a cat riding on
a skateboard
…
<START>
a
cat
cat
a
riding
skateboard
<End>
…
…


---

# Topic 10 - RNNs & LM.pdf

共 38 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for
Business Applications
Topic 10     Language Modeling  &
Recurrent Neural Networks

【OCR 图内文字】

IS0M4030

## 第 2 页

【文本层】

Sequences in the Wild
Audio

【图示】

“Sequences in the Wild”：一条蓝色音频波形曲线（横轴为时间、纵轴为振幅，波形疏密变化对应语音片段），下方标注 “Audio”，用来说明序列数据（时间序列/语音）的形式。

## 第 3 页

【文本层】

Sequences in the Wild
ISOM 4030
Deep Learning for Business Applications
Characters:     I     S     O     M           4     0     3     0
Words:       deep             learning           for            business          applications

【OCR 图内文字】

IS0M 4030

## 第 4 页

【文本层】

Applications
• Time series forecasting
• Video analytics
• Language modeling
• Machine translation
• Speech recognition
“Today, let’s start learning about RNN…”
“What a beautiful day today!”
今天多么美好的一天

【OCR 图内文字】

15%
23%
45%
31%
4%
24%
31,246.04
24.,413.84
26275.30
30.463.58
8.427.14
01412
(+270.78)
(21187)
(+7.62)
1am
4am
7am
10am
(+15.0)
1pm
13704
333.20
34271
60.44
60.30
Sun
Mon
Tue
Wed
Thu
(-6001)
(-55.90)
(+2.85)
(+20.20)
-0.2)
59871
511.22
351:38
685.65
(+45.49)
29° 26°
32° 23°
30°23°
29° 23°
154.12
142.09
1672
393
93799
23388
(-7.84)
(-57.22)
长15.07)
33.13
102
17152
(+18.08)
23.57)
(-76.72)
（#5.03）
75.41
132.89
93.52
83
(-19.36)
(+76.22)
(-57.53)
156.015.25
22
143.653.64
150.028.94
684.54
(+4.44)
(+3.99
（0.68)
726.98
74127
50.44
To whom it may concern
Ta0

## 第 5 页

【文本层】

We use Language Models every day!

【OCR 图内文字】

Google
what is thel
what is the weather
I'll meet you at the
what is the meaning of life
what is the dark web
office
cafe
airport
what is the xfl
whatis thedoomsdayclock
what is the weather today
what is the keto diet
whatistheamericandream
what is the speed of light
what is the bill of rights
OpenAI
I'm Feeling Lucky
GoogleSearch
GPT-5
123
,w eoua rncy

## 第 6 页

【文本层】

Motivation from Language Modeling
• Language Modeling is the task of predicting what word comes next.
… the students opened their ____
books
minds
laptops
exams
opened
their
students
the
?
...

## 第 7 页

【文本层】

Computing A Probability Distribution of
the Next Word
… the students opened their ____
...
books
minds
laptops
exams
...
The most likely
next word
We want to compute
a probability distribution of the next word
, i.e., P(xt+1 | xt, …, x1)
over a vocabulary (|𝒱| represents the vocabulary size).

## 第 8 页

【文本层】

Modeling Long-Term Dependencies
… the students opened their ____
...
books
minds
laptops
exams
...
We need information from the
distant past to accurately predict the correct word.
As the proctor started the clock,

## 第 9 页

【文本层】

Capturing Differences in Sequence Order
A man eats a small dinosaur
vs.
A small dinosaur eats a man
We needs to take into account
temporal relations among the context words.

【OCR 图内文字】

vS.

## 第 10 页

【文本层】

Neurons with Recurrence
ht  captures and retains the sequence’s historical information up to the current time step.
ŷt
xt
Input layer
Hidden layer
Output layer
ŷ1
x1
ŷ2
x2
unroll the network through time
ŷ3
x3
h1
h3
…
h2
ŷT
xT
hT-1
h0
ŷt    =   f ( xt  ,   ht-1 )
Output
Input Past memory
Recurrent Neural Network

## 第 11 页

【文本层】

ŷt+1
tanh
xt+1
ht+1
ŷt
tanh
xt
ht
ŷt-1
tanh
xt-1
ht−1
“Vanilla” RNN Cell
• The hidden state ht is updated at each time step as a sequence is
processed:
ht = tanh(Whh ht-1 + Whx xt + bh )
• Whh , Whx , and bh are parameters shared across time steps.
ht-1
ht
Whx
…
xt
Whh
tf.keras.layers.SimpleRNN

## 第 12 页

【文本层】

• The hidden state ht  is passed to the output layer to compute
ŷt as:
ŷt = softmax(Wyh ht + by )
• Wyh and by are also shared across time steps.
Making a Prediction at Each Time Step
ht
ht+1
Wyh
ŷt
…
…
xt+1
ŷt+1
tanh
xt+1
ht+1
ŷt
tanh
xt
ht
ŷt-1
tanh
xt-1
ht−1

【OCR 图内文字】

QQ：
y(t)
y(t) = softmax(Wyn h(t) + by )
h(+1)

## 第 13 页

【文本层】

Concept Check
ht
ht+1
ŷt
…
…
xt+1
• What’s the total number of parameters (including bias
terms) if the input dimension is 16, the hidden layer has
3 units, and the output layer has
10 units?

【OCR 图内文字】

0：00
y(t)
h(+1)

## 第 14 页

【文本层】

Concept Check
• What’s the total number of parameters (including bias
terms) if the input dimension is 16, the hidden layer has
3 units, and the output layer has
10 units?
ht-1
ht
Whx
…
xt
Whh
16 + 3 × 3 + 3 = 60

【OCR 图内文字】

Wnh
Wnx
x(t)

## 第 15 页

【文本层】

Concept Check
• What’s the total number of parameters (including bias
terms) if the input dimension is 16, the hidden layer has
3 units, and the output layer has
10 units?
3 × 10 + 10 = 40
ht
ht+1
Wyh
ŷt
…
…
xt+1

【OCR 图内文字】

QQ：
y(t)
3 X 10 + 10 = 40

## 第 16 页

【文本层】

Implementation in Keras
Sequential([...,
SimpleRNN( units ),
m,  T,  size of each input vector
m,  T,  size of each output vector
ŷt+1
tanh
xt+1
ht+1
ŷt
tanh
xt
ht
ŷt
tanh
xt-1
ht−1
SimpleRNN
Dense
dimension of the hidden state
dimension of the output vector
The number of time steps is not
part of model specification.
Instead, it is inferred from the
dimensionality of the input data
Dense( units , activation='softmax' )])
, return_sequences=True ),

## 第 17 页

【文本层】

Turning Raw Text to Numerical Inputs
deep
learning
Neural networks cannot
interpret words
Neural networks require
numerical inputs
0
0
1
0
0
.2
.15
.05
.1
.5
the
the
cat
sat
on
mat
cat
sat
on
mat
1. Vocabulary of size |𝒱|:
Corpus of |𝒱| words
2. Indexing: Word to index
⟶
⟶
⟶
⟶
⟶
1
2
3
4
5
“The cat sat on the mat.”
3. One-hot encoding:
Index to fixed-sized vector (size |𝒱|)
the = [1, 0, 0, 0, 0]
cat = [0, 1, 0, 0, 0]
sat = [0, 0, 1, 0, 0]
on = [0, 0, 0, 1, 0]
mat = [0, 0, 0, 0, 1]
Not quite!

## 第 18 页

【文本层】

Geometric Meanings of One
-hot Vectors
computer
internet
student
fox
ﬁre
exam
x
y
z
0
x
y
z
0
[1, 0, 0]
[0, 1, 0]
[0, 0, 1]
Dense vectors:
•
The more similar two words, the closer
they are in the vector space
One-hot vectors:
•
Perpendicular to and thereby
independent of each other

【OCR 图内文字】

fire

## 第 19 页

【文本层】

Cosine Similarity
computer
internet
student
fox
ﬁre
exam
x
y
z
0
•
𝜃 is the angle between u and v.
•
Its cosine measures similarity of u and v.
cosine_similarity u, v =
u ∙v
u
v = cos 𝜃
u
v
𝜃

【OCR 图内文字】

fire
: cosO
Ilull Ilvll

## 第 20 页

【文本层】

Word Embeddings
• All words and their meanings live in a high-
dimensional continuous semantic space.
• Each dimension in this space represents some
aspect of word meanings.
• Concepts and words that mean similar things should
live close to each other in this space.
• Word embeddings is just dense vectors for
representing words.
0.6
-0.1
0.8
1
-0.1 -0.9 -0.7
0.7
0.1
0.9
-1
0.1
-0.5 -0.4
0.5
0.7
0.7
0.9
0.9
-0.7 -0.6
0.8
0.6
0.8
-0.9
0.8
-0.5 -0.9
man
woman
king
queen

## 第 21 页

【文本层】

Encoding Language for a Neural Network
Neural networks require
numerical inputs
0.1
0.8
0.6
.2
.15
.05
.1
.5
the
the
cat
sat
on
mat
cat
sat
on
mat
1. Vocabulary: Corpus of words
2. Indexing: Word to index
⟶
⟶
⟶
⟶
⟶
1
2
3
4
5
“The cat sat on the mat.”
3. Embedding:
Index to fixed-sized dense vector
sat
the
cat
on
mat

## 第 22 页

【文本层】

Word Embeddings in Action
• Turns positive integers (indices) into lower-dimensional
dense vectors, which can be learned directly fromdata.
• Can be thought of as a “lookup table”, whose value can be
learned as part of model training.
ŷ1
1.0
0.5
0.0
ŷ2
h0
ŷ3
0.2
1.0
0.0
ŷ4
ŷ5
1.0
0.5
0.0
ŷ6
0.0
0.5
1.0
1           2            5           4            1           3
the        cat         sat         on         the       mat
1.0
0.2
0.0
1.0
0.5
0.4
Index
Input
Embedding
Vector lookup
Word-index mapping
1.0
0.5
0.0
0.2
1.0
0.0
0.0
0.5
1.0
1.0
0.2
0.0
1.0
0.5
0.4
1
2
3
4
5
lookup table
the
cat
mat
on
sat
tf.keras.layers.Embedding

## 第 23 页

【文本层】

Implementation in Keras: Embedding
Sequential([Embedding( 10000 , 100 ),
SimpleRNN( units
m,  T
m,  T,  size of each output vector
ŷt+1
tanh
et+1
ht+1
ŷt
tanh
et
ht
ŷt-1
tanh
et-1
ht−1
SimpleRNN
Dense
Dense( units , activation='softmax' )])
, return_sequences=True ),
Embedding
m,  T,  100
Vocabulary size
size of each word vector
xt-1
xt
xt+1
Each x is a word index

## 第 24 页

【文本层】

Using Pretrained Word Vectors
• In addition to learning word vectors from scratch,
we
can also use pretrained word vectors (e.g., GloVe,
Word2Vec, ect.)
• An instance of transfer learning in action
tf.keras.layers.Embedding
Embedding(input_dim, output_dim,
embeddings_initializer='uniform',
mask_zero=False, ...)
pretrained_lookup_table = ... # load pretrained vectors as a matrix
Sequential([Embedding(10000, 100,
initializers.Constant(pretrained_lookup_table),
trainable=False   ),
SimpleRNN(64, return_sequences=True),
... ])
freeze pretrained vectors
• Reduce substantially the number
of parameters to be estimated
• Caution: Ensure the prior
knowledge is indeed applicable in
the new context.

## 第 25 页

【文本层】

GloVe Visualizations
Source: https://nlp.stanford.edu/projects/glove/

【OCR 图内文字】

0.5
heiress
0.4
·niece
·countess
0.3
·aunt
duchess-
I sister
0.2
empress
0.1
madam
I heir
nepHew
i woman
I uncle
queery
ear
I brother
/ I duke
lemperor
Isir
Iman
I king

## 第 26 页

【文本层】

GloVe Visualizations
Semantic analogies
Syntactic analogies
Embedding Projector:
https://projector.tensorflow.org/

【OCR 图内文字】

0.8
0.5
slowest
0.6
0.4
slower
shortest
Caterpillar.
Chrysler.
0.3
shorter
United-
slow
Oberhelman
-Marchionne
short-
0.2
Exxon
Smisek
·McMilion
jlerson
Wal-Mart -
Citigroup.
0.1
IBM
Corbat
Rometty
strongel
strongest
Viacom
.Dauman
McAdam
Touder
Colao
loudest
strong
pno
clearer
Verizon.
• clearest
Vodafone
soffer
softest
clear
darker
soft
· darkest
dark-

## 第 27 页

【文本层】

Implementation in Keras:
Tokenization & Word
-index Mapping
TextVectorization(
max_tokens=None,
standardize='lower_and_strip_punctuation',
split='whitespace', output_mode='int',
output_sequence_length=None,
vocabulary=None, ragged=False, ...)
tf.keras.layers.TextVectorization
corpus = ['The cat sat on the mat.',
'A cat is riding on a skateboard.',
'My cat is fat.']
layer = layers.TextVectorization()
# build a vocabulary before training using .adapt()
layer.adapt(corpus)
layer.get_vocabulary()
['', '[UNK]', 'cat', 'the', 'on', 'is', 'a',
'skateboard', 'sat', 'riding', 'my', 'mat', 'fat']
# convert words to indices
layer(corpus)
<tf.Tensor: shape=(3, 7), dtype=int64, numpy=
array([[ 3, 2, 8, 4, 3, 11, 0],
[ 6, 2, 5, 9, 4, 6, 7],
[10, 2, 5, 12, 0, 0, 0]])>
By default, pad any short sentences to the
length of the maximum example in a batch

## 第 28 页

【文本层】

'[UNK]' — Out-of-vocabulary Token
• Make sure the word-to-index step does not fail due to presence of non-existent
tokens at prediction time.
• Some of these may be caused by typos or misspelled words.
new_corpus = ['The cat sits on the mat.',
'A cat is gliding on a skateboard.',
'My act is fat.']
# convert words to indices
layer(new_corpus)
<tf.Tensor: shape=(3, 7), dtype=int64, numpy=
array([[ 3, 2, 1, 4, 3, 11, 0],
[ 6, 2, 5, 1, 4, 6, 7],
[10, 1, 5, 12, 0, 0, 0]])>

## 第 29 页

【文本层】

How to Train an RNN Language Model?
• Get a big corpus of text, divide it into sentences (or documents), and further tokenize each sentence
• Truncate or pad all sequences in a batch to have the same length (e.g., all have T steps).
• This is to facilitate GPU operations on a batch.
• Suffix an <end> token to each training sequence to help the model learn when to stop .
• Feed into RNN-LM; Compute output distribution for every time step t.
• I.e., predict probability distribution of every word, given words so far
• Calculate the cross-entropy loss at each time step t: JtW = σk=1
|𝒱| −yktlog ŷkt

## 第 30 页

【文本层】

What does a one-step loss calculate?
ŷt
…
…
…
…
…
laptops
books
…
…
…
exams
…
…
minds
0
1
0
0
0
…
…
…
…
…
0
yt
ytis the one-hot vector of the true label,
e.g., exams, at time step t.
The index of its 1 entry is determined by
exams ’s position in the vocabulary 𝒱.
෍
k=1
|𝒱|
−yktlog ŷkt
ŷtis the softmax activated output,
representing the model’s predicted
distribution over |𝒱| possible outcomes
at time step t.
𝒱 also includes all special tokens.
ŷt
et
ht
ht-1

## 第 31 页

【文本层】

Training an RNN Language Model
ŷ1
e1
ŷ2
e2
ŷ3
e3
ŷ4
e4
h2
h3
h4
the
students
opened
their
students
opened
their
True next word
exams
Multi-step loss for one example
…
h1
h0
“Teacher forcing”:
use ground truth as input
ŷ4
e4
exams
<end>
= 1
5 ෍
t=1
5
Jt
J1
J2
J3
J4
J5
+
+
+                       +

## 第 32 页

【文本层】

Training an RNN Language Model
ŷ1
e1
ŷ2
e2
ŷ3
e3
ŷ4
e4
h2
h3
h4
deep
learning
is
fun
learning
is
fun
<end>
…
h1
h0
ŷ4
e4
<pad>
<pad>
= 1
4 ෍
t=1
4
Jt
The number of loss terms
can vary across examples
+
+
+
J1
J3
J4
J2
True next word
Multi-step loss for one example

## 第 33 页

【文本层】

Training an RNN Language Model
• The cross-entropy loss for a sequences of length T is:
J W = 1
T ෍
t=1
T
෍
k=1
|𝒱|
−yktlog ŷkt
• Computing loss and gradients across entire corpus is too expensive!
• Minibatch gradient descent: Compute gradients and update weights based on a batch of
sequences of length T

## 第 34 页

【文本层】

Prediction: Generating Text
ŷ1
e1
the
h0
Recall:
ŷt is a predicted probability
distribution over all words in
vocabulary
students
sample
Sample from the output distribution
instead of deterministically picking
the most likely next word
This way, we can have some variations
across different rounds of prediction.
students
instructor
…
…

## 第 35 页

【文本层】

Prediction: Generating Text
ŷ1
e1
ŷ2
ŷ3
ŷ4
h2
h3
h4
the
…
h0
Recall:
ŷt is a predicted probability
distribution over all words in
vocabulary
students
opened
their
exams
Model output becomes next step’s input
e2
students
e3
opened
e4
their
Repeat until <end> gets sampled
h1

## 第 36 页

【文本层】

Prediction: Generating Text
ŷ1
e1
ŷ2
ŷ3
ŷ4
h2
h3
h4
the
…
h1
h0
Instructor
explained
the
concepts
e2
instructor
e3
explained
e4
the
If “instructor” had been sampled at the
1st time step, we could have ended up
with a completely different sentence.
Language Modeling is one of the earliest and most fundamental forms of
GenAI!
students
instructor
…
…

## 第 37 页

【文本层】

Temperature: Scaling Randomness (Optional)
• We can apply a temperature hyperparameter
τ to the softmax function to rebalance p
• Lower the temperature τ < 1:
• Less diverse output (probability is concentrated on top words)
• Raise the temperature τ > 1:
• More diverse output (probability is spread around vocabulary)
softmax
p1
p2
⋮
pC
z1
z2
⋮
zC
Original:
softmax
p1
p2
⋮
pC
z1
z2
⋮
zC
divide by τ
With temperature:

## 第 38 页

【文本层】

Generating Text with an RNN Language Model
• We can train an RNN-LM on any kind of text, then generate text in that style.
• RNN-LM trained on Harry Potter:
Source: https://medium.com/deep
-writing/harry-potter-written-by-artificial-intelligence-8a9431803da6

【OCR 图内文字】

“Sorry," Harry shouted, panicking - “I'll leave those brooms in London, are
they?"
"No idea" said Nearly Headless Nick, casting low close by Cedric, carrying the
last bit of treacle Charms, from Harry's shoulder, and to answer him the
common room perched upon it, four arms held a shining knob from when the
spider hadn't felt it seemed. He reached the teams too.


---

# Topic 11 Gated RNNs & Bidirectional Multi-layer Sequence Models.pdf

共 21 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for
Business Applications
Topic 11    Gated RNNs &
Bidirectional/Multi - layer Sequence Models

【OCR 图内文字】

IS0M4030

## 第 2 页

【文本层】

Limitations of Vanilla RNNs
• Recall: The goal of using an RNN is to enable propagating context information through far away
time steps.
• Sadly, in practice, vanilla RNNs don’t seem to be able to learn
long-term effects.
• E.g., “I grew up in France but now live in Hong Kong. I speak fluent French”
• The effective memory is about 7 time steps.
• Solution: Engineer the network architecture to
add direct connections

## 第 3 页

【文本层】

A “Vanilla” RNN Cell vs.
A Long Short-Term Memory Cell
• Idea: Add a shortcut connection (by including a cell state vector c), and use several conceptual gatesto
control what information is passed through it.
• The LSTM architecture makes it easier to preserve information over many time steps and provides a
direct way for gradient signals to flow uninterruptedly.
ht-1
ht
σ
σ
tanh
tanh
σ
ct
Гi t
Гf t
Гot
xt
ht
tanh
xt
ht
ht
ct
ct-1

## 第 4 页

【文本层】

ct
Forget Part (Optional)
• Forget gate Гf t : controls what is
kept vs. forgotten from previous
cell state
Гf t =  σ( Wf ht−1
xt + bf)
σ
tanh
ht
tanh
σ
ct-1
ht-1
σ
et
forget irrelevant parts of previous state

【OCR 图内文字】

• Forget gate If<t) : controls what is

## 第 5 页

【文本层】

Update Part (Optional)
• Input gateГi t : controls what parts of the
new cell content are written to cell
Гi t =  σ( Wi ht−1
xt + bi)
• New cell content  ct : this is the new
content to be written to the cell
ct =  tanh( Wc ht−1
xt + bc)
• Cell state: erase (“forget”) some content
from last cell state, and write (“input”)
some new cell content
ct = Гf t ∘ ct-1 + Гi t ∘   ct
ht
tanh
σ
ct
σ
ht-1
ct-1
σ
tanh
et
selectively update cell state values

## 第 6 页

【文本层】

Output Part (Optional)
• Output gateГo t : controls what
parts of cell are output to hidden
state
Гo t =  σ( Wo ht−1
xt + bo)
• Hidden state: read (“output”)
some content from the cell
ht =  Гo t ∘  tanh(ct)
σ
tanh
σ
ht-1
et
output certain parts of cell state
ct-1
ht
σ
ct
tanh

## 第 7 页

【文本层】

Implementation in Keras
tf.keras.layers.LSTM
ct+1
Sequential([Embedding( 10000 , 100 ),
LSTM( units , return_sequences=True ),
Dense( units , activation='softmax' )])
LSTM
Dense
Embedding
ht-1
ht
σ
σ
tanh
tanh
σ
et
ct-1
ht+1
σ
σ
tanh
tanh
σ
et+1
ct
σ
σ
tanh
tanh
σ
et-1
xt-1
xt
xt+1
ŷt+1
ŷt
ŷt-1

## 第 8 页

【文本层】

LSTMs: Real-World Success
• LSTM provides an easier way for the model to learn long-distance dependencies.
• In practice, we get about 100 time steps rather than about 7.
• In 2013–2015, LSTMs started achieving state-of-the-art results
• Successful tasks: handwriting recognition, speech recognition, machine translation,
parsing, image captioning, language models, etc.
• E.g., Apple’s QuickType (see Apple WWDC Keynote 2016
)
• Now, transformers have become dominant for many tasks.

## 第 9 页

【文本层】

Gated Recurrent Units (GRUs)
• A simplified version of the LSTM cell that
performs just as well.
• At each time step t, we have the input and
hidden state but no cell state.
ht
σ
ht
Гr t
Гut
et
ht
tanh
σ
1−Гut
Гut
ht-1
concat
concat
concat
tf.keras.layers.GRU

## 第 10 页

【文本层】

GRUs in Equations (Optional)
• Reset gateГr t : controls what parts of previous hidden state are used to compute new content
Гr t =  σ(Wr ht−1
xt + br)
• New hidden state content: Гr t selects useful parts of previous hidden state. Use this and current input to
compute new hidden content.
ht =  tanh(Wh Гr
t ∘ ht−1
xt
+ bh)
• Update gate Гu t : controls what parts of hidden state are updated vs. preserved
Гu t =  σ(Wu ht−1
xt + bu)
• Hidden state: Гu t simultaneously controls what is kept from previous hidden state, and what is updated to new
hidden state content
ht = 1 −Гu
t ∘ ht-1  + Гu t ∘  ht

## 第 11 页

【文本层】

LSTM vs. GRU
• Researchers have proposed many gated RNN variants, but LSTM and
GRU are the most widely used.
• Rule of thumb
• LSTM is a good default choice, specially if your data has particularly long
dependencies, or you have lots of training data.
• Switch to GRU for speed and fewer parameters.

## 第 12 页

【文本层】

An Entity Recognition Problem
He said, “Teddy bears are on sale!”
He said, “Teddy Roosevelt was a great president!”
Goal:  Find if an input word is part of a person’s name
ŷ1
e1
ŷ2
e2
ŷT
eT
h0
…
ŷ3
e3
y’s for 1st example:      0   0   0   0   0   0   0
y’s for 2nd example:     0   0   1    1   0   0   0   0
We have a binary classification objective
at each time step.

## 第 13 页

【文本层】

Bidirectional RNNs
ŷ1
e1
ŷ2
e2
ŷT
eT
h0
…
This hidden state can be perceived as a
representation of the word “Teddy” in the
context of this sentence (called a contextual
representation)
ŷ3
e3
He said, “Teddy bears are on sale!”
He said, “Teddy Roosevelt was a great president!”
But these contextual representations
only contain information about the
leftward context.
leftward context

## 第 14 页

【文本层】

Bidirectional RNNs
Backward
RNN
Forward
RNN
ŷ1
e1
ŷ2
e2
ŷT
eT
h0
…
…
h0
…
Concatenated
hidden states
Generally,
these two RNNs have separate weights.
ŷ3
e3
He said, “Teddy bears are on sale!”
He said, “Teddy Roosevelt was a great president!”

【OCR 图内文字】

(2)
h(0)
000
e(2)
e(1)
e(3)

## 第 15 页

【文本层】

Bidirectional RNNs
• Bidirectional RNNs are only applicable if you have access to the entire input
sequence.
• They are not applicable to language modeling, because in LM we only have leftward
context available.
• If we do have entire input sequence, bidirectionality is powerful.
• A bidirectional RNN with LSTM cells would be a reasonable first thing to try.

## 第 16 页

【文本层】

Bidirectional(layer, merge_mode='concat', ...)
Sequential([...,
Bidirectional(LSTM(units), merge_mode='concat')
Dense(units, activation='softmax')
])
Implementing Bidirectional RNNs in Keras
tf.keras.layers.Bidirectional(layer)

## 第 17 页

【文本层】

Problem Solving: Named Entity Recognition
• Possible named entities in text:
• Company names,
• People
• Monetary amounts
• Key financial stats
• times and dates
• More ...
• Two questions to ask:
• Is this word part of a named
entity?
• If so, what type is it?

【OCR 图内文字】

In fact, the
Chinese (
three
NORP
market has the
most influential names of the retail and tech space -
Alibaba
CARDINAL
GPE
(collectively touted as
Baidu
Tencent
), and is betting big in the global
BAT
ORG
PERSON
in retail
giants which are claimed to have a cut-throat competition with the
industry space.The
U.S. GPE
Cin terms of
resources and capital) are positioning themselves to become the ‘future
platforms'. The trio is also expanding in other
Asian NORP
based
startups to leverage the power of
countries and investing heavily in the
AI GPE
Backed by such powerful initiatives and presence of these conglomerates, the market in APAc Al is forecast to be the fastest-
CAGR
45% PERCENT
One CARDINAL
, with an anticipated
2018 - 2024
growing
over
To further elaborate on the geographical trends,
North America [
has procured
of the global share
2017 DATE
and has been leading the regional landscape of
in the retail market. The
has a significant
credit intheregional trends with
OVer 65% PERCENT
of investments (including M&As, private equity, and venture capital) in
artificial intelligence technology. Additionally, the region is a huge hub for startups in tandem with the presence of tech titans,
such as
IBM ORG
Google (
Microsoft oRg

## 第 18 页

【文本层】

Encoding Labels for Named Entity Recognition
• One class label for each type of
entity of interest
• E.g., PER, ORG, LOC, MISC, etc.
• To further handle entities
represented by a span of text:
• B: token at the beginning
• I: tokens inside a span
• O: tokens that don’t belong to any span
of interest
...
The European Commission disagreed with German advice
O
B-ORG
I-ORG
O
O
B-MISC
O
...
A token classification problem with multiple classes

## 第 19 页

【文本层】

Multi-Layer RNNs
• RNNs are already “deep” in one dimension (i.e., unroll
over many time steps)
• We can also make them “deep” in another dimension
by applying multiple RNNs — this is a multi-layer
RNN.
• This allows the network to compute more complex
representations:
• The lower RNNs compute lower-level features, while
the higher RNNs compute higher-level features.
ŷ1
e1
ŷ2
e2
ŷt
et
…
…
…
…
…
…
h[1] 0
h[2] 0
h[L] 0
High-performing RNNs are usually multi-layer (but aren’t as deep
as feed-forward networks)

## 第 20 页

【文本层】

• Option 1: Simply appendRNNlayers in theSequential container and set return_sequences=True
• Option 2: Use the generic RNN layer to wrap a certain number of desired cell classes (e.g., SimpleRNNCell,
LSTMCell, GRUCell, etc. in keras.layers)
Implementing Multi-layer RNNs in Keras
Sequential([...,
LSTM(units, return_sequences=True),
LSTM(units, return_sequences=True),
LSTM(units), ...])
Sequential([...,
RNN([LSTMCell(units) for _ in range(3)]), ...])
tf.keras.layers.RNN(cell)

## 第 21 页

【文本层】

Sequence Modeling Applications
Sentiment
Classification
“Vanilla” neural
network
Image Captioning
Many to One
One to Many
Many to Many
One to One
Many to Many
Machine Translation
a cat riding on a skateboard
Video Classification

【OCR 图内文字】

★6/10Simplynotworthitanymoreafter
Kevin Spacey left...
armastusmaitse 9 July 2020
Simply not worth it anymore afterKevin Spacey
left... the series lost all heart and soul..
tiptoeing
0.70915914


---

# Topic 12 - Machine Translation, Seq2Seq, & Attention.pdf

共 22 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic 12    Machine Translation, Seq2seq Models,
& Attention Mechanism

【OCR 图内文字】

IS0M4030

## 第 2 页

【文本层】

Motivation from Machine Translation
• Machine Translation (MT) is the task of translating a sentence from one language (the
source
language) to a sentence in another language (the
target language).
• The first neural network architecture designed for machine translation is called a
sequence-
to-sequence model (a.k.a. seq2seq).
• It consists of two separate RNNs, each handling a different sequence.
Source sentence x
Target sentence y
Jane        visite     l’Afrique     en     septembre
Jane       is     visiting    Africa     in     September

## 第 3 页

【文本层】

Neural Machine Translation:
Sequence-to-sequence Model
Jane        visite     l’Afrique     en     septembre
<start>
h0
Decoder RNN is a Language Model that generates target
sentence, conditioned on encoding
The model decodes until it produces an
<end> token
Provide initial hidden
state for Decoder
Encoder RNN produces an encoding of the
source sentence.
Jane
is
visiting
Africa
September
in
Jane
is
visiting
Africa
September
in
<end>

## 第 4 页

【文本层】

Training a Neural Machine Translation Model
Jane        visite     l’Afrique     en     septembre
<start>     Jane           is         visiting    Africa          in     September
Jane           is        visiting    Africa          in     September  <end>
h0
J1      +     J2       +     J3      +     J4      +     J5       +     J6       +     J7
ŷ1
ŷ2
ŷ3
ŷ4
ŷ5
ŷ6
ŷ7
“Teacher forcing”
Encoder RNN
Decoder RNN
1
7 ෍
t=1
7
Jt =

## 第 5 页

【文本层】

Tokenization
Is
it
yours
?
He
called
me
a
cab
.
Take
a
book
and
read
it
!
<s>
这
是
你
的
吗
？
<e>
<s>
他
替
我
叫
了
一
部
計
程
車
。
<e>
<s>
拿
本
书
读
！
<e>
Is it yours?
He called me a cab.
Take a book and read it!
这是你的吗？
他替我叫了一部計程車。
拿本书读！
Build a vocabulary for the
source language
Build another vocabulary for
the target language
Tokenizers could be different for
different languages!
Tokenizers used for LLMs could be far more complicated than this!
Demo: https://tiktokenizer.vercel.app/?model=gpt2
Add 2 special tokens to each target sequence

## 第 6 页

【文本层】

Input & Label Sequences
Take
a
book
and
read
it
!
Is
it
yours
?
''
''
''
<s>
这
是
你
的
吗
？
''
''
''
''
''
这
是
你
的
吗
？
<e>
''
''
''
''
''
He
called
me
a
cab
.
''
<s>
他
替
我
叫
了
一
部
計
程
車
。
<s>
拿
本
书
读
！
''
''
''
''
''
''
他
替
我
叫
了
一
部
計
程
車
。
<e>
拿
本
书
读
！
<e>
''
''
''
''
''
''
Encoder RNN
Decoder RNN
Input seq
Label seq
Input seq
Label seq
Input seq
Label seq

## 第 7 页

【文本层】

Sequence-to-sequence is versatile!
• The general notion here is an encoder-decoder model.
• One neural network takes input and produces a neural representation
• Another network produces output based on that neural representation
• If the input and output are sequences, we call it a sequence
-to-sequence model
• Many NLP tasks can be cast into this framework:
• Summarization (long text → short text)
• Dialogue (previous utterances → next utterance)
• Parsing (input text → output parse as sequence)
• Code generation (natural language → Python code)

## 第 8 页

【文本层】

NMT Success
• Neural Machine Translation went from a fringe research attempt in 2014 to the
leading standard method in 2016
• 2014: First seq2seq paper published
• 2016: Google Translate switches from
Statistical Machine Translation to Neural Machine
Translation, and by 2018 everyone has it (Bing, Baidu, Facebook, Tencent, etc.).
• NMT research continues to thrive
• Researchers have found many, many improvements to the vanilla seq2seq NMT system.

## 第 9 页

【文本层】

Encoding Bottleneck
Jane        visite     l’Afrique     en     septembre
h0
Encoding of the
source sentence
s0
c
From final encoder state predict:
•
Initial decoder state s0
•
Context vector c
<start>
Jane

【OCR 图内文字】

Initial decoder state s(o)
h(0)
000
I'Afrique

## 第 10 页

【文本层】

Encoding Bottleneck
Jane        visite     l’Afrique     en     septembre
<start>
Jane
h0
Encoding of the
source sentence
s0
c
September
Jane
is
visiting
Africa
in
September
is
visiting
Africa
in
<end>
From final encoder state predict:
•
Initial decoder state s0
•
Context vector c (often c = hT )
Needs to capture all
information about the source
Information bottleneck!

## 第 11 页

【文本层】

Encoding Bottleneck
Jane        visite     l’Afrique     en     septembre
<start>
Jane
h0
Encoding of the
source sentence
s0
c
Problem:
•
Input sequence bottlenecked through a fixed
-sized vector.
September
Jane
is
visiting
Africa
in
September
is
visiting
Africa
in
<end>

【OCR 图内文字】

h(0)
I'Afrique

## 第 12 页

【文本层】

Attention
• Core idea: At each decoder step, use direct (weighted) connections to the encoder to focus on a
particular part of the source sequence.
Demo: https://google.github.io/seq2seq/

【OCR 图内文字】

<end>
e2
e5
Demo: https:/lgoogle.github.io/seq2seq/

## 第 13 页

【文本层】

h0
1. Calculate attention scores
as e.g., dot product
2. Take softmax to produce
attention distribution
ŷ1
3. Take a weighted sum
of the encoder hidden
states
4. Concatenate attention
output with decoder hidden
state to compute ŷ
Jane        visite      l’Afrique      en      septembre
Jane
=
α1
H⊤
=
s1
c1
α1
+
+
+
+
softmax
Sequence-to-sequence with
RNNs & Attention
<start>

## 第 14 页

【文本层】

h0
ŷ2
Jane        visite      l’Afrique      en      septembre
is
Attention Distribution α
Context Vector c
=
α2
H⊤
s2
softmax
Sequence-to-sequence with
RNNs & Attention
Attention Score
=
c2
α2
+
+
+
+
<start>
Jane

【OCR 图内文字】

ht
Q(2)
(2)
00
h(0)
I'Afrique

## 第 15 页

【文本层】

v
h0
ŷ7
Jane        visite      l’Afrique      en      septembre
<end>
Attention Distribution α
Attention Score
Context Vector c
Sequence-to-sequence with
RNNs & Attention
Apply softmax to each row
=
H⊤
softmax
S
=
H
C
Step 1
Step 2
September
<start>
Jane
is
visiting
Africa
in

【OCR 图内文字】

h(0)
I'Afrique

## 第 16 页

【文本层】

v
h0
September
Jane        visite      l’Afrique      en      septembre
=
H
C
<start>
Jane
is
visiting
Africa
in
An attention layer
Sequence-to-sequence with
RNNs & Attention
September <end>
Jane
is
visiting
Africa
in
H⊤
softmax
S
Note: Decoder states and outputs are
computed step by step in a strictly
sequential fashion.

## 第 17 页

【文本层】

Attention in Equations (Optional)
• We have encoder hidden states
h1, ⋯, hTsource∈ℝd, and a decoder hidden state st′ ∈ℝd at
decoder step t′.
• The attention score for decoder step t′ is calculated as et′= st′∙h1, … , st′∙hTsource ∈ℝ
Tsource.
It is further softmaxed to get the attention distribution αt′∈ℝ
Tsource.
• Take a weighted sum of encoder hidden states to obtain the
context vector ct′= σt=1
Tsource αtt′ ht∈
ℝd.
• Finally concatenate the context vector
ct′ with the decoder hidden state
st′: at′; st′∈ℝ2d.

## 第 18 页

【文本层】

Attention in Action
• Input:  “The agreement on the European
Economic  Area was signed in  August
1992.”
• Output:  “L’accord sur la  zone économique
européenne a été signé  en août 1992.”
Visualize attention
scores at,i
Attention
figures out
different
wordorders
Diagonal attention
means words
correspond inorder
Diagonal attention
means  words
correspond inorder
Source: https://arxiv.org/pdf/1409.0473.pdf

## 第 19 页

【文本层】

Attention as a Search
Problem
Key 1
Key 2
Key 3
Key 4
Step 1. Compute attention scores to identify
what to attend to.
Query
How similar or relevant each key is to the query?
Query vector
Key vectors
Attention
scores
Take dot product
Attention
weights
Apply softmax

【OCR 图内文字】

YouTube
chatgpt
@ Sign in
Filters
Home
95%
OfferExpiresSoon-50%Discount-AlTextToSpeechvoiceswithemotions
Ad - Revoicer
Shors
of people can'ttell this
95% Of People Can't Tell That Our Voiceovers Are Computer Generated
istexttospeech!
Learn more
escriptions
click Play
Ubrary
3:46
ChatGPTTutorial:HowToUseChatGPTForBeginners(StepByStep2023)
History
1.5Kviews·20hours ago
PayPal Balance
SuccessWithSam
USD
95.386
Are you ready to dive into the world of ChatGPT and make money online? If yes, then you're inthe right placel In this
tutorial, I wil..
Available
New4K
11:53
TheInsideStoryofChatGPT'sAstonishingPotentialGregBrockmanITED
wantedtoupgradeit
1.2M views - 2 weeks ago
TEDO
Option2
In a talk from the cutting edge of technology. OpenAl cofounder Greg Brockman explores theunderlying design principle
oto
CC
Why did
10W
Training ChatGPT
"anted
15chapters
30:10
CompleteChatGPTTutorial-[BecomeAPowerUser in30Minutes]
1.8Mviews ·2months ago
Santrel Media
TIMESTAMPS: 0:00 Getting Started 1:40 Understanding The Interface 4:15 Command Type 1 7:30 Command Type 2 9:4.
4K
Getting Started I Understanding The Interface| Command Type 1 ICommand Type 2.. 13 chapters
TUTORIAL

## 第 20 页

【文本层】

Attention as a Search
Problem
Key 1
Key 2
Key 4
Step 2. Extract values based on attention.
Value 3
Query
Key 3
How can we get a selective summary of these values?
In seq2seq with attention,
values and keys happen to be the same.
Value vectors
Attention
weights
+           +          +
=
Value 2
Value 1
Value 4

## 第 21 页

【文本层】

A General Recipe for Attention
• We have some keys k1, ⋯, kT∈ℝdk and some values v1, ⋯, vT∈ℝdv, and a query qt′∈ℝdq.
• Attention always involves:
• Computing the attention scores
• There are multiple ways to do this.
• Taking softmax to turn scores to get an attention distribution
• Using the attention distribution to take a weighted sum of values to obtain the
the context vector
Name
Alignment Score function
Basic dot-product attention
ett′= qt′∙kt
Scaled dot-product attention
ett′=
Τ
qt′⊤ kt
dv
Multiplicative attention
ett′= qt′ ⊤W kt
Additive attention
ett′= u⊤tanh W qt′; kt
Attention is a general DL technique, and can be used in many architectures (not just
seq2seq) and for many tasks (not just MT)

## 第 22 页

【文本层】

x
Google’s RNN-basedNMT Model
Decoder RNN
LSTM 1
LSTM 2
LSTM 3
LSTM 4
LSTM 8
LSTM 1
LSTM 2
LSTM 3
LSTM 4
LSTM 8
Encoder RNN
Attention Layer
score function used:
Additive / Concat
decoder state
encoder state
score
trainable weights
trainable weights
context vector
concatenate
Source: https://arxiv.org/pdf/1609.08144.pdf


---

# Topic 13 - Transformers.pdf

共 41 页

## 第 1 页

【文本层】

Topic 13     Transformers
ISOM 4030
Deep Learning for Business Applications

【图示】

封面页：蓝色笔刷横幅 “ISOM 4030 / Deep Learning for Business Applications”，下方 “Topic 13  Transformers”。

## 第 2 页

【文本层】

Issues with Recurrence
=
• Lack of parallelizability
• RNNs are inherently sequential; Future hidden states can’t be computed in full before
past hidden states have been computed.
<start>
September
Jane
is
visiting
African
in
Encoder states
Decoder states

## 第 3 页

【文本层】

Issues with Recurrence
• Lack of parallelizability
• But modern GPUs can perform many independent (matrix
-based) computations at once!
=
Encoder states
Decoder states
If the decoder hidden states can be accessed all at once,
the attention scores can be computed
in parallel in one go.

## 第 4 页

【文本层】

Issues with Recurrence
• Linear interaction distance
• Hard to learn long-distance dependencies (because gradient problems!)
• Linear order of words is “baked in”; But linear order isn’t the right way to think about
sentences...
“I grew up in France but now live in Hong Kong. I speak fluent French”

## 第 5 页

【文本层】

If not recurrence, then what?
• Attention mechanism gives us access to any state
• Maybe we can just use attention and don’t need recurrence.
• How about self-attention?
• Self-attention is encoder-encoder or decoder-decoder attention, where each word
attends to each other word within the encoder input or decoder input (within
a single
sentence).
• Goal: Identify and attend to most important features within each part

## 第 6 页

【文本层】

Self-attention
the          students          opened          their          exams
Learn the “meaning” of students
• Extract the representation for each word by
attending to all the surrounding words differently

## 第 7 页

【文本层】

Self-attention
the          students          opened          their          exams.
• All representations are computed in parallel rather than in a sequential fashion
Learn the “meaning” of opened

## 第 8 页

【文本层】

•
Attention to input meaning
•
Parallel process
•
Scale efﬁciently
Source: https://arxiv.org/pdf/1706.03762.pdf
The Rise of
Transformers

【OCR 图内文字】

Attention Is All You Need
Ashish Vaswani
Noam Shazeer
Niki Parmar
Jakob Uszkoreit
Google Brain
Google Research
noanogoogle.com
avaswani@google.com
nikipogoogle.com
uszogoogle.com
Llion Jones
Aidan N. Gomez* t
Lukasz Kaiser
University of Toronto
llionogoogle.com
aidanQcs.toronto.edu
lukaszkaiser@google.com
Illia Polosukhin*
illia.polosukhin@gmail.com
Abstract
The dominant sequence transduction models are based on complex recurrent or
convolutional neural networks that include an encoder and a decoder. The best
performing models also connect the encoder and decoder through an attention
mechanism. We propose a new simple network architecture, the Transformer,
based solely on attention mechanisms, dispensing with recurrence and convolutions
entirely. Experiments on two machine translation tasks show these models to
be superior in quality while being more parallelizable and requiring significantly
less time to train. Our model achieves 28.4 BLEU on the WMT 2014 English-
to-German translation task, improving over the existing best results, including
ensembles, by over 2 BLEU. On the WMT 2014 English-to-French translation task,
our model establishes a new single-model state-of-the-art BLEU score of 41.8 after
training for 3.5 days on eight GPUs, a small fraction of the training costs of the
best models from the literature. We show that the Transformer generalizes wellto
other tasks by applying it successfully to English constituency parsing both with
large and limited training data.
Scale efficiently

## 第 9 页

【文本层】

Recall: Attention as a
Search Problem
Key 1
Key 2
Key 4
Step 2. Extract values based on attention.
Value 3
Query
Key 3
Value vectors
Value 2
Value 1
Value 4
Step 1. Compute attention scores to identify
what to attend to.
Query vector
Key vectors

【OCR 图内文字】

YouTube
chatgpt
@ Sign in
Filters
Home
95%
OfferExpires Soon-50%Discount-AlTextToSpeech voiceswithemotions
Ad·Revoicer
Shors
ofpeoplecan'ttell this
95% Of People Can't Tell That Our Voiceovers Are Computer Generated
istexttospeech!
Learn more
escriptions
click Play
Ubary
3:46
ChatGPTTutorial:HowToUseChatGPTForBeginners(StepByStep2023)
1.5Kviews·20 hours ago
PayPal Balance
SuccessWithSam
USD
95,386
AryouraydiveinohwoofChaandmakmoynline?fys,thyuinherghlaceinth
tutorial, I wil..
Avaitable
New4K
11:53
Why
The InsideStoryofChatGPT'sAstonishingPotentialGregBrockmanITED
wantedtoupgradeit
1.2M views - 2 weeks ago
TEO
TED
Option2
In a talk from the cutting edge oftechnology. OpenAl cofounder Greg Brockman explores the underlying design principle
oto
CC
Why did
Training ChatGPT
anted
15chapters
30:10
CompleteChatGPTTutorial-[BecomeAPowerUser in30Minutes]
1.8Mviews -2months ago
SantrelMedia
TIMESTAMPS: 0:00 Getting Started 1:40 Understanding The Interface 4:15 Command Type 1 7:30 Command Type 2 9:4.
4K
Getting Started I Understanding The Interface| Command Type 1 ICommand Type 2.. 13 chapters
TUTORIAL

## 第 10 页

【文本层】

But How?
• Recall: The attention mechanism can be framed as
a search problem.
• But how can we get queries, keys, and values for search, given that we only have a single
set of inputs?
the          students          opened          their          exams

## 第 11 页

【文本层】

Extracting Queries, Keys, & Values for Search
• For each input vector xt, create a query vector
qt, a key vector kt, and a value vector vt by
multiplying by weight matrices WQ , WK,  WV
qt= xt WQ
kt= xt WK
vt= xt WV
e1
e2
k1
q1
v1
k2
q2
v2
⋮
⋮
Q                 K                 V
Number of
inputs
Typically set to the same dimensionality,
e.g., dq = dk = dv = 64 in transformer paper
e5
k5
q5
v5
Learnable model
parameters
Jane        visite      l’Afrique      en      septembre
WQ
WK
WV
e.g., 512 in transformer paper

## 第 12 页

【文本层】

Computing Attention Scores
Jane                  visite                    l’Afrique                      en                 septembre
softmax
k5
q5
v5
k2
q2
v2
k1
q1
v1
k4
q4
v4
k3
q3
v3
x1
x2
∙k1
∙k2
∙k4
∙k5
∙k3
q3
q3
q3
q3
q3
• For an arbitrary input vector
xt, calculate the alignment
score of its query to the key
of each input vector
• Softmax the alignment scores
to get the attention weights
q3
K⊤
=
softmax
α3

## 第 13 页

【文本层】

Extracting
Representations
Jane                  visite                    l’Afrique                      en                 septembre
softmax
a3
k5
q5
v5
k2
q2
v2
k1
q1
v1
k4
q4
v4
k3
q3
v3
x1
x2
∙k1
∙k2
∙k4
∙k5
∙k3
v1
v2
v3
v4
v5
q3
q3
q3
q3
q3
• Compute a weighted sum of the values of all
input vectors, using the attention weights
V
=
α3
+                       +                      +                       +                       =
×
×
×
×
×
a3

## 第 14 页

【文本层】

Parallel Computing
k5
q5
v5
k2
q2
v2
k1
q1
v1
k4
q4
v4
k3
q3
v3
• Extract  queries, keys, and
values for all input vectors in
parallel
• Compute pairwise alignment
scores between all queries and
all keys in parallel
• Self-attend to extract
representations in parallel
Q
K⊤
=
softmax
V
a3
a4
a5
a2
a1
v5
v2
v1
v4
v3
k5
q5
k2
q2
k1
q1
k4
q4
k3
q3
=
A

## 第 15 页

【文本层】

Scaled Self-attention
• So, before applying softmax, we divide each dot product
of a query and a key by d, i.e., q ∙ k
d .
Word
Vectors E
Queries
Keys
Values
Dot Product Attention
d
d
softmax
V
Q
K⊤
WQ , WK,  WV
E
A self-attention head can plug
into a larger network.
Scaled Dot Product
Attention
=
A

## 第 16 页

【文本层】

Multi-head Self-attention
• High-level idea: Each head attends to a different part of the input and combine the results.
Queries
Keys
Values
Scaled Dot-Product
Attention
Word
Vectors
Queries
Keys
Values
Scaled Dot-Product
Attention
Queries
Keys
Values
Scaled Dot-Product
Attention
...
...
Concat
...
...
Head i
Head 1
Head h
Linear
Define multiple attention “heads” through
WiQ, WiK, and WiV   for i = 1, … , h
e.g., h = 8 in
transformer paper

## 第 17 页

【文本层】

The Effect of A Single Self-attention Head
Attention Weighting
Attention Output

## 第 18 页

【文本层】

Applying Multiple Self-attention Heads
Output of head 1
Output of head 2
Output of head 3
Learn to attend to different things in this image

## 第 19 页

【文本层】

Examples of attention distributions
from two self-attention heads
Source: https://jalammar.github.io/illustrated-transformer/

【OCR 图内文字】

The.
animal
didn_
cross_
street
because
was_
too_
tire

## 第 20 页

【文本层】

Transformer: Incomplete
• An encoder-decoder architecture with multi-head self-attention.
• Encoder-decoder attention (a.k.a. cross-attention) works like the
attention mechanism used in a seq2seq model.
Masked Multi-Head
Self-Attention
Output
Embedding
Multi-Head
Cross-Attention
Multi-Head Self-
Attention
Input
Embedding
Keys, Values
Queries
• Missing pieces:
• Position representations
• Nonlinearities
• Masking
Encoder
Decoder

## 第 21 页

【文本层】

Inject Order Information through
Positional Encodings
• Consider: “a man eats a small dinosaur.”
• Problem: How could we inject the positional
information to the input representations?
• Solution:
• Represent each sequence index as a
unique vector pt for t = 1, … , T .
• Use et+ pt instead of et as input
• pt can either be learned from data or
fixed beforehand.
Jane        visite       l’Afrique      en      septembre
Word
embedding et
Positional
encoding pt
tf.keras.layers.Embedding
Word embedding
the
be
to
of
and
a
⋮
Positional encoding
1
2
3
4
5
6
⋮
Number of
positions can be
the length of the
longest possible
sequences
Dimension of a single encoding vector;
The same as word vectors

## 第 22 页

【文本层】

Token Position
Encoding Dimension
An example of fixedpositionalencodings
(Optional)
• Sinusoidal positional
encodings: Use a collection of
sine and cosine functions to
generate
positionalencodings.
• This encoding scheme can
effectively capture both
absolute and relative
positional information.
p80:  encoding for the 80th  position

## 第 23 页

【文本层】

Multi-Head Self-Attention
Add Non-linearities
Multi-Head Self-Attention
• Problem: Since there are no nonlinearities,
self-attention is simply performing a re-
averaging of the value vectors.
• Easy fix: add a feedforward network to
postprocess each output vector, providing
nonlinear activation (and additional
expressive power).
• Some studies suggest transformers
memorize real-world facts with these MLPs.
e1             e2             e3              e4             e5
Jane           visite       l’Afrique          en        septembre
Multi-Head Self-Attention
Multilayer
processing
…
FF
FF
FF
FF
FF
FF
FF
FF
FF
FF
A two-layer network with the
1st layer ReLU activated
…
…
…
…
…
…
typically 4 times the size of dmodel

## 第 24 页

【文本层】

Masking the Future in Decoders
• Problem: How do we keep the decoder
from “cheating”?
• If we have a language modeling
objective, can't the network just
look ahead and "see" the answer?
• Solution: Masked attention (sometimes
also called causal attention).
• Mask the future steps in self-attention
Masked Multi-Head Self-Attention
a1
a3
a4
a2
a5
<start>
Jane
is
visiting African in September
a6
a7
e1
e3
e4
e2
e5
e6
e7
Multi-Head Self-Attention
e1             e2             e3              e4             e5
Jane           visite       l’Afrique          en        septembre
a1
a3
a4
a2
a5
Encoder
Decoder

## 第 25 页

【文本层】

Masked Attention Implementation
(Optional)
0.11
0.28
0.81
0.79
0.23
0.19
0.50
0.30
0.48
0.36
0.65
0.65
0.65
0.14
0.72
0.81
0.86
0.38
0.90
0.53
0.76
0.45
0.87
0.55
0.69
d
softmax
Q
K⊤
=
0.11
−∞
−∞
−∞
−∞
0.19
0.50
−∞
−∞
−∞
0.65
0.65
0.65
−∞
−∞
0.81
0.86
0.38
0.90
−∞
0.76
0.45
0.87
0.55
0.69
Attention Scores
Masked Scores
1
0
0
0
0
0.42
0.58
0
0
0
0.33
0.33
0.33
0
0
0.30
0.33
0.12
0.25
0
0.26
0.14
0.31
0.15
0.14
=
(along rows)
Set future attention scores to −∞;
Recall e−∞ = 0

## 第 26 页

【文本层】

• Problem: Deep networks are surprisingly bad at learning
the identity function, i.e.,
h[l] = h[l−1].
• Solution: Using residual connections.
• Instead of h[l] = layer(h[l−1]), we let h[l] = h[l−1] +
layer(h[l−1]).
Optimization Trick No. 1: Residual Connections
h[l]
h[l−1]
Layer
So, we only have to learn “the residual” from the previous layer.
“the residual”
Multi-Head Self-
Attention
Input
Embedding
Feed Forward
Positional
Encoding
tf.keras.layers.Add

## 第 27 页

【文本层】

Optimization Trick No. 2: Layer Normalization
• Problem: Difficult to train the parameters of a given layer,
because its input from the layer beneath keeps shifting.
• Solution: “layer normalization”
• Like BatchNorm, but not across the batch.
• Avoid dependence on batch size and padded positions in variable
-
length sequences.
tf.keras.layers.LayerNormalization
Without normalization
With
normalization
Multi-Head Self-
Attention
Input
Embedding
Feed Forward
Positional
Encoding
Layer Norm
Layer Norm

## 第 28 页

【文本层】

Architecture Variations:
Pre-vs-post Norm
• Don’t let normalization layers affect the main residual signal
path.
• Almost all modern LMs use pre-norm.
Source: https://arxiv.org/pdf/2002.04745
Validation Loss
BLUE
Post-LN
Multi-Head
Attention
Layer
Norm
x[l]
Layer
Norm
FFN
x[l+1]
Pre-LN
Multi-Head
Attention
x[l]
FFN
x[l+1]
Layer
Norm
Layer
Norm

## 第 29 页

【文本层】

Transformer
• Transformer  =  Encoder + Decoder
• The transformer encoder is a stack of
encoder blocks. (Repeat 6x)
• The transformer decoder is a stack of
decoder blocks. (Repeat 6x)
• Cross attention only attends to the final
layer output of the encoder.
Multi-Head Self-
Attention
Input
Embedding
Feed Forward
Positional
Encoding
Layer Norm
Layer Norm
Masked Multi-Head
Self-Attention
Feed Forward
Layer Norm
Output
Embedding
Positional
Encoding
Multi-Head
Cross-Attention
Layer Norm
Layer Norm
Keys, Values
Queries
Linear Classifier
Repeat N
times
Repeat N
times
TransformerNeural Net 3D visualizer:
https://bbycroft.net/llm

## 第 30 页

【文本层】

Multi-head Attention in Keras
tf.keras.layers.MultiHeadAttention
# num_heads: number of attention heads
# key_dim: the size for both key and query vectors
# value_dim: the size for value vectors; defaults to the same size as key_dim
mha = layers.MultiHeadAttention(num_heads=2, key_dim=16, use_bias=False)
kt
qt
vt
Keys
Values
Scaled Dot-Product
Attention
Word
Vectors
Queries
Keys
Values
Scaled Dot-Product
Attention
Concat
Head 1
Head 2
Linear
Queries
16 elements

## 第 31 页

【文本层】

Multi-head Attention in Keras
# query: inputs used for extracting queries
# value: inputs used for extracting values
# By default, keys and values are generated from the same inputs
# global self-attention
global_attn = mha(query=x, value=x)
# causal self-attention
causal_attn = mha(query=x, value=x, use_causal_mask=True)
# cross attention
cross_attn = mha(query=x, value=context)
Context vectors
to generate keys, values
Input vectors
to generate queries
Global self-attention
Casual self-attention
Cross attention

## 第 32 页

【文本层】

Transformers are now everywhere!
Biological sequences
Computer Vision
Transformer + Multimodality + Diffusion
DALL·E-X  (2021-2024)
AlphaFold 2 (2021)
Vision Transformer (2021)
Prompt:  An astronaut riding a
horse in photorealistic style.
Prompt:  A stylish woman walks down a
Tokyo street filled with warm glowing neon
and animated city signage…
Sora (2024)

## 第 33 页

【文本层】

Speech Recognition — OpenAI Whisper
Source: https://openai.com/research/whisper
Trained on 680,000 hours of
multilingual multitask speech data
Multilingual speech transcription and
to-English translation
Pair each 30-second audio segment
with the transcript that occurs within
that time segment

【OCR 图内文字】

Speech Recognition - OpenAl Whisper
Next-tokenprediction
quick
SCRIBE
brown
Encoder Block
Decoder Block
Cross attention
Sinusoidal
Positional Encoding
2xConv1D+GELU
Learned
SOT
Log-melspectrogram
Tokensinmultitasktrainingformat

## 第 34 页

【文本层】

Audio Input Processing
Input audio
Break audio files into 30-second segments
Convert waveforms to spectrograms
A spectrogram is just
a “snapshot” of an audio wave; We can just treat audio as vision
See how: https://www.tensorflow.org/tutorials/audio/
simple_audio
E.g., 80
frequency
channels

## 第 35 页

【文本层】

• Use convolutional layers to process audio
input
• A convolutional layer consists of a set of
filters.
• Each filter learns a distinct output feature
dimension.
• The number of filters corresponds to the
dimensionality of the embeddings.
Audio Input Processing
⋮
⋯
⋮
⋮
⋯
⋯
The shape of each
filter is 3 × 80
⋯
A convolutional layer
1st filter
2nd filter
Last filter
e1
eT

## 第 36 页

【文本层】

Raw Audio-text Pairs
Transcription only
To-English Speech translation
No speech

【OCR 图内文字】

Englishtranscription
Asknotwhatyourcountrycandofor ...
Elrapidozorro marronsaltasobre ...
(background music playing)
Thequickbrownfox jumps over...
Non-English transcription

## 第 37 页

【文本层】

Text Tokens Intermixed with Special Tokens
• Boundary markers: <|startoftranscript|> and <|endoftext|>
• Task specifiers: <|transcribe|> and <|translate|>
• Language identifiers: <|en|>, <|zh|>, <|ko|>, etc.
• Timestamp tokens formatted as <|hh.mm|>, e.g. <|12.34|> (times are quantized in 20-ms increments; In total, 1500 distinct
timestamp tokens)
• ...
Special tokens are essential building blocks for effective multitask learning.

## 第 38 页

【文本层】

What’s Whisper’s vocabulary?
• Recall:
In a typical Machine Translation setup (e.g., French to English),
we use 2 language-specific vocabularies (e.g., one for French and one for English)
• Here, in Whisper, we use a
single vocabulary that contains text tokens across languages and
all special tokens.
• The encoder operates on speech features rather than text tokens.
• The decoder must do multilingual text prediction, so it uses one shared vocabulary rather than
alternating between different vocabularies.

## 第 39 页

【文本层】

An Example of Audio-word Alignment
Source: https://github.com/linto
-ai/whisper-timestamped
Cross-attention
map
Input
spectrogram

【OCR 图内文字】

[0.00|>
Bonjour!!
Estl-Ice
words
que
allez
bien?
<|4.00|>
Est-ce
quevous allez
MFCC
0.0
2.0
1.0
3.0
4.0

## 第 40 页

【文本层】

Vision Transformers for Image Classification
Linear Projection of Flattened Patches
Multi-Head
Self-Attention
Patch
Feed Forward
Add & Norm
Add & Norm
Positional
Encoding
N ×
Patch +
Positional
Encoding
Transformer Encoder
MLP Head
Class
Extra learnable
class embedding
Source: https://arxiv.org/abs/2010.11929

## 第 41 页

【文本层】

Audio Spectrogram Transformer
Linear Projection of Flattened Patches
Transformer Encoder
MLP Head
Class
Source: https://arxiv.org/pdf/2104.01778
No. of examples
Audio Event Class
Trained on AudioSet:
Over 2M 10-second audio clips drawn from YouTube
videos and labeled with 527 audio event classes


---

# Topic 14 - LLMs I.pdf

共 22 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic  14     Large Language Models I:
Pretraining & Task Adaptation

【OCR 图内文字】

14030

## 第 2 页

【文本层】

Large Language Models

【图示】

章节页：深色背景上无数蓝、粉、青色粒子与光带由左下向右上汇聚成一条发光的带状流（神经网络/数据流意象），右下叠字 “Large Language Models”。

## 第 3 页

【文本层】

The Pretraining/Fine-tuning Paradigm
• Step 1: Pretraining via language modeling
• Train a neural network to perform language modeling on
a large amount of text to learn something general
• Save the network parameters
Pretraining a Model via Language Modeling
a transformer is        a      deep  learning model
transformer  is           a     deep  learning model <END>
• Step 2: Fine-tune (on your task)
• Not many labels; adapt to the task!
• Pretraining can improve NLP applications by serving
as parameter initialization
Transformers’ parallelizability allows for efficient pretraining,
and have made them the de-facto standard.
FF Classifier
… the movie was …
/
Fine-tuning the Pretrained Model

## 第 4 页

【文本层】

OpenAI’s Web UI for Fine
-tuning
UI: https://platform.openai.com/finetune
Guide: https://platform.openai.com/docs/guides/fine
-tuning

【OCR 图内文字】

Base Model
商翠院
Select...
;IN ASIA
gpt-3.5-turbo-0125
gpt-3.5-turbo-1106
Create a fine-tuned model
gpt-40-2024-08-06
Method
Validationdata
gpt-4o-mini-2024-07-18
Add a jsonl file to use for validation metrics.
Supervised
Select existing
OUploadnew
None
Suffix
Pricing
gpt-40-mini-2024-07-18
Add a custom suffix that will be appended to the output model name.
my-experiment
Training data
Add a jsonl file to use for training. By providing the file, you confirm that
Seed
and usage cost:
you have the rights to use the data.
The seed controls the reproducibility of the job. Passing in the same seed
Uploadnew
and job parameters should produce the same results, but may differ in
rare cases. If a seed is not specified, one will be generated for you.
·Training:$0.008/1K Tokens
Random
.Usageinput:$0.012/1KTokens
Upload a file or drag and drop here
Configure hyperparameters
·Usageoutput:$0.016/1KTokens
(jsonl)
Batch size@
32
Learning rate multiplier
1.00
100,o00 tokens that istrained for3 epochs would have an expected cost
of $2.40.
In most cases, range of 0.0001-10 is recommended
Numberofepochs
In most cases, range of 1-10 is recommended
Ul: https://platform.openai.com/finetune
Cancel
Create

## 第 5 页

【文本层】

Three Types of Transformer Architectures
Output
Input
Inputs
Output
Input
Output
• Good use cases:
• Sentiment analysis
• Named entity
recognition
• Token classiﬁcation
• BERT and its many
variants, e.g.,
RoBERTa,
SpanBERT, etc.
• Good use cases:
• Translation
• Text summarization
• Question answering
• T5, BART, etc.
Encoder-only models
Encoder-decoder models
Decoder-only models
• Good use cases:
• Text generation
• Other emergent
behavior
• GPT-X, LaMDA,
PaLM, LLaMA,
BLOOM, OPT, etc.

## 第 6 页

【文本层】

Pretraining Decoders
• Just language models we’ve seen so far
• The target sequence is the input sequence shifted by one token
• Use causal attention: for a given word, the attention layers can
only access the words positioned before it in the sentence.
• No cross-attention component
• Best suited for tasks involving text generation

## 第 7 页

【文本层】

Examples of Pretrained Decoders
• GPT (117M parameters;
Radford et al., 2018)
• Transformer decoder with 12 layers trained on
BooksCorpus: over 7000 unique books (4.6GB
text).
• GPT-2 (1.5B parameters; Radford et al., 2019)
• Same architecture as GPT (just bigger: 117M
→ 1.5B). Trained on much more data: 4GB → 40GB of
Internet text data (WebText)
• GPT-3 (175B parameters; Brown et al., 2020)
• Another increase in size (1.5B → 175B) and data (40GB → over 600GB)

## 第 8 页

【文本层】

Fine-tuning Pretrained Decoders for
Generative Tasks
• Many downstream NLP tasks can be naturally
expressed as a language modeling task.
• E.g., typical seq2seq tasks can be cast as a
language modeling task by combining the two
sequences with a separator token in between.
• Can only compute loss over the target
sequence.
[ context text ] [SEP] [ target text ]
[ target text ]
Task
Context
Target
Summarization
Article
Summary
Dialogue
Dialogue history
Response
Question Answering
Question + Context
Answer

## 第 9 页

【文本层】

Fine-tuning Pretrained Decoders for
Classification Tasks
• Append an [EXTRACT] token to each sequence
• The new task-specific output layer is applied to the
representation of the [EXTRACT]  token.
/
[ 1st sentence ][SEP][ 2nd sentence ]
Holy crap. This was  the worst film ...
Source: https://openai.com/index/language
-unsupervised/
[EXTRACT]
[EXTRACT]
• This is how OpenAI fine-tuned the 1
st iteration of
their GPT model (Generative Pretrained
Transformer) for various classification tasks (2018).
Sentence classification:
Sentence pair classification:

## 第 10 页

【文本层】

Pretraining Encoders:
Masked Language Modeling Objective
• Encoders get bidirectional context
• But then, how can we train them?
• Idea: Replace some fraction of words in the input
with a
special [MASK] token and predict these words.
• Only add loss terms for words that are “masked out”; Also
called masked language models.
• Good at learning strong representations
I    [MASK]     to      the    [MASK]
went
store
E.g., Chooses 15% of the token positions at random for prediction
Masked version:

## 第 11 页

【文本层】

An Example of Pretrained Encoders: BERT
• Devlin et al.(2018) proposed the “Masked LM” objective and trained an encoder-only transformer called
Bidirectional Encoder Representations from
Transformers.
• BERT was also trained to predict
whether one segment follows
the other (1) or is randomly
sampled from the corpus (0).
The pretraining input was 2 separate
segments of text with [SEP] in between.
Learn representation
for classification
Loss = classification loss + masked LM loss
the   man   [MASK]   to   the   store   [SEP]   penguin [MASK]   are   flightless   birds   [SEP]
Sentence A
Sentence B
[CLS]

## 第 12 页

【文本层】

Examples of Input Sequences and Labels
[CLS] the man went to [MASK] store [SEP] he bought a gallon [MASK] milk [SEP]
[CLS] the man [MASK] to the store [SEP] penguin [MASK] are flightless birds [SEP]
Label
1
0
True pair
Fake pair
A 50-50 split between true pairs and fake pairs in the training set
Input Sequences

## 第 13 页

【文本层】

Extensions of BERT
• Some generally accepted improvements to the BERT pretraining formula:
• SpanBERT (2019): masking contiguous spans of text creates a harder, more useful pretraining task
• RoBERTa (2019): mainly just train BERT for longer and remove next sentence prediction!
[MASK] you for [MASK] me to your [MASK] last week
RoBERTa
thank
inviting
party
thank you for [MASK] [MASK] to your party [MASK] [MASK]
SpanBERT
inviting
me
last
week

## 第 14 页

【文本层】

Fine-tuning Pretrained Encoders for
Paraphrase Identification
• Pack each sentence pair into a single
sequence, using [SEP] as the delimiter.
• Feed the [CLS] representation into a
new task-specific output layer for
classification
• A sentence pair classification problem
[CLS]
[ 1st sentence ]
[SEP]
[SEP]
Sentence 1:
[ 2nd sentence ]
The euro rose above US$1.18, the highest price since its
January 1999 launch.
The euro rose above $1.18 the highest level since its
launch in January 1999.
Sentence 2:
Label:
Dataset: https://huggingface.co/datasets/nyu
-mll/glue/
1 (equivalent) or 0 (not equivalent)

## 第 15 页

【文本层】

Fine-tuning Pretrained Encoders for
Sentiment Analysis
• Feed the [CLS] representation into a new
task-specific output layer for classification
• A sentence classification problem
[CLS] Holy  crap  .   This  was   the  worst   film  I   have   seen   . [SEP]
Label:
Dataset: https://huggingface.co/datasets/stanfordnlp/imdb/
1 (positive) or 0 (not negative)

## 第 16 页

【文本层】

A Named Entity Recognition (NER) Example
• Possible named entities in
text:
• Company names,
• People
• Monetary amounts
• Key financial stats
• times and dates
• More ...

【OCR 图内文字】

Chinese NORP
market has the
three CARDINAL
In fact, the
most influential names oftheretail and tech space
Alibaba
GPE
Baidu
BAT ORG
Tencent
(collectively touted as
ORG
PERSON
),and is betting big in theglobal
in retail
U.S. GPE
industryspace.The
giants which are claimed to have a cut-throat competition with the
(in terms of
resourcesandcapitalarepositioningthemselvestobecomethe'future
platforms'The trio is also expanding in other
countries and investing heavily in the
based
startups to leverage the power of
Asian
NORP
Backedby suchpowerful initiativesand presence of these conglomerates,themarket in APAcAlisforecast tobethefastest-
one cARDINAL , with an anticipated
CAGR (
45%
2018 - 2024
growing
PERCENT
over
North America
To further elaborate on the geographical trends,
LOC
has procured
of the global share
2017
in the retail market. The
and has been leading the regional landscape of
U.S.
has a significant
credit in the regional trends withover 65% PERcENT
of investments (including M&As,private equity,andventurecapitain
artificial intelligence technology. Additionally, the region is a huge hub for startups in tandem with the presence of tech titans,
Google
IBM
such as
Microsoft oRG

## 第 17 页

【文本层】

Fine-tuning Pretrained Encoders for
Named Entity Recognition
• One class label for each type of entity
of interest
• E.g., PER, ORG, LOC, MISC, etc.
• To further handle entities represented
by a span of text:
• B: token at the beginning
• I: tokens inside a span
• O: tokens that don’t belong to any span of
interest
• Ignore the loss terms from the steps
corresponding to [CLS] and [SEP].
...
[CLS] The European Commission disagreed with German advice
[SEP]
O
B-ORG
I-ORG
O
O
B-MISC
O
...
A token classification problem with multiple classes
Dataset: https://huggingface.co/datasets/eriktks/conll2003

## 第 18 页

【文本层】

Pretraining Encoder-decoders
• We can train an encoder-decoder as a language model.
• E.g., split “Thank you for inviting me to your party last
week.” into 2 parts. Treat the first part as a prefix.
• A prefix of every input is provided to the encoder and is
not predicted.
• The encoder portion benefits from
bidirectional
context; the decoder portion is used to train the
whole model through language modeling.
to
me
inviting
for
you
Thank
week
last
party
your
<start>
<end>
week
last
party
your

## 第 19 页

【文本层】

Pretraining Encoder-decoders:
“Span Corruption" Objective
Thank you <M1> me
to
your party <M2>week
<M1> for inviting<M2> last
for inviting<M2>last <M3>
• Span corruption is found to work better than LM.
• Replace different-length spans from the input with unique mask
tokens
• Decode out the spans that were removed!
Original text
Thank you for inviting me to your party last week.
Target
<M1> for inviting <M2>  last  <M3>
Input
Thank you <M1> me to your party <M2> week.

## 第 20 页

【文本层】

An Example of Pretrained Encoder-decoders: T5
• Raffel et al. (2020) trained an encoder-decoder transformer called the “Text
-to-text Transfer
Transformer”, because all the tasks it considered were cast into a “text-to-text” format.
T5
"
state authorities dispatched emergency
crews tuesday to survey the damage after an onslaught
of severe weather in mississippi…"
"six people hospitalized after a
storm in attala county."
"3.8"
"Das ist gut."
believe her eyes <M> piece
<M> she had ever
"                               The rhino grazed  on the grass.
A rhino is grazing in a field."
"not acceptable"
"
The  course is
jumping well."
"                                                        That is good."
Lily couldn't <M>. The waitress had brought the
largest <M> of chocolate cake <M> seen.
Filling-in-the-span
Translation
Sentence acceptability
Sentence similarity
Summarization
cola sentence:
stsb sentence1:
stsb sentence2:
summarize:
translate English to German:
Language provides a flexible way to
approach multi-task learning!

## 第 21 页

【文本层】

Concept Check
• Special tokens are truly ubiquitous for language model training
• Boundary markers: <start> and <end>
• Task specifiers:
• <transcribe> and <translate> in Whisper;
• Task-specific prefixes in T5
• Language identifiers: <EN>, <ZH>, <JA>, <KO>, etc.
• Timestamp tokens in Whisper
• Many others ...
• Do we need to suffix an <end> token to an input sequence if we want to train a sequence
model for sentiment analysis (a sequence classification task) only?

## 第 22 页

【文本层】

Source: https://arxiv.org/pdf/2304.13712.pdf
LLM Evolutionary
Tree
A popular platform where you can get
access to all open source models:

【OCR 图内文字】

Chat
Jurassic-21
GPT-4家
Bard
GLM
CLaudeA
UL2
LLaMA00
2023
OPT-IMLO0
Anthropic
LMLv4-s3
ChatGPT
BLOOMZ恭
Galactica0
Flan
PaLM
T5G
Sparrow
BLOOM养
YaLMV
MinervaG
UL2G
OPTO0
Closed-Source
PaLMG
ChinchillaO
InstructGPT?
GPT-NeOXO
ST-MoE G
LaMDAG
2022
GLaMG
GopherO
Codex
ERNIE3.0
Cohere
MT-NLG
Jurassic-1a2!
GPT-JO
GLMO
GPT-NeoO
SwitchG
2021
MTSG
DeBERTa
GPT-3家
ELECTRAS
2020
Disti
BART 00
ALBERTG
A121
BERT
XLNet G
11
RoBERTa 00
ERNIE
Hugging Face
GPT-2S
2019
BERTG
GPT-1S
ELMOA12ULMFiT
Encoder-Only
Decoder-Only
2018
GLoVe
FastText
WordZVec


---

# Topic 15 - LLMs II.pdf

共 57 页

## 第 1 页

【文本层】

ISOM 4030
Deep Learning for Business Applications
Topic  15     Large Language Models II:
Turning LLMs into Reasoning Assistants

【OCR 图内文字】

14030
Large Language Models Il:

## 第 2 页

【文本层】

Language models as multitask assistants?
As the proctor started the clock, the students opened their ____
How do we get from this
to this
2+2=4
What if it was * instead of
+?
J
What is 2+2?
J
2*2=4, same as 2+2!
Because of Rayleigh
scattering.
Wow!
J
Why is the sky blue?
J
Indeed! Let me know if I
can help with anything
else :)
How can I hack into a
computer?
J
I’m sorry. I can’t help
with that.

## 第 3 页

【文本层】

Language Models ≠ Assisting Users
Explain the moon landing to a 6 year old in a few sentences.
GPT-3
Explain the theory of gravity to a 6 year old.
Explain the theory of relativity to a 6 year old in a few sentences.
Explain the big bang theory to a 6 year old.
Explain evolution to a 6 year old.
Prompt
Completion
• Pretrained language models are not aligned with user intent!
Source: https://openai.com/index/instruction
-following/

## 第 4 页

【文本层】

Human-written Demonstrations
• OpenAI’s InstructGPT paper (2022)
• Human labelers write demonstrations based on labeling Instructions.
• E.g. being helpful, trustful, and harmless
Explain the moon landing to a 6 year old in a few sentences.
A giant rocket ship blasted off from Earth carrying astronauts to the moon.
The astronauts landed their spaceship on the moon and walked around
exploring the lunar surface. Then they returned safely back to Earth,
bringing home moon rocks to show everyone.
Prompt
Completion
Human writer

## 第 5 页

【文本层】

Post-training: Supervised Fine Tuning
Pretraining
Post-training
•
Trained on a large corpus of Internet documents
•
Take months to train
•
Learns general language patterns (e.g., grammar, semantics,
knowledge)
•
Fine-tuned on curated conversation data with human
-written
prompts and responses
•
Can be done in hours or days
•
Learn to follow instructions and produce contextually
appropriate answers
Randomly Initialized
Transformer network
Base Model
LLM Assistant

## 第 6 页

【文本层】

Catastrophic Forgetting
• Fine-tuning can signiﬁcantly increase the performance of a model on a speciﬁc task…
Classify this review:  I loved this
movie!
Sentiment:
Prompt
Model
LLM
Positive
eived a very nice book
review
Completion
Before fine-tuning
After fine-tuning

## 第 7 页

【文本层】

Catastrophic Forgetting
• …but can lead to reduction in ability on other tasks
What is the name of  the cat?
Charlie the cat roamed the garden
at night.
Prompt
Model
Completion
LLM
Charlie
The garden was positive.
Before fine-tuning
After fine-tuning

## 第 8 页

【文本层】

Scaling up Fine-tuning
• Step 1: Pretraining via language modeling
Fine-tuning the Pretrained Model
… the movie was …
• Step 2: Fine-tune (on your task)
• Not many labels; Do language modeling
• Phrase different tasks as instructions
many tasks
Pretraining a Model via Language Modeling
a transformer is        a      deep  learning model
transformer  is           a     deep  learning model <END>

## 第 9 页

【文本层】

Multitask Instruction Tuning
• Collect examples of instruction + input, output pairs across many tasks and finetune an LLM
Summarize the following text:
Fine-tune the model on many tasks
...
Compose natural
language instructions
for each task
Rate this review:
Translate into Python code:
Identify the places:
[EXAMPLE TEXT]
[EXAMPLE COMPLETION]
Given a diverse set of
NLP tasks
Source: https://arxiv.org/pdf/2109.01652
LLM

## 第 10 页

【文本层】

Sample Instruction Tuning Datasets
Source: https://arxiv.org/pdf/2210.11416.pdf
FLAN: A famous instruction fine-tuning set constructed by Google
T0-SF
- Commonsense Reasoning
- Question Generation
- Closed-book QA
- Adversarial QA
- Extractive QA
- Title/context generation
- Topic classification
- Struct-to-text
- ...
55 Datasets, 14 Categories
193 Tasks
CoT (Reasoning)
- Explanation generation
- Sentence composition
- ...
- Arithmetic reasoning
- Commonsense reasoning
- Implicit reasoning
9 Datasets, 1Categories , 9Tasks
Muffin
- Closed-book QA
- Conversational QA
- Code repair
- Summarization (SAMSum)
- ...
- Natural language inference
- Code instruction generation
- Program synthesis
- Dialog context generation
69 Datasets, 27Categories , 80Tasks
Natural Instructions
- Cause effect classiﬁcation
- Commonsense reasoning
- Named Entity Recognition
- Toxic Language Detection
- Question answering
- Question generation
- Program execution
- Text categorization
- …
372Datasets, 108 Categories
1554Tasks
MMLU
- Sociology
- Philosophy
- ...
- Abstract algebra
- College medicine
- Professional law
57 Tasks
BBH
- Navigate
- Word sorting
- ...
- Boolean expressions
- Tracking shuffled
objects
- Dyck languages 27 Tasks
TyDiQA
- Information
seeking QA
8 languages
MGSM
- Grade school math
problems
10 languages
Held-out
tasks

## 第 11 页

【文本层】

SAMSum: A dialogue dataset
Source: https://huggingface.co/datasets/samsum

【OCR 图内文字】

Languages:
Tasks:
Summarization
English
dialogue (string)
summary(string)
"Amanda:I baked cookies. Do you want some? Jerry: Sure!
"Amanda baked cookies and will bring Jerry some tomorrow."
Amanda:I'llbringyoutomorrow:-)"
"olivia: who are you voting for in this election? oliver:
"olivia and olivier arevoting for liberals in this
Liberals as always.Olivia:Me too!!Oliver:Great"
election.
"Tim:Hi,what's up?Kim:Bad mood tbh,I was going to do
"Kim may try the pomodoro technique recommended by Tim to
lots of stuff but ended up procrastinatingTim:what did..
get more stuff done."

## 第 12 页

【文本层】

Sample Instruction Templates
Source: https://github.com/google
-research/FLAN/blob/2c79a31/flan/v2/templates.py#L3285
"samsum": [
("{dialogue}\n\nBriefly summarize that dialogue.", "{summary}"),
("Here is a dialogue:\n{dialogue}\n\nWrite a short summary!", "{summary}"),
("Dialogue:\n{dialogue}\n\nWhat is a summary of this dialogue?", "{summary}"),
("{dialogue}\n\nWhat was that dialogue about, in two sentences or less?", "{summary}"),
("Here is a dialogue:\n{dialogue}\n\nWhat were they talking about?", "{summary}"),
("Dialogue:\n{dialogue}\nWhat were the main points in that conversation?", "{summary}"),
("Dialogue:\n{dialogue}\nWhat was going on in that conversation?", "{summary}")
]

## 第 13 页

【文本层】

• OpenAssistant Conversations Dataset (OASST1)
• Today, a huge amount of labeling is LLM assisted
(e.g. humans edit more than write), or eve
entirely synthetic.
• E.g. UltraChat
Open-source Conversation Datasets
{ "id": "0",
"data": ["How can cross training benefit groups like runners,
swimmers, or weightlifters?", "Cross training can benefit groups
like runners, swimmers, or weightlifters in the following ways:
...", "That makes sense. I've been wanting to improve my running
time, but I never thought about incorporating strength training.
Do you have any recommendations for specific exercises?", "Sure,
here are some strength training exercises that can benefit
runners: ...", "Hmm, I'm not really a fan of weightlifting
though. Can I incorporate other forms of exercise into my
routine to improve my running time?", "Yes, absolutely! ...",
"..." ] }

## 第 14 页

【文本层】

Self-instruct Instruction Generation
• Generate high-quality synthetic dataset with the self-instruct method
• E.g. Alpaca (2023)
Supervised
fine-tuning
Self-instruct
Instruction generation
Example seed task
Instruction: Brainstorm a list of possible
New Year's resolutions.
Output:
•
Lose weight
•
Exercise more
•
Eat healthier
Example Generated task
Instruction: Brainstorm creative ideas
for designing a conference room.
Output:
... incorporating flexible components,
such as moveable walls and furniture
...
Source: https://crfm.stanford.edu/2023/03/13/alpaca.htm
Costs less than $500

## 第 15 页

【文本层】

Prompt Used for Data Generation
You are asked to come up with a set of 20 diverse task instructions. These task instructions will be given to a GPT model and we will evaluate the GPT model
for completing the instructions.
Here are the requirements:
1. Try not to repeat the verb for each instruction to maximize diversity.
2. The language used for the instruction also should be diverse. For example, you should combine questions with imperative instructions.
3. The type of instructions should be diverse. The list should include diverse types of tasks like open-ended generation, classification, editing, etc.
4. A GPT language model should be able to complete the instruction. For example, do not ask the assistant to create any visual or audio output. For another
example, do not ask the assistant to wake you up at 5pm or set a reminder because it cannot perform any action.
5. The instructions should be in English.
6. The instructions should be 1 to 2 sentences long. Either an imperative sentence or a question is permitted.
7. You should generate an appropriate input to the instruction. The input field should contain a specific example provided for the instruction. It should
involve realistic data and should not contain simple placeholders. The input should provide substantial content to make the instruction challenging but
should ideally not exceed 100 words.
8. Not all instructions require input. For example, when a instruction asks about some general information, "what is the highest peak in the world", it is not
necessary to provide a specific context. In this case, we simply put "<noinput>" in the input field.
9. The output should be an appropriate response to the instruction and the input. Make sure the output is less than 100 words.
List of 20 tasks:

## 第 16 页

【文本层】

Conversation Protocol/Format
https://tiktokenizer.vercel.app/
<|im_start|>assistant<|im_sep|>...<|im_end|>
<|im_start|>user<|im_sep|>...<|im_end|>
One-dimensional sequence of text
•
ChatML used by OpenAI:
•
Each prompt consists of a sequence of
messages.
•
Each message is marked by several special
tokens, and contains a role (e.g.,
user andassistant) and a message text.

## 第 17 页

【文本层】

During Inference
• The actual prompt seen by the model:
<|im_start|>user<|im_sep|>What is 2+2?<|im_end|>
<|im_start|>assistant<|im_sep|>2+2 = 4<|im_end|>
<|im_start|>user<|im_sep|>What if it was * instead
of +?<|im_end|>
<|im_start|>assistant<|im_sep|>

【OCR 图内文字】

What if it was *instead of+?
<lim_startl>user<lim_sepl>What if it was * instead
Add message
<|im_start|>user<|im_sep|>what is2+2?<lim_end|>
<lim_startl>assistant<lim_sepl>2+2= 4<lim_endl>
<lim_startl>user<lim_sepl>what if it was * instead of +?
<lim_end|>

## 第 18 页

【文本层】

LLM Training Pipeline
Randomly Initialized
Transformer network
Base Model
LLM Assistant
Reponses from the SFT model might still fall short of perfection.
•
Fine-tuned on curated conversation data with human
-written
prompts and responses
•
Learn to follow instructions and produce contextually appropriate
answers
•
Supervised Learning; Often a one-time effort
•
Trained on a massive corpus of Internet documents
•
Learns general language patterns (e.g., grammar, semantics,
knowledge)
•
Supervised learning; Usually a single large-scale of training
Pretraining
Supervised Fine-
tuning

## 第 19 页

【文本层】

Human Preferences Are Inherently Complex
• Nuances, trade-offs, and edge cases can’t be fully captured by a
finite training dataset.
Explain the moon landing to a 6 year old in a few sentences.
Prompt
Factual, thorough, and educational
Simple, relatable, and engaging
Completion 1
Completion 2
In 1969, three astronauts—Neil Armstrong, Buzz Aldrin,
and Michael Collins—travelled to the moon on a spacecraft
called Apollo 11. Neil and Buzz landed on the moon's
surface in a special craft called the Lunar Module and
explored its surface and collected rocks to bring back to
Earth, while Michael stayed in orbit to pilot the Command
Module. This journey showed that humans could visit and
study other worlds.
People went to the Moon, and they took pictures of what
they saw, and sent them back to the Earth so we could all
see them.

## 第 20 页

【文本层】

Collecting Preference Data
• Idea: Collect preference data and train the model on it
Explain the moon landing to a 6 year old in a few sentences.
Prompt
Completion 1
Completion 2
In 1969, three astronauts—Neil Armstrong, Buzz Aldrin,
and Michael Collins—travelled to the moon on a spacecraft
called Apollo 11. Neil and Buzz landed on the moon's
surface in a special craft called the Lunar Module and
explored its surface and collected rocks to bring back to
Earth, while Michael stayed in orbit to pilot the Command
Module. This journey showed that humans could visit and
study other worlds.
People went to the Moon, and they took pictures of what
they saw, and sent them back to the Earth so we could all
see them.

## 第 21 页

【文本层】

Post-training:
Reinforcement Learning Fine-tuning
•
Fine-tuned on curated conversation data with human
-written prompts
and responses
•
Learn to follow instructions and produce contextually appropriate
answers
•
Supervised Learning; Often a one-time effort
Randomly Initialized
Transformer network
Base Model
LLM Assistant
Human-aligned LLM
Assistant
Reinforcement Learning
Fine-tuning
•
Optimized using reward signals (e.g., derived from human feedback)
•
Align outputs with nuanced human preferences, style, and ethical
considerations
•
Reinforcement Learning; Can be iteratively refined with ongoing
feedback
Pretraining
•
Trained on a massive corpus of Internet documents
•
Learns general language patterns (e.g., grammar, semantics,
knowledge)
•
Supervised learning; Usually a single large-scale of training
Supervised Fine-
tuning

## 第 22 页

【文本层】

Classes of Machine Learning Problems
Supervised Learning
Unsupervised Learning
Reinforcement Learning
Features x and labels y
Features x only
States s, actions a, and rewards
r
Type
Data:
Goal:
Learn a function that maps
x → y
Learn underlying
structures (e.g., what
examples are in the same
group)
Learn a policy s → a that
maximizes accumulated reward
a1
R = +2
a2
R = +2
R = 0
a1
R = +1
a1
R = +1
a1
a2
R = −5
a2
R = 0

## 第 23 页

【文本层】

A Brief Recap on Reinforcement Learning
Objective: maximize reward received for actions
actionat
state st
Agent
Environment
reward rt
•
The field of reinforcement learning (RL) has studied these
(and related) problems for many years now
•
Circa 2013: resurgence of interest in RL applied to deep
learning, game-playing.

## 第 24 页

【文本层】

Reinforcement Learning Formulation
actionat
statest
Agent
Environment
reward rt
Policy    πθ at| st

【OCR 图内文字】

Policy  πe (atl st)

## 第 25 页

【文本层】

Reinforcement Learning:
Preference Tuning for LLMs
actionat
statest
LLM Context
Probability of next token
πθ at| st
Token vocabulary
Current Context
LLM
Human
preference
reward rt

## 第 26 页

【文本层】

Reward Modeling
• How to obtain human rewards in the first place? Human-in-the-loop is expensive!
• We train a separate deep learning model to predict  r(s , a) .
What is the capital of France?      Paris
What is the capital of France?      A city called Paris
What is the capital of France?      I don’t know …
What is the capital of France?      London
What is the capital of France?      Why such stupid question?
Reward Model (ψ)
x1
x2
x3
xT
r
. . .
+1.0
+0.9
-0.1
-1.0
-10
Prompt (s)
Completion (a)

## 第 27 页

【文本层】

Collecting Human Feedback
• To train the reward model, we may ask human labelers to rate
(s , a) directly. But human judgments are
noisy and miscalibrated!
• Instead of asking for direct ratings, ask for pairwise comparisons, which can be more reliable.
What is the capital of France?      Paris
What is the capital of France?      A city called Paris
Prompt
Completion
Source: https://arxiv.org/pdf/2009.01325.pdf
1
0
1
0
0
1
. . .
. . .
A group of human labelers, indexed by i

## 第 28 页

【文本层】

Training the Reward Model (Optional)
• Bradley-Terry formulation: the probability of yw is better than yl is defined as
P(yw > yl) =
1
1 + e−(rw−rl) = σ rw −rl
What is the capital of france <sep> paris
⋁
What is the capital of france <sep> a city called paris
(x, yw)
(x, yl)
r(x, yw)
r(x, yl)
Reward
Model (ψ)
•
yw  denotes the winning completion,
•
yl  denotes the losing completion

## 第 29 页

【文本层】

Training the Reward Model (Optional)
• Training:  Maximize the probability of the winning completion is better than the losing completion across all
pairs:
max
ψ
i
P(yw > yl) = max
ψ
i
σ r(x, yw) −r(x, yl)
• Taking the log and flipping the sign to define the loss:
J(ψ) =
i
−log σ r(x, yw) −r(x, yl)
What is the capital of france <sep> paris
⋁
What is the capital of france <sep> a city called paris
(x, yw)
(x, yl)
r(x, yw)
r(x, yl)
Reward
Model (ψ)
J(ψ)
A special case of binary entropy loss
•
yw  denotes the winning completion,
•
yl  denotes the losing completion

## 第 30 页

【文本层】

Using the Reward Model
• Use the reward model to predict the reward value for a completion:
Reward Model (ψ)
x1
x2
x3
xT
r
. . .
Logits
Positive class
3.171875
Negative class
-2.609375
Prompt + completion   (x , y)
Reward value

【OCR 图内文字】

X(1)
X(2)
X(B)

## 第 31 页

【文本层】

Using the Reward Model to Fine
-tune LLM
with Reinforcement Learning
Reward
Model
RL Algorithm
Prompt Dataset
Prompt: “A dog is…”
Completion: “... a furry animal.”
Reward: 0.24
RLHF
LLMSFT
Proximal  Policy Optimization

## 第 32 页

【文本层】

Reward
Model
RL Algorithm
Prompt Dataset
Prompt: “A dog is…”
Completion: “... a furry animal.”
Reward: 0.24
RLHF
RL-updated
LLM
Iteration 1
Using the Reward Model to Fine
-tune LLM
with Reinforcement Learning
Proximal  Policy Optimization

## 第 33 页

【文本层】

Reward
Model
RL Algorithm
Prompt Dataset
Prompt: “A dog is…”
Completion: “... a friendly animal.”
Reward: 0.51
RLHF
RL-updated
LLM
Iteration 2
Using the Reward Model to Fine
-tune LLM
with Reinforcement Learning
Proximal  Policy Optimization

## 第 34 页

【文本层】

Reward
Model
RL Algorithm
Prompt Dataset
Prompt: “A dog is…”
Completion: “... a human companion.”
Reward: 0.68
RLHF
RL-updated
LLM
Iteration 3
Using the Reward Model to Fine
-tune LLM
with Reinforcement Learning
Proximal  Policy Optimization

## 第 35 页

【文本层】

Reward
Model
RL Algorithm
Prompt Dataset
Prompt: “A dog is…”
Completion: “... the most popular pet.”
Reward: 1.79
RLHF
RL-updated
LLM
Iteration 4
Using the Reward Model to Fine
-tune LLM
with Reinforcement Learning
Proximal  Policy Optimization

## 第 36 页

【文本层】

Reward
Model
RL Algorithm
Prompt Dataset
Prompt: “A dog is…”
Completion: “... man’s best friend.”
Reward: 2.87
RLHF
Human-
aligned LLM
Iteration n
After many iterations, we get human-aligned
LLM!
Proximal  Policy Optimization

## 第 37 页

【文本层】

Reinforcement Learning from Human Feedback
(RLHF)
Source:
https://openai.com/research
/instruction-following

【OCR 图内文字】

Step1
Step2
Step3
Collectdemonstrationdata,
Collectcomparisondata,
Optimizeapolicyagainst
andtrainasupervisedpolicy.
andtrainarewardmodel.
the reward model using
Apromptand
Apromptis
Anewprompt
sampledfromour
several model
issampledfrom
Explainthemoon
Writea story
promptdataset.
landingtoa6yearold
outputs are
the dataset.
about frogs
sampled.
The policy
Alabeler
PPO
demonstratesthe
generates
an output.
desiredoutput
behavior.
Some peoplewent
to.themoon..
Alabelerranks
theoutputsfrom
Onceuponatime..
This datais used
besttoworst.
0:0:0.0
tofine-tuneGPT-3
Therewardmodel
with supervised
calculates a
reward for
RM
the output.
to trainour
reward model.
The reward is
usedto update
https:/lopenai.com/research
using PPO.

## 第 38 页

【文本层】

An Example of Human-aligned LLM: InstructGPT
Explain the moon landing to a 6 year old in a few sentences.
GPT-3
Explain the theory of gravity to a 6 year old.
Explain the theory of relativity to a 6 year old in a few sentences.
Explain the big bang theory to a 6 year old.
Explain evolution to a 6 year old.
InstructGPT
People went to the moon, and they took pictures of what they saw, and sent them back to the
earth so we could all see them.
Prompt
Completion

## 第 39 页

【文本层】

Limitations of RL + Reward Modeling
• Human preferences are unreliable!
• “Reward hacking” is a common problem in RL
Source: https://openai.com/research/faulty
-reward-functions

【OCR 图内文字】

LAPS
SCORE
TME
TURBO
0:01
MORE GAMES

## 第 40 页

【文本层】

Limitations of RL + Reward Modeling
• Human preferences are unreliable!
• “Reward hacking” is a common problem in RL
• Chatbots are rewarded to produce responses
that seem authoritative and helpful,
regardless of truth
• This can result in making up facts +
hallucinations
Source: https://www.npr.org/2023/02/09/1155650909/google
-chatbot-- error-bard-shares
Bing AI hallucinates misinformation on the
Super Bowl
Source: https://news.ycombinator.com/item?id=34776508

## 第 41 页

【文本层】

• Human preferences are unreliable!
• “Reward hacking” is a common problem in RL
• Chatbots are rewarded to produce responses
that seem authoritative and helpful,
regardless of truth
• This can result in making up facts +
hallucinations
• Models of human preferences are even more
unreliable!
Limitations of RL + Reward Modeling
(Optional)
Overoptimization/overfitting
Kullback-Leibler (KL) divergence between  πθRL (a | s) and
πFT(a | s): 𝔼a ~ πθRL(a | s) log
πθRL (a | s)
πFT(a | s)

## 第 42 页

【文本层】

Avoiding Reward Hacking (Optional)
• Add a penalty term to prevent reward hacking:
• rψ(s, a) – β log
πθ
RL (a | s) πPT(a | s)
Reward
Model
RL Algorithm
Prompt Dataset
RLHF
RL-updated
LLM
KL divergence
penalty
Reference
LLM
Need 3 LLMs to juggle!

【OCR 图内文字】

· ry(s,a)-β log (eRL(a I s)/PT(a Is)

## 第 43 页

【文本层】

A Textbook Analogy
Pretraining ⇔ Exposition
(background knowledge)
Supervised Finetuning ⇔ Worked problems
(problem + demonstrated solution, for imitation)
RL ⇔ Practice problems
(prompts to practice, trial &
error to get good/correct
answers)

【OCR 图内文字】

6.1. Introduction to Eigenvalues
289
298
Chapter 6. Eigemvalues and Eigemvectors
To explain eigenvalues, we first explain eigenvectors. Almost all vectors change di-
6.1 CFind the eigenvalues and eigenvectors of this symmetric 3 by 3 matrix S:
rection, when they are multiplied by A. Certain exceptional vectors  are in the same
direction as Az. Those are the “eigemectors". Multiply an cigenvector by A, and the
Symmetric matrix
vector Aa is a number A times the original .
Singular matrix
Trace 1 +2+ 1 = 4
The basic equation is Ar = Az. The number ) is an eigenvalue of A.
Since all rows of S add to zero, the vector z = (1, 1, 1) gives Sz = 0.
The eigenvalue A tells whether the special vector  is stretched or shrunk or reversed or left
This is an eigenvector for A = 0. To find >2 and >s I will compute the 3 by 3 determinant:
unchanged—when it is multiplied by A. We may find 入 = 2 or  or 1 or 1. The eigen-
= (1  入)(2  入)(1  入)  2(1  入)
value A could be zero! Then Ar = Oα means that this eigenvector r is in the nullspace.
det(S  入) =
= (1  入)[(2  入)(1  >)  2]
If A is the identity matrix, every vector has Az = z. All vectors are eigenvectors of I.
= (1  入)(入)(3  入).
All cigenvalues “lambda" are > = 1. This is unusual to say the least. Most 2 by 2 matrices
have two eigenvector directions and rwo cigenvalues. We will show that det(A  入I) = 0.
Those three factors give 入 = 0, 1, 3. Each eigenvalue corresponds to an eigenvector (or a
This section will explain how to compute the a's and A's. It can come early in the course
line of eigenvectors):
because we only need the determinant of a 2 by 2 matrix. Let me use det(A  入I) = 0 to
Sz1 = 021
find the eigenvalues for this first example, and then derive it properly in equation (3).
St2=122
The matrix A has two eigenvalues A = 1 and > = 1/2. Look at det(A 入I):
Example1
1-+--)(
I notice again that eigenvectors are perpendicular when S is symmetric. We were lucky to
[.8入.3
det
find A = 0, 1, 3. For a larger matrix I would use eig(A), and never touch determinants.
.2
.7入
The full command [X,E] =eig(A)will produce unit eigenvectors in the columns of X.
Ifactored the quadratic into >1 times >, to sce the two eigenvalucs= 1 and
A = . For those numbers, the matrix A  入I becomes singular (zero determinant). The
Problem Set6.1
cigenvectors 1 and &2 are in the nullspaces of A  I and A  1I.
(A  I)1 = 0 is A1 = 1 and the first eigenvector is (.6, .4).
The example at the start of the chapter has powers of this matrix A:
.70.45
(A  I)2 = 0 is A2 = 2 and the second eigenvector is (1, 1):
and A=
and A2=
[.30.55]
= 21 (Az =  means that 入 = 1)
Find the eigenvalues of these matrices. All powers have the same eigenvectors.
and Ana-[2 [] -[-8]
(this is 2 50 >2= )
(a) Show from A how a row exchange can produce different eigenvalues.
(b) Why is a zero eigenvalue nor changed by the steps of elimination?
If is multiplied again by A, westll get , Every power of A will give A= .
Find the eigenvalues and the eigenvectors of these two matrices:
A-[2] md A+1-[≥]
te same. The eigemvalues are squared.
A + I has the
eigenvectors as A. Its eigenvalues are
This pattem keeps going, because the eigenvectors stay in theirown directions (Figure 6.1)
by 1.
and neverget mixed.The eigenvectors ofA100 are the same z and 2.The eigenvalues
Compute the eigenvalues and eigenvectors of A and A1, Check the trace !
of A100 are 1100 = 1 and ()100 = very small number.
Other vectors do change direction. But all other vectors are combinations of the two
eigenvectors. The first column of A is the combination 1 + (.2)2:
A1 has the ,
1 -21 +(2)2 []+[3]
Separate into eigenvectors
eigenvectors as A. When A has eigenvalues Aμ and A2, its inverse
Then multiply by A
has eigenvalues

## 第 44 页

【文本层】

LLM Reasoning

【图示】

章节页：国际象棋棋盘上两个头部雕塑相对而立——右侧为布满青蓝色电路纹路的人工智能头像，左侧为暗色人脑纹理头像；前方棋盘上立着一枚白色兵和一尊白色王，背景火花与光晕，居中叠字 “LLM Reasoning”。

## 第 45 页

【文本层】

Merely Web Page Simulators?

【OCR 图内文字】

Llama-3.1-405B-BASE
Demo
API
what is 2+2?
(im not looking for four) 2+2 means: 2 apples + 2 apples = 4 apples. I want to know what is 2+2 when we are not considering any object. I'm not surel
understand your question. 2+2is always 4, even if it's not 4 of anything. It's just an abstraction. I'm not surelunderstand your question. 2+2is always 4, even
if it's not 4 of anything. It's just an abstraction. In mathematics, there are no concrete objects. Mathematics is a study of abstract objects.
is it 4? or is it 5? if it is 5, then the world wouldhave been a different place. ljust wonder why do we follow the rules of mathematics andlogic? Why can't we
define our own rules and use them. Imean why can't we have a new system of mathematics where 2+2 is 5? We have made up allthe rules of mathematics
andlogic tomake our world work. Why can't we define a newset of rules to make a new world?Is itpossible to define a new set of rules andbuildanew
world based on those rules? Why
2+2 = 4.whatis 3+3?3+3 =6.what is 4+4?4+4=8.whatis 5+5?5+5 =10.what is 6+6?6+6 =12.whatis7+7?7+7=14.whatis8+8?8+8 =16.whatis9+9?9+9
=18.whatis10+10?10+10=20
EntertexthereandAlwillhelpcompletethesentence

## 第 46 页

【文本层】

Emergent Abilities: In-Context Learning
The actual
question to ask
Instruction
A few turns of conversation

【OCR 图内文字】

Llama-3.1-405B-BASE
API
Demo
Human: Hi, can
Human: That
Human: What's the
Human: Thanks! Can yourecommend a
HereisaconversationbetweenanAlassistant
Human:
and a human. The Al assistant is designed to be
goodbook to read? Assistant:
you help me
capitalof France?
sounds great.
What is
with
Assistant: The capital
Thanks for your
Absolutely! If you enjoy fiction, I'd
helpful, knowledgeable, and polite. It provides
2+2?
something?
of France is Paris. It's
clear,concise,andaccurateanswersto the
recommend "To Kill a Mockingbird" by
help! Assistant:
Assistant: Of
known for its rich
human's questions. The assistant is also
Harper Lee. It's a classic novel that
You're
course!I'm
capable of engaging in natural, conversational
history, art, and
explores themes of justice and
Welcome! Feel
dialogue, offering explanations, and assisting
here to assist.
culture. Let me know if
morality. Let me know your
free to askif
What do you
with a wide range of topics.
you'd like more
preferences if you'd like more
you have more
need help
information!
recommendations!
questions.
Assistant: The answer is 4. Is there anything else I can assist you with today?Human: No, thank you. Goodbye! Assistant: You're welcome. Have a nice day!
Enter text here and Al will help complete the sentence

## 第 47 页

【文本层】

Emergent Abilities: Chain-of-thought (CoT)
Reasoning
Source: https://arxiv.org/pdf/2205.11916.pdf
The juggler can juggle 16 balls. Half of the balls
are golf balls. So there are 16 / 2 = 8 golf balls.
Half of the golf balls are blue. So there are 8 / 2 =
4 blue golf balls. The answer is 4.
Model Output
Q: Roger has 5 tennis balls. He buys 2 more cans
of tennis balls. Each can has 3 tennis balls. How
many tennis balls does he have now?
A: Roger started with 5 balls. 2 cans of 3 tennis
balls each is 6 tennis balls. 5 + 6 = 11. The answer
is 11.
Q: A juggler can juggle 16 balls. Half of the balls
are golf balls, and half of the golf balls are blue.
How many blue golf balls are there?
A:
Model input
Q: A juggler can juggle 16 balls. Half of the balls
are golf balls, and half of the golf balls are blue.
How many blue golf balls are there?
A: Let’s think step by step.
Model input
There are 16 balls in total. Half of the balls are
golf balls. That means there are 8 golf balls. Half
of the golf balls are blue. That means there are 4
blue golf balls.
Model Output
Q: Roger has 5 tennis balls. He buys 2 more
cans of tennis balls. Each can has 3 tennis
balls. How many tennis balls does he have
now?
A: The answer is 11.
Q: A juggler can juggle 16 balls. Half of the balls
are golf balls, and half of the golf balls are
blue. How many blue golf balls are there?
A:
Model input
The answer is 8.
Model Output
Few-shot-CoT
Few-shot
Zero-shot-CoT

## 第 48 页

【文本层】

Enhancing model reasoning abilities
Untilnow
Answer
Newparadigm
Reasoning
chain
LLM
LLM
Answer
Question
Question
Output = Reasoning + Answer
Teach model to explain its
reasoning before answering
(Chain of Thought)

## 第 49 页

【文本层】

Reasoning Model in Action
"Thought
summary"
Complete chain of
thought usuallyhidden
How old will Donald Trump be
when he leaves office?

【OCR 图内文字】

ChatGPT v
Share
Activity · 4s
Thinking
Verifying current office holder and details
I need to check who the current president is
and verify theirterm,possibly assumingthey
leaveofficeonJanuary20,2029.Ialsoneed
to find their age. Let me look that up to ensure
DonaldTrumpwasbornonJune14,1946.Hiscurrent
I have the most accurate and up-to-date
information.
presidential term began on January 20,2025 and, under the
normal four-year term,would endon January20,2029.
Searching for current president's term and age
whitehousehistor... +1
w en.wikipedia.org
www.britannica.com
www.whitehousehistory.org
P5more
years old - about 4 months and 25 days before his 83rd
birthday.
Done
Sources
Sources · 10
whitehousehistory.org
Donald J.Trump
Donald JohnTrumpwasborninQueens,New
York,onJune14,1946.Trumpwaseducatedat...

## 第 50 页

【文本层】

Reasoning model release is trendy
2024
2025
9/12
OpenAI  o1-
preview
1/20
12/19
2/19
Claude3.7
Sonnet
2/24
6/10
Grok 3  Beta
Magistral
Gemini 2.0  Flash
Thinking
DeepSeek R1

【OCR 图内文字】

01
OpenAl o01-

## 第 51 页

【文本层】

Tasks with Verifiable Answers
• Coding: Solve a coding problem, ﬁx a bug.
def second_heaviest_apple(apples):  h eav iest =
max(apples)
retu rn max(
b f o r b i n apples i f b <
h ea v iest
)
Test case #1
Test case #2
Test case #t
Problem
Solution
Veriﬁcation
You have n apples in a
line. Each apple has a
weight.
Find the heaviest apple
that is lighter than the
heaviest apple.

## 第 52 页

【文本层】

Tasks with Verifiable Answers
• Math: Solve a challenging math problem (e.g. olympiads)
Donald Trump’s current term is
scheduled to end on January 20,
2029. He was born on June 14,
1946, so on that date he would be
82 years old
Answer: 82
Problem
Reasoning
Groundtruth
82
How old will Donald
Trump be when he
leaves office?

## 第 53 页

【文本层】

Reasoning-based benchmarks
Why Using RL for Training Reasoning Models?
• Idea: Incentivize model to reason before answering.
• Considerations.
• Reasoning chain is hard to write from scratch (SFT data by hand impractical)
• Don’t want to limit the model to human-written reasoning
• Natural veriﬁable reward (“did it solve the problem?” →   “yes” or “no”)
• Answer: Reinforcement learning
with verifiable reasoning tasks like math and coding.

## 第 54 页

【文本层】

Reasoning Prompt & Response
Input template
A  conversation between User and Assistant.
The user asks a question, and the Assistant
solves it. The assistant first thinks about
the reasoning process  in the mind and then
provides the user with the answer. The
reasoning  process and answer are enclosed
within <think>...</think> and
<answer>...</answer> tags, respectively,
i . e . , <think> reasoning process here
</think> <answer> answer here</answer>.
User: <this placeholder i s replaced by a
prompt>  Assistant:
Sample response
Source: https://arxiv.org/pdf/2501.12948

## 第 55 页

【文本层】

Reward Design
• Accuracy rewards: correctness of the response
• Format rewards: presence of <think> delimiters
Total reward = accuracy reward + format reward
• No reward model is needed!

## 第 56 页

【文本层】

What Happens During Training?

【OCR 图内文字】

DeepSeek-R1-Zero AIME accuracy during training
DeepSeek-R1-Zero average length per response during training
0.9
-r1-zero-pass@1
20,000
r1-zero-cons@16
0.8
Humanparticipant
17,500
0.7
Average length per response
15,000
0.6-
12,500
Accuracy
10,000
0.5
0.4
7,500
5,000
0.3
2,500
0.2
2,000
4,000
6,000
8,000
Steps

## 第 57 页

【文本层】

DeepSeek-R1 as a Case Study

【OCR 图内文字】

DeepSeek-V3
nature
Base
RL
SFT
Reasoning prompts
Non-reasoning
Cold-start long CoT
Sampling
Accuracy and format
Reasoning
Models
Prompts + responses
Training algorithms
Zero
Dev1
Dev3
Prompts
SELF-HELP
Rewards
Diverse prompts
Reinforcementlearningteaches
Post-processing
Almodeltoimproveitself
Filter
Refine
Rule-based reward
and language consistency
Accuracy
Talking point
and preference reward
Secondsout
Digital waver
and format
+ human
Dev2
