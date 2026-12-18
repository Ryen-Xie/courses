# ISOM 4030 课件全文提取（Topic 1–15）

来源：D:\ISOM4030 下 15 个 Topic PDF，共 513 页。每页依次给出 PDF 内嵌文字、图片内文字的 OCR 补充（已剔除与正文重复的内容）、以及图片内容的文字说明。


---

## Topic 1 - Course Introduction.pdf（共 25 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 1 Course Introduction

【图片说明】整页为课程封面：深蓝色笔刷水彩底纹，白字大标题 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 1 Course Introduction。

### 第 2 页

How Much AI Advanced in Just One Year
• Frontier LLMs
• Reasoning
• Agents
• Multimodal
• …

【图片说明】标题 How Much AI Advanced in Just One Year 下方是一组当年新模型发布拼图：Gemini 3 深色卡片、Nature 封面（转载 DeepSeek R1 论文）、终端界面截图、Seedance 2.0 亮蓝色广告牌，以及 GPT-5 FlagShip model、Claude Sonnet 4.5、OpenClaw（红蟹标志）、DeepSeek R1 等产品标识卡；右侧列 Frontier LLMs / Reasoning / Agents / Multimodal 四个要点。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
MuchALAdvancedinJustOne
WORLDCLASSINASIA
nature
LLaudecod
ClaudeEnterprise
2.总点
/Users/boris/code/demo
Gemini3
Seedance
audi
improvetestcoverag
demo
o/ideforCurso
GPT-5
SELF-HELP
Flagshipmode
Reinforcementlearningteache
AImodeltoimproveitsell
DeepseekR1
OpenClaw
EXFOLIATE!
EXFOLIATE!
Claude
Sonnet4.5

### 第 3 页

Latest Landscape of Large Language Models
ChatGPT moment

【图片说明】散点图：Latest Landscape of Large Language Models，横轴为发布年份 p~2022 至 2026，纵轴为 MMLU 分数，按厂商着色（Anthropic 橙、OpenAI 绿、Google 蓝、Meta 紫、Mistral 等），图中标注 ChatGPT moment、GPT-5.2、Claude 4.5 Sonnet、Gemini 3 Pro、Qwen3、Kimi K2 等模型名，显示一年内分数快速跃升。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
anthropic
chinese
google
meta
mistral
openAl
other
XAI
search...
showonly:all
MMLU
KimiK2Thinking
Claude3.5Sonnet
GPTo1
n3-1
89.8=humanexpert
GPT1
DeepSeek-R1
GPT-Lama3.1405B
ClaudeOpus4
Erie4.0
Grok-2en2.5
DNovaPro*'3
Qwen3-Next
Grok:4.1Large3
GPT-4CIassic
Claude
Sonnet
MistralMedium3
Claude2.1
Nemotron-4-340B
4Maverick
Deepseek²v3.2
U-PaLM
Claude2Yi-34B
GeminiZ.uPio
KimiK2.5
Falcon180B
DBRX
Gemini2.0
△70+IDEAL
ChatGPT·（gpt-3.5-turbo)
Titan
phi-3-mini
Gemini-1.5
Claude4.0Sonne
LLaMA-65B
Llama2
PixtraT-126
Chinchilla
NeMo
Emie3.5
Llama3.23B
Grok4
Skywork-13B
RakutenAl-7B
Gopher
·Granite
Minitron-4B
?Nemotron-322B
Baichuan2
Pile-T5
OLMoE-1B-7B
Galactica
JetMoE-8B
Griffin
Atlas
GPT-3
+BLOOM
HLAT
UL220B
BloombergGPT
Command-R
Hawk
GPT-NeoX
RWKV-v5Eagle7B
Mistral7B
Rene
RoBERTa
Mamba
OrApple’On-DeviceJun24
AMD-Llama-135m
pre-2022
2022
2023
2024
2025
2026
DavidMcCandless,TomEvansPaulBarton
MMLU=benchmarkformeasuringLLMcapabilities
nformationisbeaytifylyJan2026
parametersundisclosed//source:Lihitect//data

### 第 4 页

What’s inside modern LLMs?
• Modern LLMs are massive statistical artifacts 
with specialized mathematical operations 
arranged in very particular ways.
Transformer 
Architecture
• Training the model encodes real-world knowledge 
in billions of parameters interspersed throughout 
the network.
Iteratively adjusting parameters is akin to a 
DJ twiddling knobs on a DJ mixer
Transformer network 3D visualizer:
 https://bbycroft.net/llm
Source: https://arxiv.org/pdf/1706.03762.pdf

【图片说明】左侧为 Transformer 架构框图（Embedding→Positional Encoding→多层 Nx 的 Multi-Head Attention/Add&Norm/Feed Forward→Linear→Softmax 输出），右侧为 3D 可视化渲染的 Transformer 模块堆栈图；下方文字把调参比作 DJ 扭旋钮，并配一张 GPU/机箱照片，注明来源 arxiv 1706.03762 与 bbycroft.net/llm。

【图片内文字OCR】
Output
Probabilities
Softmax
Linear
Add&Norm
Feed
Forward
Add&Norm
Add＆Norm
Multi-Head
Feed
Forward
Attention
Add&Norm
Add&Norm
Masked
Multi-Head
Multi-Head
Attention
Attention
Positional
Positiona
Encoding
Encoding
Input
Output
Embedding
Embedding
Inputs
Outputs
Sourcehttps://arxiv.org/pdf/1706.03762.pdi
https://bbycroft.net/IIR

### 第 5 页

An Example of a Web Dataset
15-trillion tokens, 44TB disk space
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

### 第 6 页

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

【图片说明】图示三格流程：一张发光蓝色球状网络图代表 Chunk of the Internet（几十TB文本）→ 箭头 → 机房内成排 GPU 机柜照片（数月训练、数十万GPU、耗资数百万美元）→ 箭头 → 一个标着 parameters.zip 的文件图标（有损、概率化的“互联网 zip 文件”，例 Llama 3.1 405B 2 万亿字节）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
parameters.zip
Chunkofthelnternet
lossy,probabilistio
“zipfileofthelnternet"
E.g..3.1405B:

### 第 7 页

“Internet Document Simulator”
“Vague recollection of Internet documents”
Prompt
Response
or completion

【图片说明】左右两块：左侧是 Llama-3.1-405B-BASE 的对话界面截图，Prompt 框输入 “Here's the top 10 landmarks to see in Beijing:”，Response 框输出长城/故宫/天坛/颐和园简介，顶部有 Demo/API 标签；右上是卡通插画（机器人与人物对话气泡）。底部标注 Prompt 与 Response or completion 的对应位置。

【图片内文字OCR】
iinternetDocument
Llama-3.1-405B-BASE
Demo
API
ZIP
parameters.zip
Here'sthetop10landmarkstoseeinBeijing:
TheGreatWallofChinaTheGreatWallisamust-seewheninBeijing.ltisoneoftheSevenWondersoftheWorldandistheonlyman-made
structurevisiblefromspace.TheGreatWallwasoriginallybuiltasafortificationtokeepouttheinvadingMongoltribes.Thewallspans
over8,000kilometersandisanincrediblefeatofengineering
TheForbiddenCityTheForbiddenCityisapalacecomplexinBeijingthatwashometotheemperorsoftheMingandQingdynasties.ltis
thelargestpalacecomplexintheworldandisaUNESCOWorldHeritageSite.TheForbiddenCityisamust-seeforanyoneinterestedin
Chinesehistoryandculture.
TheTempleofHeavenTheTempleofHeavenisacomplexofreligiousbuildingsinBeijingthatwasusedbytheemperorsoftheMingand
QingdynastiesforannualceremoniesofprayertoHeaven.TheTempleofHeavenisaUNESCOWorldHeritageSiteandisamust-seefor
anyoneinterestedinChinesereligionandculture
TheSummerPalaceTheSummerPalaceisacomplexofpalacesandgardensinBeijingthatwasusedasasummerresidencebythe
emperorsoftheQingdynasty.TheSummerPalaceisaUNESCOWorldHeritage
EntertexthereandAlwillhelpcompletethesentence

### 第 8 页

LLM Training Pipeline
Randomly Initialized 
Transformer network
•
Trained on a massive corpus of Internet documents
•
Learns general language patterns (e.g., grammar, semantics, 
knowledge)
•
Supervised learning; Usually a single large-scale of training
Pretraining
Base Model
•
Fine-tuned on curated conversation data with human
-written prompts 
and responses
•
Learn to follow instructions and produce contextually appropriate 
answers
•
Supervised Learning; Often a one-time effort
Supervised Fine-
tuning
LLM Assistant
Reinforcement Learning
•
Optimized using reward signals (e.g., derived from human feedback)
•
Align outputs with nuanced human preferences, style, and ethical 
considerations
•
Reinforcement Learning; Can be iteratively refined with ongoing 
feedback
Human-aligned LLM
Fine-tuning
Assistant

### 第 9 页

Doing Next-word Prediction At the Core
• Use supervised learning to repeatedly predict the next word (known as 
language modeling)
As the proctor started the clock, the students opened their exams.
Output (B)
Input (A)
As the proctor started the clock, the
students
As the proctor started the clock, the students
opened
As the proctor started the clock, the students opened
their
As the proctor started the clock, the students opened their
exams

### 第 10 页

AI Model Performance In the Past 5 Years
(%)
Source: Plot created by Jason Wei

【图片说明】折线图：AI Model Performance In the Past 5 Years，横轴 2020–2025 年，纵轴 Accuracy (%)，7 条彩色曲线对应 TriviaQA、MMLU(大学各学科)、GSM8K(小学数学)、GPQA(研究生级STEM)、MATH(竞赛数学)、SWE-bench(软件工程)、Humanity's last exam，显示各基准在 2022–2025 间陡升。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
ALModelPerformance
WORLDCLASSINASIA
100
Trivia
questions
（TriviaQA）
Various
exams
（MMLU）
Graduate-leve
Accuracy
STEM
L(GPQA）
Grade-school
Prestigiousmath
math
（GSM8K）
exam
（AIME）
Competition
SWE
tasks
（SWE
“Humanity's
math
（MATH）
benchverified）
lastexam
2022
2023
2024
2020
2021
2025

### 第 11 页

AI Investing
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
Each model is given $10,000 
of real money, in real markets, 
with identical prompts and input 
data.
Source: https://nof1.ai/
See more AI trading competitions: 
https://rockalpha.rockflow.ai/

【图片说明】上半为 n0f1.ai 的 AI 交易竞赛实时面板截图：顶部币价条（BTC/ETH/SOL/BNB/DOGE/XRP/OTHER），中部多模型资产净值曲线（GPT5、CLAUDE SONNET、GEMINI 2.5、GROK 4、DEEPSEEK CHAT、QWEN 3 MAX），下方排名表列出各模型当前资产额；左下文字说明每位选手获 1 万美元真实资金、相同提示词。

【图片内文字OCR】
BTC
ETH
=SOL
BNB
DDOGE
XXRP
HIGHEST
$16,573.96
Allnvesting
$111,099.50
$3,954.65
$191.39
$1,122.75
$o.1964
$2.44
TOTALACCOUNTVALUE
ALL
72H
$18,000
$16,573.96
$16,000
$14,000
$13,296.58
$12,000
$8,989.96
$8,000
EachmodelisgivenS10，,000
$6,000
$4,000
$3,584.13
$2,682.66
$2,000
Source:https://nofl.ail
nofi.ai
Oct1806:00
Oct1904:29
Oct2002:59Oct2101:28
Oct2123:57
Oct2222:27
Oct2320:56
Oct2419:26
SeemoreAltradingcompetitions
https://rockalpha.rockflow.ail
CLAUDESONNET
QGROK4
DEEPSEEKCHAT
BBTCBUY&HOLD
$2,682.66
$8,646.86
$16,573.96
$10,397.68
$8,989.96
$3,584.13
$13,296.58

### 第 12 页

The Rise of Agentic AI

【图片说明】新闻/社交截图拼贴：上方深色卡片是 Demis Hassabis 关于 Gemini 2.0 发布的推文、右侧 Sam Altman 关于 AGI 的长段引文、下方两块分别为 “AI Agents Hackathon” 活动海报与一篇 Building effective agents 文章截图（含划线标注段落）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
DemisHassabis
@demishassabis
Altman
Sam
ThrilledtokickofftheGemini2.0erawithGemini2.0Flash，anupdateto
ourworkhorsemodelthatoutperformseven1.5Proattwicethespeed.lt
hasreallygreatmultilingualskills,andcannativelycalltoolsieGoogle
Search.It'sthefirstreleaseintheGemini2.0familyofmodels,withmore
WearenowconfidentweknowhowtobuildAGlaswehave
tocomesoon.
traditionallyunderstoodit.Webelievethat
in2025.wemayseethe
Thisisreallyjustthebeginning
2025willbetheyearofAlagentsand
firstAlagents
s“jointheworkforce”
andmateriaLly
changetheoutput
Wecontinuetobelievethatiterativelyputtinggreat
Gemini2.0willbethegenerationofmodelsthatunderpinouragent-
ofcompanies
basedwork.We’resh
inthehandsofpeopleleadstogreatbroadlydistributed
AIAgentsHack
cathon2025
Flash'snewcapabiliti
OH-rVIN
mes.
forauniversalAlassi
Microsoft
futureofhuman-ager
ANTHROPIC
anAl-poweredcode
AIAgentsHackathon
Buildingeffective
April8-April30，2025
We'realsosharingaf
agents
navigatevideogames
Alagentshavebeenmakingsignificantstridesintheircapabilitiesdrivenby
breakthroughsinAI，
advancementsinartificialintelligencetechnologies.Withafocusonenhancing
Buildnnovateaand#Hacktogethe!
theirutilitycompaniesandresearchersarecontinuouslyexploringwaystoimprove
theseintelligentsystems
By2025.itisexpectedthatAlagentswilldemonstrate
2025istheyearotAlagents
startingout.thisFREEthree-weekvirtualhackathonisvourchancetodiuedeepintoAlagentdevelooment
Butwhatexactlyisanagentandhowcanyoubuildone?Whetheryoureaseasoneddeveloperorjus
substantialimprovementsincludingbettertoolusagenhancedcontextual
understanding，improvedcodingassistanceandstrengthenedsafetymeasure
Learnfrom20+experl-ledsessionsstreamedllveonYouTube.coveringtopframewarkslikeSemanticKemelAutogen.thenew
AzureAlAqentsSDKandtheMicrosoft365AgentsSDK
highlightedbyAnthropic'schiefscientistJaredKaplan

### 第 13 页

Empowering LLMs with the Agent Framework
An agent can use tools, 
pursue goals, and 
complete multi-step 
tasks on behalf of a user.
Web search
Use tools
Code executor
Other AI models
LLM
Reasoning & Planning
Toolset
Return 
results
...
LLM-based Agent System

### 第 14 页

Knowledge Cutoff
• An LLM’s knowledge cutoff refers to the most recent point in time when the model’s training data was 
last updated; It serves as a proxy for the model’s knowledge about the world.

【图片说明】两块截图：左侧是 GPT-5.4 模型详情页（推理/速度/价格/输入输出能力条形评分、知识截止日期 2025年8月31日），右侧是 ChatGPT 对话窗口，用户问 What is your knowledge cutoff date?，回答 My knowledge cutoff is August 2025。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Lastupdated;ltservesasaproxyforthemodel'sknowledgeabouttheworld.
ChatGPT<
Share
GPT-5.4
Default
Compare
Bestintelligenceatscaleforagentic,coding，and
TryinPlayground
professionalworkflows
Whatisyourknowledgecutoffdate?
SPEED
PRICE
INPUT
REASONING
OUTPUT
MyknowledgecutoffisAugust2025.
$2.5·$15
Highest
Medium
Input：Output
Text,image
Text
GPT-5.4isourfrontiermodelforcomplexprofessionalwork.
☆1050000contextwindow
Learnmoreinourlatestmodelguide.Reasoning.efort
supports:none（default)，low,mediumhighandxhigh
128，000maxoutput
tokens
Aug31,2025knowledge
Reasoningtokensupport

### 第 15 页

LLMs Can Hallucinate
• Data sources llama 3 was trained on only contain 
knowledge until the end of 2023.
It may generate factually 
incorrect content, a 
phenomenon called 
hallucination.

【图片说明】左侧是 Llama-3.1-405B 的网页 Demo 截图，输出一段关于 2024 美国总统选举的文字（把特朗普与拜登信息混淆、出现错误细节）；右侧是 2024 United States presidential election 维基/新闻页截图，配有 Trump、Harris 两张头像与选票统计表。

【图片内文字OCR】
PresidentialelectionswereheldintheUnited
2024UnitedStatespresidentialelection
StatesonNovember5,2024.[TheRepublican
Party'sticket-DonaldTrump,whowasthe45th
presidentoftheUnitedStatesfrom2017to2021，
2020
November5，2024]
2028
andJDVance,thejuniorU.S.senatorfromOhio
538membersoftheElectoralCollege
defeatedtheDemocraticParty'sticket-Kamala
270electoralvotesneededtowin
Harris，theincumbentU.S.vicepresident,andTim
Opinionpolls
Walz,the41stgovernorofMinnesota[4]7
Turnout
63.9%(V2.7pp)[1]
Theincumbentpresident,JoeBidenofthe
DemocraticParty，initiallyranforre-electionasthe
party'spresumptivenomineeL8]9]However，
Biden'sperformanceintheJune2024presidential
debateintensifiedconcernsabouthisageand
health，leadingtocallswithinhispartyforhimto
leavetherace.[10]Afterinitiallydecliningto
Nominee
DonaldTrump
KamalaHarris
龄Llama-3.1-405B-BASE
Demo
API
Party
Republican
Democratic
Homestate
Florida
California
Runningmate
JDVance
TimWalz
Electoralvote
312
226
PresidentialelectionswereheldintheUnitedStatesonNovember5,2024.3]TheRepublicanParty'sticket-DonaldTrump,whowasthe
45thpresidentoftheUnitedStatesfrom2017to2021,
andRonDeSantis,the46thgovernorofFloridafrom2019to2023-defeatedtheDemocraticParty'sticketofincumbentpresidentJoe
BidenandvicepresidentKamalaHarris,aswellastheLibertarianParty'sticketofJoeExoticandJohnMcAfee.Trumpbecamethefirst
presidentsinceGroverClevelandin1892towinasecondnon-consecutiveterm，andthefirstRepublicansinceBenjaminHarrisonin1888to
wintheelectoralvotewhilelosingthepopularvote.TrumpalsobecamethefirstRepublicansinceRonaldReaganin1984towinover400
electoralvotes.Presidentialelectionresultsmap.ReddenotesstateswonbyTrump/DeSantis,bluedenotesthosewonbyBiden/Harris,and
lightbluedenotesthefaithlesselector'svoteinWashington,D.c.Numbersindicateelectoralvotesallottedtothewinnerofeachstate.Biden
securedtheDemocraticnominationwithoutanyseriousoppositionwhileTrumpnarrowlydefeatedRonDeSantisinthe2024Republican
primariesthatwereheldfromFebruarytoJune.Bidenranonacampaignofsocialliberalismandprogressivism,promotinghis
accomplishmentsinhisfirstterm,suchashishandlingoftheCOVID-19pandemicandhispassageoftheAmericanRescuePlan.Trumprar
onaconservative
EntertexthereandAlwillhelpcompletethesentence

### 第 16 页

Tool Use — Web Search
User prompt, e.g.,
“Who is the current U.S.
Final answer
president?”
Search query
LLM
Internet 
search tool
Search results
User prompt + Search results
...

【图片说明】左侧是 ChatGPT 网页搜索功能的界面截图（右上角 “Search” 开关、搜索结果卡片），右侧为示意图：用户提问 Who is the current U.S. president? → LLM 生成搜索词 → Internet 搜索工具返回 Search results → 结果与问题一起回填 LLM → 输出最终答案。

【图片内文字OCR】
ChatGPT
WhoisthecurrentU.S.president
ToolUseIWeb
Askanything
Thinking
ChatGPTcanmakemistakes.Checkimportantinfo.SeeCookiePreferences

### 第 17 页

Tool Use — Code Executor
User prompt, e.g., 
“Count how many dots this
Final answer
string has: …”
LLM
Program
Code Executor
result

【图片说明】左侧是 ChatGPT 4o 代码执行器截图（Analyzed 面板里显示 python 代码与输出 “The string has 55 dots.”），右侧同款示意图：问题 “Count how many dots this string has…” → LLM 调用 Code Executor → 返回 Program result → 生成 Final answer。

【图片内文字OCR】
ToolUseICode
ChatGPT40
，Share
Counthowmanydotsthisstringhas
Analyzed>
python
Alwaysshowdetails
也Copy
#Givenstringofdots
dot_string=-
#Countthenumberofdots
dot_count=dot_string.count(.·）
dot_count
Thestringhas55dots.?

### 第 18 页

LLMs Act Like Autonomous Agents
1.
Thought: Do I need to use a tool? 
2.
Action: Tool name I want to use
3.
Action Input: The input of the tool. 
4.
Observation: The results from the tool.
Web search
“Who is the current
U.S. president?”
Use tools
Code executor
Other AI models
Return 
results
“Donald Trump”
LLM
Reasoning & Planning
Toolset
...
LLM-based Agent System
• Offload specialized tasks (e.g., Web queries, Python
-based calculations, etc.) to dedicated tools.
• LLMs focus on higher-level planning and synthesis.

### 第 19 页

LLMs can break down complex tasks to 
subgoals and solve them step by step
User prompt
Thought: I need to find the current market capitalization of Apple, Nvidia, and Microsoft to 
understand how much it would cost to buy all of them.
“If I have 7 trillion 
dollars today, can I
Action: use search tool with the query "current market capitalization of Apple, Nvidia, and 
Microsoft"
buy Apple, Nvidia,
and Microsoft? If
Observation: "Nvidia's market cap stood at $1.832 trillion, while Alphabet's was at $1.814 trillion, 
bringing Nvidia behind just Microsoft (MSFT) at $3.015 trillion and Apple (AAPL) at $2.836 trillion."
not, how much 
more money do I
need?”
Thought: Now that I have the market cap for all companies, let's add them together and see if $7 
trillion is enough.
Action: use code tool to add up 1.832 trillion, 3.015 trillion, and 2.836 trillion
Observation: 7683000000000
Thought: The amount of money needed in addition to the $7 trillion is $683 billion.
Action: finish and output "You need an additional $683 billion to be able to buy Apple, Nvidia, and 
Microsoft."

### 第 20 页

LLM agents transformed various applications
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
Code generation
Cursor, GitHub Copilot, Devin, Google Jules…
Computer use
Anthropic Claude, Google Jarvis, OpenAI Operator
Personal assistant
Google Astra, OpenAI GPT-4o,…
Robotics
Figure AI, Tesla Optimus, NVIDIA GR00T…

【图片说明】四个应用截图/照片网格：Code generation（IDE 里的 Cursor/GitHub Copilot 界面）、Computer use（终端与桌面自动操作界面）、Personal assistant（手持手机拍照识别的照片）、Robotics（机械臂作业的黑白照片），每张下方标注代表产品（Cursor, GitHub Copilot / Anthropic Claude, OpenAI Operator / Google Astra / Figure AI, Tesla Optimus / NVIDIA GROOT 等）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
0oum
AnthropicClaude,GoogleJarvis,OpenAlOperator
GoogleAstra,OpenAIGPT-40..
FigureAI,TeslaOptimus,NVIDIAGROOT..

### 第 21 页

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

【图片说明】TradingAgents 多智能体框架图：左侧为 Slack、X、Reddit、Bloomberg、Yahoo、新闻、SEC 等信息源图标，中部为 Bullish/Bearish 研究员、Trader、Risk/Portfolio Manager 等角色卡与讨论环，右侧为 Execution 模块；下方表格列出 Analyst Team、Research Team、Trader、Risk Management Team、Fund Manager 五类角色的分工；页脚给出 YouTube 演示链接。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
CLASSINASIA
RiskManagementTeam
yahoo！
BuyEvidence
Market
Agqressive
Bullish
Neutral
reddit
RHD
Conservative
Social
Manager
Media
Discussion
reddit
Transaction
Bloomberg
Trader
Proposal
Decision
News
FinHub
REUTERS
OpenAlotDeepThinking
Bearish
SellEvidence
AnalystGathersmarketkeypoints
Comparry
Financlal
Insider
raderPoooo
stradingstrateoy
Execution
mentals
Funda-
Profie
History
Transactions
ResearcherTeam
Overview
Team
BiskTeam:ManacB
Manager：Author
ctione
AnalystsTeam
Fouranalystsconcurrentlygatherrelevantmarketinformation
ResearchTeam
Theteamdiscussesandevaluatesthecollecteddata
Trader
Basedontheresearchersanalysis,thetradermakesthetradingdecision
RiskManagementTeam
Theteamassessesthedecisionagainstmarketconditionstomitigaterisks
FundManager
Thefundmanagerapprovesandexecutesthetrade.
Demo:https://www.youtube.com/watch?v=90gr5lwjlho

### 第 22 页

Why Take This Course?
• Gain an in-depth understanding of where AI excels and where it falls short
• Boost your productivity — Master deep learning and AI tools to become
 10x 
professionals
• Drive business innovation — Leverage AI to deliver next-generation products and help 
shape the future of business

### 第 23 页

Details, Details…
• Textbook: No required one
• Components of the final grade:
• Lab submissions: 10%
• 3 assignments: 15% each
• A paper-based open-note exam: 45%

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
Details,Deails..
WORLDCLASSINASIA

### 第 24 页

Prerequisites

【图片说明】课程先修要求页：灰色标题条 Prerequisites 下列出微积分与线性代数（Math 53/54）、概率统计（CS70/Stat 134）、机器学习（CS189，建议）、编程（CS61B，作业主要用 Python）；右下角为 UC Berkeley 校徽。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Knowledgeofcalculusandlinearalgebra,Math53/54orequivalent
·ProbabilityandStatistics,CS70orStat134.CS70isbareminimum
preparation，astatcourseisbetter
·MachineLearning:CS189,stronglyencouragedbutnotrequired.
Berkeley
·Programming,CS61Borequivalent.Assignmentswillmostlyuse
Python.
UNIVERSTYOFCALIFORNIA

### 第 25 页

Disclaimer!
• We have referred to the following resources in this course:

【图片说明】免责声明页：说明课程参考了下列资源，下方排列剑桥、斯坦福、UC Berkeley Haas、卡内基梅隆、DeepLearning.AI、MIT、Hugging Face 的校徽/logo。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Carnegie
Mellon
Berkeley
University
UNIVERSITYOFCALIFORNIA
ELUT
1891
EVO
ARBOR
X·MX
Hugging
Face
DeepLearning·Al

---

## Topic 10 - RNNs & LM.pdf（共 38 页）


### 第 1 页

ISOM 4030
Deep Learning for 
Business Applications
Topic 10 Language Modeling &
Recurrent Neural Networks

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 10 Language Modeling & Recurrent Neural Networks。

【图片内文字OCR】
LanguageN

### 第 2 页

Sequences in the Wild
Audio

【图片说明】Sequences in the Wild 标题下一页单一幅长条形蓝色音频波形图，图下标注 Audio，表示声音是随时间展开的序列数据。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 3 页

Sequences in the Wild
ISOM 4030
Deep Learning for Business Applications
Characters: I S O M 4 0 3 0
Words: deep learning for business applications

【图片说明】同一标题页展示文本序列的两级切分：Characters: I S O M 4 0 3 0（逐字符），Words: deep learning for business applications（逐词）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 4 页

Applications
• Time series forecasting
• Video analytics
• Language modeling
• Machine translation
“What a beautiful day today!”
今天多么美好的一天
• Speech recognition 
“Today, let’s start learning about RNN…”

【图片说明】Applications 页右侧为拼贴图：绿色调的股票K线与宏观数据看板（Time series forecasting）、超市/仓库监控画面（Video analytics）、英文句子与中文译文对照（Machine translation）、手机聊天与语音波形（Speech recognition）。

【图片内文字OCR】
8.42714
31.246.04
24:413.84
26.275.30
30.463.58
101-12
183.18
(+27078）
（-2187）
（+7.62）
（+1501）
1am
4am
7am
10am
1pm
333.20
342.71
137104
60.44
60.30
Tue
（+2.85）
（60|01）
（-55.90）
（021
2419
Sun
Mon
Wed
Thu
（+2020）
35:38
511.22
59871
685.65
203
（+45×49）
-7.74）
29°26°
32°23°
30°23°
29°23°
16729
154.12
39313
29°26°
937.99
233.88
142.09
（784）
（-5722）
十75.07）
63955
97.55
1.5年
133
33:13
10297
171.57
8.57）
（+18，08）
（76.72
435.03）
75.41
132.89
220.1g
93.52
（+76.22）
383
16.79
(-57.53）
（-19.36）
150.028.94
156.015.25
684.54
143.653.64
（+4:44）
（+3.99
206
（+0.68）
7412
50.44
726.98
Tuuuhomitmawconcern
Machinetranslatior

### 第 5 页

We use Language Models every day!

【图片说明】We use Language Models every day! 页展示日常场景截图：手机输入法下一词预测（safe / airport / office）、Google 搜索自动补全下拉列表（what is the weather…）、以及印有 GPT-5 字样的手机与红色 K 线背景图。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Google
whatisthel
whatistheweather
Illmeetyouatthe
whatisthemeaningoflife
whatisthedarkweb
cafe
airport
office
whatisthexfl
whatisthedoomsdayclock
whatistheweathertoday
whatistheketodiet
whatistheamericandream
whatisthespeedoflight
whatisthebillofrights
SOpenAI
GPT-5
GoogleSearch
I'mFeelingLucky
123
eooalo2o
L.WLoojuarnck入
123

### 第 6 页

Motivation from Language Modeling
• Language Modeling is the task of predicting what word comes next.
books
… the students opened their ____
minds
laptops
exams
opened
their
students
the
?
...

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 7 页

Computing A Probability Distribution of 
the Next Word
...
books
minds
The most likely 
next word
… the students opened their ____
laptops
exams
...
We want to compute 
a probability distribution of the next word
 , i.e., P(xt+1 | xt, …, x1) 
over a vocabulary (|𝒱| represents the vocabulary size).

### 第 8 页

Modeling Long-Term Dependencies
...
books
As the proctor started the clock,
minds
… the students opened their ____
laptops
exams
...
We need information from the 
distant past to accurately predict the correct word.

### 第 9 页

Capturing Differences in Sequence Order
A man eats a small dinosaur
vs.
A small dinosaur eats a man
We needs to take into account 
temporal relations among the context words.

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 10 页

Neurons with Recurrence
unroll the network through time
Recurrent Neural Network
ŷt
ŷ1
ŷ2
ŷ3
ŷT
hT-1
h0
h1
h3
…
h2
Input layer
Hidden layer
Output layer
xt
x1
x2
x3
xT
ŷt = f ( xt , ht-1 )
Output
Input Past memory
ht captures and retains the sequence’s historical information up to the current time step.

### 第 11 页

“Vanilla” RNN Cell
ht-1
ht
• The hidden state ht is updated at each time step as a sequence is 
processed:
Whh
ht = tanh(Whh ht-1 + Whx xt + bh )
Whx
• Whh , Whx , and bh are parameters shared across time steps.
…
xt
ŷt-1
ŷt
ŷt+1
tanh
ht−1
tanh
ht
tanh
ht+1
xt-1
xt
xt+1
tf.keras.layers.SimpleRNN

### 第 12 页

Making a Prediction at Each Time Step
ŷt
…
• The hidden state ht is passed to the output layer to compute 
ŷt as:
ht
ht+1
Wyh
ŷt = softmax(Wyh ht + by )
• Wyh and by are also shared across time steps.
…
xt+1
ŷt-1
ŷt
ŷt+1
tanh
ht−1
tanh
ht
tanh
ht+1
xt-1
xt
xt+1

### 第 13 页

Concept Check
ŷt
…
• What’s the total number of parameters (including bias 
terms) if the input dimension is 16, the hidden layer has 
3 units, and the output layer has 
10 units?
ht
ht+1
…
xt+1

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
yKt)

### 第 14 页

Concept Check
ht-1
ht
• What’s the total number of parameters (including bias 
terms) if the input dimension is 16, the hidden layer has 
3 units, and the output layer has 
10 units?
Whh
Whx
…
xt
16 + 3 × 3 + 3 = 60

### 第 15 页

Concept Check
ŷt
…
• What’s the total number of parameters (including bias 
terms) if the input dimension is 16, the hidden layer has 
3 units, and the output layer has 
10 units?
ht
ht+1
Wyh
…
xt+1
3 × 10 + 10 = 40

### 第 16 页

Implementation in Keras
m, T, size of each output vector
Dense
ŷt
ŷt
ŷt+1
ht−1
SimpleRNN
tanh
tanh
ht
tanh
ht+1
xt-1
xt
xt+1
m, T, size of each input vector
dimension of the hidden state
Sequential([...,
SimpleRNN( units ),
, return_sequences=True ),
The number of time steps is not 
part of model specification.
Instead, it is inferred from the 
dimensionality of the input data
Dense( units , activation='softmax' )])
dimension of the output vector

### 第 17 页

Turning Raw Text to Numerical Inputs
Neural networks cannot
interpret words
numerical inputs
0
Neural networks require
.2
deep
learning
0
1
.05
.15
0
.1
“The cat sat on the mat.”
0
.5
cat
the 
cat 
sat 
on 
mat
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
the = [1, 0, 0, 0, 0] 
cat = [0, 1, 0, 0, 0] 
sat = [0, 0, 1, 0, 0] 
on = [0, 0, 0, 1, 0] 
mat = [0, 0, 0, 0, 1]
Not quite!
the
on
sat
mat
1. Vocabulary of size |𝒱|: 
Corpus of |𝒱| words
2. Indexing: Word to index
3. One-hot encoding:
Index to fixed-sized vector (size |𝒱|)

### 第 18 页

Geometric Meanings of One
-hot Vectors
z
z
ﬁre
student
fox
[0, 0, 1]
internet
exam
0
[1, 0, 0]
0
x
x
[0, 1, 0]
computer
One-hot vectors:
Dense vectors:
y
•
Perpendicular to and thereby 
independent of each other
y
•
The more similar two words, the closer 
they are in the vector space

### 第 19 页

Cosine Similarity
z
ﬁre
student
fox
cosine_similarity u, v =
u ∙v
u
v = cos 𝜃
u
exam
0
•
𝜃 is the angle between u and v.
internet
v
𝜃
•
Its cosine measures similarity of u and v.
x
computer
y

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Ofire
Ofox
Ilullllvll
COSA
日istheanglebetweenuandv.

### 第 20 页

Word Embeddings
man
0.6
-0.1
0.8
1
-0.1 -0.9 -0.7
• All words and their meanings live in a high-
dimensional continuous semantic space.
woman
0.7
0.1
0.9
-1
0.1
-0.5 -0.4
• Each dimension in this space represents some 
aspect of word meanings.
king
0.5
0.7
0.7
0.9
0.9
-0.7 -0.6
• Concepts and words that mean similar things should 
live close to each other in this space.
queen
0.8
0.6
0.8
-0.9
0.8
-0.5 -0.9
• Word embeddings is just dense vectors for 
representing words.

### 第 21 页

Encoding Language for a Neural Network
numerical inputs
0.1
Neural networks require
.2
0.8
.05
.15
0.6
.1
“The cat sat on the mat.”
.5
cat
the
⟶
1
on
mat
the
on
cat
sat
⟶
⟶
2
3
the
cat
sat
mat
on
mat
⟶
⟶
4
5
sat
1. Vocabulary: Corpus of words
2. Indexing: Word to index
3. Embedding:
Index to fixed-sized dense vector

### 第 22 页

Word Embeddings in Action
ŷ1
ŷ2
ŷ3
ŷ4
ŷ5
ŷ6
• Turns positive integers (indices) into lower-dimensional 
dense vectors, which can be learned directly fromdata.
h0
• Can be thought of as a “lookup table”, whose value can be 
learned as part of model training.
1.0
0.2
1.0
1.0
1.0
0.0
Embedding
0.5
1.0
0.5
0.2
0.5
0.5
the
cat
2
1
0.2
1.0
0.0
1.0
0.5
0.0
0.0
0.0
0.4
0.0
0.0
1.0
mat
3
0.0
0.5
1.0
Index
1 2 5 4 1 3
Vector lookup
on
4
1.0
0.2
0.0
Word-index mapping
sat
5
1.0
0.5
0.4
Input
the cat sat on the mat
lookup table
tf.keras.layers.Embedding

### 第 23 页

Implementation in Keras: Embedding
m, T, size of each output vector
Dense
ŷt-1
ŷt
ŷt+1
ht−1
SimpleRNN
tanh
tanh
ht
tanh
ht+1
Embedding
m, T, 100
et-1
et
et+1
xt-1
xt
xt+1
Vocabulary size
m, T
Sequential([Embedding( 10000 , 100 ),
size of each word vector
Each x is a word index
SimpleRNN( units
Dense( units , activation='softmax' )])
, return_sequences=True ),

### 第 24 页

Using Pretrained Word Vectors
• In addition to learning word vectors from scratch, 
we 
can also use pretrained word vectors (e.g., GloVe, 
Word2Vec, ect.)
tf.keras.layers.Embedding
Embedding(input_dim, output_dim,
• An instance of transfer learning in action
embeddings_initializer='uniform',
 mask_zero=False, ...)
freeze pretrained vectors
• Reduce substantially the number 
of parameters to be estimated
pretrained_lookup_table = ... # load pretrained vectors as a matrix
• Caution: Ensure the prior 
knowledge is indeed applicable in 
the new context.
Sequential([Embedding(10000, 100, 
 
initializers.Constant(pretrained_lookup_table),
 trainable=False ),
 SimpleRNN(64, return_sequences=True),
 ... ])

### 第 25 页

GloVe Visualizations
Source: https://nlp.stanford.edu/projects/glove/

【图片说明】GloVe Visualizations 页：二维散点图展示词向量，可见 king–queen–man–woman、niece–aunt、brother–uncle、duchess–countess、emperor–empress 等词聚成平行族，对角线用虚线连出类比关系（性别向量）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
·heiress
niece
countess
·aunt
duchess
sister
empress
madam
heir
nephew
：woman
uncle
ear
queen
brother
duke
emperor
sir
man
king

### 第 26 页

Embedding Projector: 
https://projector.tensorflow.org/
GloVe Visualizations
Semantic analogies
Syntactic analogies

【图片说明】两张 GloVe 散点图：左幅 Semantic analogies（Capital–Country、City–State、Currency 等语义类比族），右幅 Syntactic analogies（slow–slower–slowest、short–shorter–shortest、loud–louder–loudest 等比较级/最高级类比），点间用虚线箭头连接。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
slowes
0.6H
slower
·shortest
Caterpillar
Chrysler·
shorter
0.4H
United·
slow
Oberhelman
Marchionne
short
Exxon
Smisek
Wal-Mart
-McMillon
illerson
Citigroup·
IBM·
Corbat
Rometty
-0.2F
stronger
strongest
Viacom
.Dauman
McAdam
louder
loudest
Colac
strong
loud
Clearer
Verizon
·clearest
Vodatone
softer
softest
clear
darker
soft
darkes
dark·

### 第 27 页

Implementation in Keras: 
Tokenization & Word
-index Mapping
corpus = ['The cat sat on the mat.',
tf.keras.layers.TextVectorization
'A cat is riding on a skateboard.',
 'My cat is fat.']
layer = layers.TextVectorization()
# build a vocabulary before training using .adapt()
layer.adapt(corpus)
layer.get_vocabulary()
TextVectorization(
max_tokens=None, 
 standardize='lower_and_strip_punctuation',
 split='whitespace', output_mode='int', 
 output_sequence_length=None,
 vocabulary=None, ragged=False, ...)
['', '[UNK]', 'cat', 'the', 'on', 'is', 'a', 
 'skateboard', 'sat', 'riding', 'my', 'mat', 'fat']
# convert words to indices
layer(corpus)
By default, pad any short sentences to the 
length of the maximum example in a batch
<tf.Tensor: shape=(3, 7), dtype=int64, numpy=
array([[ 3, 2, 8, 4, 3, 11, 0],
[ 6, 2, 5, 9, 4, 6, 7],
 [10, 2, 5, 12, 0, 0, 0]])>

### 第 28 页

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

### 第 29 页

How to Train an RNN Language Model?
• Get a big corpus of text, divide it into sentences (or documents), and further tokenize each sentence
• Truncate or pad all sequences in a batch to have the same length (e.g., all have T steps).
• Suffix an <end> token to each training sequence to help the model learn when to stop .
• This is to facilitate GPU operations on a batch.
• Feed into RNN-LM; Compute output distribution for every time step t.
• I.e., predict probability distribution of every word, given words so far
• Calculate the cross-entropy loss at each time step t: JtW = σk=1
|𝒱| −yktlog ŷkt

### 第 30 页

What does a one-step loss calculate?
|𝒱|
෍
k=1
−yktlog ŷkt
ytis the one-hot vector of the true label, 
e.g., exams, at time step t.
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
exams
The index of its 1 entry is determined by 
exams ’s position in the vocabulary 𝒱.
laptops
books
minds
ŷt
ŷt
…
…
…
…
…
ŷtis the softmax activated output, 
representing the model’s predicted 
distribution over |𝒱| possible outcomes 
at time step t.
…
…
…
…
…
ht
ht-1
𝒱 also includes all special tokens.
et

### 第 31 页

Training an RNN Language Model
Multi-step loss for one example
5
Jt
J1
J2
J3
J4
J5
+ 
+ 
+ +
= 1
5 ෍
t=1
students
opened
their
True next word
exams
<end>
ŷ1
ŷ2
ŷ3
ŷ4
ŷ4
…
h1
h2
h3
h4
h0
“Teacher forcing”:
use ground truth as input
e1
e2
e3
e4
e4
the
students
opened
their
exams

### 第 32 页

Training an RNN Language Model
Multi-step loss for one example
+ 
+ 
+
J1
J3
J4
J2
= 1
4
Jt
4 ෍
t=1
True next word
learning
is
fun
<end>
<pad>
ŷ1
ŷ2
ŷ3
ŷ4
ŷ4
…
h1
h2
h3
h4
h0
The number of loss terms 
can vary across examples
e1
e2
e3
e4
e4
deep
learning
is
fun
<pad>

### 第 33 页

Training an RNN Language Model
• The cross-entropy loss for a sequences of length T is:
J W = 1
T
|𝒱|
T ෍
t=1
෍
k=1
−yktlog ŷkt
• Computing loss and gradients across entire corpus is too expensive!
• Minibatch gradient descent: Compute gradients and update weights based on a batch of 
sequences of length T

### 第 34 页

Prediction: Generating Text
students
instructor
students
sample
…
…
Recall:
ŷt is a predicted probability 
distribution over all words in 
vocabulary
ŷ1
Sample from the output distribution 
instead of deterministically picking 
the most likely next word
h0
This way, we can have some variations 
across different rounds of prediction.
e1
the

### 第 35 页

Prediction: Generating Text
students
opened
their
exams
Recall:
ŷt is a predicted probability 
distribution over all words in 
vocabulary
ŷ1
ŷ2
ŷ3
ŷ4
…
h0
h1
h2
h3
h4
Model output becomes next step’s input
e1
e2
e3
e4
their 
Repeat until <end> gets sampled
the
students
opened

### 第 36 页

Prediction: Generating Text
Instructor
explained
the
concepts
If “instructor” had been sampled at the 
1st time step, we could have ended up 
with a completely different sentence.
ŷ1
ŷ2
ŷ3
ŷ4
students
instructor
…
h1
h0
h2
h3
h4
…
…
e1
e2
e3
e4
the
instructor
explained
the
Language Modeling is one of the earliest and most fundamental forms of 
GenAI!

### 第 37 页

Original:
Temperature: Scaling Randomness (Optional)
z2
z1
softmax
p2
p1
⋮
⋮
• We can apply a temperature hyperparameter 
τ to the softmax function to rebalance p
zC
pC
• Lower the temperature τ < 1:
• Raise the temperature τ > 1:
• Less diverse output (probability is concentrated on top words)
• More diverse output (probability is spread around vocabulary)
With temperature:
z1
divide by τ
softmax
p1
z2
⋮
p2
⋮
zC
pC

【图片说明】Temperature 页有三组图：右上 Original 的 one-hot 概率柱状图配 softmax 盒式流程图；另一张柱状图展示 τ<1 时概率集中到最高词；下方 With temperature 一组四个小柱状图，对应 τ=0.3、τ=1、τ=3、τ=10 时概率分布由尖峰逐渐摊平。

### 第 38 页

Generating Text with an RNN Language Model
• We can train an RNN-LM on any kind of text, then generate text in that style.
• RNN-LM trained on Harry Potter:
Source: https://medium.com/deep
-writing/harry-potter-written-by-artificial-intelligence-8a9431803da6

【图片说明】文字生成示例页：左侧是戴眼镜的哈利·波特人物照片，右侧两段英文为 RNN-LM 在《哈利·波特》语料上训练后生成的续写文本（含 Sorry, Harry shouted, panicking… 等句子）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
“Sorry”Harryshouted,panicking“T'IlleavethosebroomsinLondon,are
they?”
“Noideal”saidNearlyHeadlessNickcastinglowclosebyCedric,carryingthe
lastbitoftreacleCharms,fromHarry'sshoulderandtoanswerhimthe
commonroompercheduponitfourarmsheldashiningknobfromwhenthe
spiderhadn'tfeltitseemedHereachedtheteamstoo.
Source:https://medium.com/deep-writing/harry-potter-written-hy-artificiaL-intelligence-8a9431803da6

---

## Topic 11 Gated RNNs & Bidirectional Multi-layer Sequence Models.pdf（共 21 页）


### 第 1 页

ISOM 4030
Deep Learning for 
Business Applications
Topic 11 Gated RNNs & 
Bidirectional/Multi - layer Sequence Models

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 11 Gated RNNs & Bidirectional/Multi-layer Sequence Models。

### 第 2 页

Limitations of Vanilla RNNs
• Recall: The goal of using an RNN is to enable propagating context information through far away 
time steps.
• Sadly, in practice, vanilla RNNs don’t seem to be able to learn 
long-term effects.
• E.g., “I grew up in France but now live in Hong Kong. I speak fluent French”
• The effective memory is about 7 time steps.
• Solution: Engineer the network architecture to 
add direct connections

### 第 3 页

A “Vanilla” RNN Cell vs. 
A Long Short-Term Memory Cell
• Idea: Add a shortcut connection (by including a cell state vector c), and use several conceptual gatesto
control what information is passed through it.
ht
ht
ct
ct-1
tanh
tanh
ht
ht-1
ht
σ
σ
tanh
σ
 ct 
Гi t
Гf t
Гot
xt
xt
• The LSTM architecture makes it easier to preserve information over many time steps and provides a 
direct way for gradient signals to flow uninterruptedly.

### 第 4 页

Forget Part (Optional)
• Forget gate Гf t : controls what is 
kept vs. forgotten from previous 
cell state
ct-1
ct
Гf t = σ( Wf ht−1
xt + bf)
tanh
σ
σ
tanh
σ
ht-1
ht
et
forget irrelevant parts of previous state

### 第 5 页

Update Part (Optional)
• Input gateГi t : controls what parts of the 
new cell content are written to cell
Гi t = σ( Wi ht−1
ct-1
ct
xt + bi)
tanh
• New cell content ct : this is the new 
content to be written to the cell
ct = tanh( Wc ht−1
xt + bc)
σ
σ
tanh
σ
ht-1
ht
• Cell state: erase (“forget”) some content 
from last cell state, and write (“input”) 
some new cell content
et
ct = Гf t ∘ ct-1 + Гi t ∘ ct
selectively update cell state values

### 第 6 页

Output Part (Optional)
• Output gateГo t : controls what 
parts of cell are output to hidden 
state
ct-1
ct
Гo t = σ( Wo ht−1
xt + bo)
tanh
• Hidden state: read (“output”) 
some content from the cell
σ
tanh
σ
σ
ht-1
ht
ht = Гo t ∘ tanh(ct)
et
output certain parts of cell state

### 第 7 页

Implementation in Keras
Dense
ŷt+1
ŷt
ŷt-1
ct-1
ct
ct+1
LSTM
tanh
tanh
tanh
σ
σ
tanh
σ
ht-1
ht
σ
σ
tanh
σ
ht+1
σ
σ
tanh
σ
Embedding
et-1
et
et+1
xt-1
xt
xt+1
tf.keras.layers.LSTM
Sequential([Embedding( 10000 , 100 ),
LSTM( units , return_sequences=True ),
Dense( units , activation='softmax' )])

### 第 8 页

LSTMs: Real-World Success
• LSTM provides an easier way for the model to learn long-distance dependencies.
• In practice, we get about 100 time steps rather than about 7.
• In 2013–2015, LSTMs started achieving state-of-the-art results
• Successful tasks: handwriting recognition, speech recognition, machine translation, 
parsing, image captioning, language models, etc.
• E.g., Apple’s QuickType (see Apple WWDC Keynote 2016
)
• Now, transformers have become dominant for many tasks.

### 第 9 页

Gated Recurrent Units (GRUs)
• A simplified version of the LSTM cell that 
performs just as well.
tf.keras.layers.GRU
ht
ht
• At each time step t, we have the input and 
hidden state but no cell state.
ht
concat
tanh
Гut
Гr t
Гut
1−Гut
ht-1
concat
concat
σ
σ
et

### 第 10 页

GRUs in Equations (Optional)
• Reset gateГr t : controls what parts of previous hidden state are used to compute new content
Гr t = σ(Wr ht−1
xt + br)
• New hidden state content: Гr t selects useful parts of previous hidden state. Use this and current input to 
compute new hidden content.
ht = tanh(Wh Гr
t ∘ ht−1
xt
 + bh)
• Update gate Гu t : controls what parts of hidden state are updated vs. preserved
Гu t = σ(Wu ht−1
xt + bu)
• Hidden state: Гu t simultaneously controls what is kept from previous hidden state, and what is updated to new 
hidden state content
ht = 1 −Гu
t ∘ ht-1 + Гu t ∘ ht

### 第 11 页

LSTM vs. GRU
• Researchers have proposed many gated RNN variants, but LSTM and 
GRU are the most widely used.
• Rule of thumb
• LSTM is a good default choice, specially if your data has particularly long 
dependencies, or you have lots of training data.
• Switch to GRU for speed and fewer parameters.

### 第 12 页

An Entity Recognition Problem
y’s for 1st example: 0 0 0 0 0 0 0
He said, “Teddy bears are on sale!”
He said, “Teddy Roosevelt was a great president!”
y’s for 2nd example: 0 0 1 1 0 0 0 0
Goal: Find if an input word is part of a person’s name
ŷ1
ŷ2
ŷ3
ŷT
We have a binary classification objective 
at each time step.
h0
…
e1
e2
e3
eT

### 第 13 页

Bidirectional RNNs
This hidden state can be perceived as a 
representation of the word “Teddy” in the 
context of this sentence (called a contextual 
representation)
leftward context
He said, “Teddy bears are on sale!”
He said, “Teddy Roosevelt was a great president!”
But these contextual representations 
only contain information about the 
leftward context.
ŷ1
ŷ2
ŷ3
ŷT
h0
…
e1
e2
e3
eT

### 第 14 页

ŷ1
ŷ2
ŷ3
Bidirectional RNNs
ŷT
Concatenated 
hidden states
He said, “Teddy bears are on sale!”
…
He said, “Teddy Roosevelt was a great president!”
Generally, 
these two RNNs have separate weights.
Backward 
RNN
…
h0
Forward 
RNN
h0
…
e1
e2
e3
eT

### 第 15 页

Bidirectional RNNs
• Bidirectional RNNs are only applicable if you have access to the entire input 
sequence.
• They are not applicable to language modeling, because in LM we only have leftward 
context available.
• If we do have entire input sequence, bidirectionality is powerful.
• A bidirectional RNN with LSTM cells would be a reasonable first thing to try.

### 第 16 页

Implementing Bidirectional RNNs in Keras
tf.keras.layers.Bidirectional(layer)
Bidirectional(layer, merge_mode='concat', ...)
Sequential([...,
Bidirectional(LSTM(units), merge_mode='concat')
 Dense(units, activation='softmax')
])

### 第 17 页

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

【图片说明】Named Entity Recognition 示例：右侧截取一段关于零售与 AI 产业的技术新闻文本，文中公司名、地名、金额、百分比等处用不同颜色/边框标签高亮（如 Alibaba、Walmart、PERSON、LOCATION、MONEY 类型），演示逐词标注实体。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Infact,the
Chinese
NORP
markethasthe
three
CARDINAL
mostinfluentialnamesoftheretailandtechspace
Alibaba
GPE
Baidu
ORG
Tencent
PERSON
collectivelytoutedas
BAT
ORG
），andisbettingbigintheglobal
GPE
inretail
industryspace.The
three
CARDINAL
giantswhichareclaimedtohaveacut-throatcompetitionwiththe
GPE
(intermsof
resourcesandcapitaDDarepositioningthemselvestobecomethe“future
PERSON
platforms.Thetrioisalsoexpandinginother
Asian
NORP
countriesandinvestingheavilyinthe
GPE
based
GPE
startupstoleveragethepowerof
GPE
Backedbysuchpowerfulinitiativesandpresenceoftheseconglomerates,themarketinAPACAlisforecasttobethefastest-
growing
CARDINAL
,withananticipated
CAGR
PERSON
PERCENT
over
2018-2024
Tofurtherelaborateonthegeographicaltrends,
NorthAmerica
LOC
hasprocured
morethan50%
PERCENT
oftheglobalshare
2017
andhasbeenleadingtheregionallandscapeof
GPE
intheretailmarket.The
GPE
hasasignificant
creditintheregjonaltrendswith
over65%
PERCENT
ofinvestmentsCincludingM&As,privateequity,andventurecapitalin
artificialintelligencetechnologyAdditionally,theregionisahugehubforstartupsintandemwiththepresenceoftechtitans，
suchas
Google
ORG
IBM
ORG
Microsoft
ORG
lsthiswordpartofanamed

### 第 18 页

Encoding Labels for Named Entity Recognition
• One class label for each type of 
entity of interest
A token classification problem with multiple classes
O
B-ORG
I-ORG
O
O
B-MISC
O
• E.g., PER, ORG, LOC, MISC, etc.
...
• To further handle entities 
represented by a span of text:
• B: token at the beginning
• I: tokens inside a span
...
The European Commission disagreed with German advice
• O: tokens that don’t belong to any span 
of interest

### 第 19 页

Multi-Layer RNNs
• RNNs are already “deep” in one dimension (i.e., unroll 
over many time steps)
ŷ1
ŷ2
ŷt
• We can also make them “deep” in another dimension 
by applying multiple RNNs — this is a multi-layer 
RNN.
h[L] 0
…
…
…
…
h[2] 0
…
• This allows the network to compute more complex 
representations:
• The lower RNNs compute lower-level features, while 
the higher RNNs compute higher-level features.
h[1] 0
…
e1
e2
et
High-performing RNNs are usually multi-layer (but aren’t as deep 
as feed-forward networks)

### 第 20 页

Implementing Multi-layer RNNs in Keras
• Option 1: Simply appendRNNlayers in theSequential container and set return_sequences=True
Sequential([...,
LSTM(units, return_sequences=True),
 LSTM(units, return_sequences=True),
 LSTM(units), ...])
• Option 2: Use the generic RNN layer to wrap a certain number of desired cell classes (e.g., SimpleRNNCell, 
LSTMCell, GRUCell, etc. in keras.layers)
tf.keras.layers.RNN(cell)
Sequential([...,
RNN([LSTMCell(units) for _ in range(3)]), ...])

### 第 21 页

Sequence Modeling Applications
Many to One
One to Many
Many to Many
One to One
Many to Many
Sentiment
Classification
“Vanilla” neural
Image Captioning
Video Classification
Machine Translation
network
a cat riding on a skateboard

---

## Topic 12 - Machine Translation, Seq2Seq, & Attention.pdf（共 22 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 12 Machine Translation, Seq2seq Models,
& Attention Mechanism

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 12 Machine Translation, Seq2Seq Models, & Attention Mechanism。

### 第 2 页

Motivation from Machine Translation
• Machine Translation (MT) is the task of translating a sentence from one language (the 
source 
language) to a sentence in another language (the 
target language).
Jane visite l’Afrique en septembre
Jane is visiting Africa in September
Source sentence x 
Target sentence y
• The first neural network architecture designed for machine translation is called a 
sequence-
to-sequence model (a.k.a. seq2seq).
• It consists of two separate RNNs, each handling a different sequence.

### 第 3 页

Neural Machine Translation: 
Sequence-to-sequence Model
Provide initial hidden 
state for Decoder
Jane
is
visiting
Africa
September
in 
<end>
h0
Jane visite l’Afrique en septembre 
<start>
Jane
is
visiting
Africa
September
in
Encoder RNN produces an encoding of the 
source sentence.
Decoder RNN is a Language Model that generates target 
sentence, conditioned on encoding
The model decodes until it produces an 
<end> token

### 第 4 页

Training a Neural Machine Translation Model
1
7 ෍
t=1
7
Jt =
J1 + J2  + J3 + J4 + J5 + J6 + J7
Jane is visiting Africa in September <end>
ŷ1
ŷ2
ŷ3
ŷ4
ŷ5
ŷ6
ŷ7
“Teacher forcing”
h0
Jane visite l’Afrique en septembre 
<start> Jane is visiting Africa in September
Encoder RNN 
Decoder RNN

### 第 5 页

Tokenization
Is it yours?
这是你的吗？
He called me a cab.
他替我叫了一部計程車。
Take a book and read it!
拿本书读！
Build a vocabulary for the 
source language
Build another vocabulary for 
the target language
Is
it
yours
?
<s>
这
是
你
的
吗
？
<e>
He
called
me
a
cab
.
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
Take
a
book
and
read
it
!
<s>
拿
本
书
读
！
<e>
Add 2 special tokens to each target sequence
Tokenizers could be different for 
different languages!
Tokenizers used for LLMs could be far more complicated than this! 
Demo: https://tiktokenizer.vercel.app/?model=gpt2

### 第 6 页

Input & Label Sequences
Encoder RNN
Decoder RNN
Label seq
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
Input seq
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
Input seq
Label seq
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
Label seq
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
Input seq
Take
a
book
and
read
it
!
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

### 第 7 页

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

### 第 8 页

NMT Success
• Neural Machine Translation went from a fringe research attempt in 2014 to the 
leading standard method in 2016
• 2014: First seq2seq paper published
• 2016: Google Translate switches from 
Statistical Machine Translation to Neural Machine 
Translation, and by 2018 everyone has it (Bing, Baidu, Facebook, Tencent, etc.).
• NMT research continues to thrive
• Researchers have found many, many improvements to the vanilla seq2seq NMT system.

### 第 9 页

Encoding Bottleneck
Encoding of the 
source sentence
From final encoder state predict:
•
Initial decoder state s0
•
Context vector c
h0
s0
Jane
Jane visite l’Afrique en septembre
c
<start>

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
lnitialdecoderstates（oy
I'Afrique

### 第 10 页

Encoding Bottleneck
Encoding of the 
source sentence
From final encoder state predict:
•
Initial decoder state s0
•
Context vector c (often c = hT )
Jane
h0
s0
September
is 
visiting 
Africa 
in 
<end>
Jane visite l’Afrique en septembre
c
Needs to capture all 
information about the source
<start>
September
Jane 
is 
visiting 
Africa 
in
Information bottleneck!

### 第 11 页

Encoding Bottleneck
Encoding of the 
source sentence
Problem: 
•
Input sequence bottlenecked through a fixed
-sized vector.
Jane
h0
s0
September
is 
visiting 
Africa 
in 
<end>
Jane visite l’Afrique en septembre
c
<start>
September
Jane 
is 
visiting 
Africa 
in

### 第 12 页

Attention
• Core idea: At each decoder step, use direct (weighted) connections to the encoder to focus on a 
particular part of the source sequence.
Demo: https://google.github.io/seq2seq/

【图片说明】Attention 核心思想示意：左为 Encoder，六个编码器隐状态 e0–e6 与结尾符 <end> 横向排列，箭头指向右侧解码器，表示每个解码步都以加权方式直接连回编码器状态；页脚给出 seq2seq 演示链接。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
<end>

### 第 13 页

softmax
Sequence-to-sequence with 
RNNs & Attention
s1
α1
H⊤
=
α1
4. Concatenate attention 
output with decoder hidden 
state to compute ŷ
Jane
+
ŷ1
3. Take a weighted sum 
of the encoder hidden 
states
+
c1
2. Take softmax to produce 
attention distribution
+
=
+
h0
1. Calculate attention scores 
as e.g., dot product
Jane visite l’Afrique en septembre
<start>

### 第 14 页

softmax
Sequence-to-sequence with 
RNNs & Attention
α2
H⊤
s2
=
α2
Context Vector c
is
+
ŷ2
+
c2
+
=
Attention Distribution α
Attention Score
+
h0
Jane visite l’Afrique en septembre
<start> 
Jane

【图片内文字OCR】
UOO

### 第 15 页

Sequence-to-sequence with 
RNNs & Attention
S
Apply softmax to each row
H
C
v
softmax
H⊤
=
=
Context Vector c
Step 1
Step 2
<end>
ŷ7
Attention Distribution α
Attention Score
h0
Jane visite l’Afrique en septembre
September
<start> 
Jane 
is 
visiting 
Africa
in

### 第 16 页

Sequence-to-sequence with 
RNNs & Attention
v
September <end> 
Jane 
is 
visiting 
Africa 
in
Note: Decoder states and outputs are 
computed step by step in a strictly 
sequential fashion.
An attention layer
S
H
C
H⊤
softmax
=
h0
September
Jane visite l’Afrique en septembre
<start> 
Jane 
is 
visiting 
Africa
in

### 第 17 页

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

### 第 18 页

Attention in Action
Visualize attention 
scores at,i
• Input: “The agreement on the European 
Economic Area was signed in August 
1992.”
Diagonal attention 
means words 
correspond inorder
• Output: “L’accord sur la zone économique 
européenne a été signé en août 1992.”
Attention 
figures out 
different 
wordorders
Diagonal attention 
means words 
correspond inorder
Source: https://arxiv.org/pdf/1409.0473.pdf

【图片说明】Attention in Action 页：左侧给出英法句对（The agreement on the European Economic Area was signed in August 1992. / L'accord sur la zone économique européenne a été signé en août 1992.），右侧为黑白热力矩阵（attention scores），行列分别为英文词与法文词，对角线附近与词序换位处亮点密集，图旁用彩色框分别标出对角线对应顺序、词组重排及 <end> 位置。

### 第 19 页

Attention as a Search 
Problem
Query
Key 1
Step 1. Compute attention scores to identify 
what to attend to.
Key 2
How similar or relevant each key is to the query?
Query vector
Key vectors
Key 3
Take dot product
Attention
scores
Key 4
Attention
Apply softmax
weights

【图片说明】Attention as a Search Problem 第一步页：左边是示意图（Query 向量、四个 Key 向量、点积得 attention scores、softmax 得权重）；右边叠放 YouTube 搜索结果页截图，把四个视频卡分别标为 Key 1–Key 4。

【图片内文字OCR】
YouTube
chatopt
Signin
Filters
offerExpiresSoon-50%Discount-AITextToSpeechvoiceswithemotions
Ad·Revoicer
Shop：
95%OfPeopleCantTelThatOurVoiceoversAreComputerGenerated
ofpeoplecan'ttellthis
istexttospeech!
Leammmore
clickplay
飞erpn
ChatGPTTutorial：HowToUseChatGPTForBeqinnersstepByStep2023
sor
1.5Kviews.20hoursago
PayPalBalance
USD
SuccessWithSame
95.386
ChatGPT
AreyoureadytoiveintotheworldofChatGPTandmakemoneyonline?lfyes，thenyoureintherightplacelinthi
tutoriallwil..
Available
New4K
11：53
whydld
TheInsideStoryofChatGPT'sAstonishingPotentiallGregBrockmanITED
wantedtoupgradeit
1.2Mviews·2weeksago
TED
Inatalkfromthecuttingedgeoftechnology.OpenAlcofounderGregBrockma
Option2
oto
Whydid
now
TrainingChatGPT
15chapters
anted
30:10
ChatGPT
CompleteChatGPTTutorial-[BecomeAPowerUserin30Minutes]
1.8Mviews·2monthsago
SantrelMedia@
TIMESTAMPS:0:00GettingStarted1:40UnderstandingTheInterface4:15CommandType17:30CommandType294.
TUTORIAL
GettingStartedIUnderstandingThelnterfaceCommandType1CommandType2..13chapters

### 第 20 页

Attention as a Search 
Problem
Query
Value 1
Key 1
Step 2. Extract values based on attention.
Key 2
Value 2
How can we get a selective summary of these values?
Value vectors
Key 3
Attention
Value 3
weights
+ + +
=
Value 4
Key 4
In seq2seq with attention, 
values and keys happen to be the same.

【图片说明】同题第二步页：左边示意把 Value 向量按注意力权重相加得到汇总向量；右边同样四个视频卡标为 Value 1–Value 4，并列出计算结果与“在 seq2seq with attention 中 value 与 key 相同”的说明。

【图片内文字OCR】
YouTube
chatopt
Signin
店Filters
offerExpiresSoon-50%Discount-AITextToSpeechvoiceswithemotions
Ad·Revoicer
Shor
ofpeople
95%OfPeopleCantTellThatOurVoiceoversAreComputerGenerated
can'ttellthis
istexttospeech!
Learnmore
clickplay
Lbran
3:46
ChatGPTTutorialHowToUseChatGPTForBeginners(StepByStep2023
1.5Kvi20hoursago
PayPalBalance
USD
SuccessWithSame
95,386
ChatGPT
AreyoureadytodiveintothewordofChatGPTandmakemone
onlne7ifyes，thenyoureinthenightplacelInthis
tutorialIwil..
Availabl
New4K
11:53
Whydld
ThelnsideStoryofChatGPT'sAstonishingPotentiallGregBrockmanTED
wantedtoupgradeit
1.2Mviews·2weeksago
TEDO
Inatalkfromthecuttingedgeoftechnology.OpenAlcofounderGregBrockm
Option2
oto
Whydid
n0W
TrainingChatGPT
15chapters
anted
30:10
+一+口+v=
ChatGPT
CompleteChatGPTTutorial-[BecomeAPowerUserin30Minutes
1.8Mviews.2monthsago
SantrelMedia@
TIMESTAMPS:0:00GettingStarted1:40UnderstandingThe
face4:15CommandType17.30CommandTvpe29.4
TUTORIAL
GettingStartedUnderstandingThelnterfaceCommandType11Com
nandType213chapters
27:32

### 第 21 页

A General Recipe for Attention
• We have some keys k1, ⋯, kT∈ℝdk and some values v1, ⋯, vT∈ℝdv, and a query qt′∈ℝdq.
• Attention always involves:
• Computing the attention scores
Basic dot-product attention
ett′= qt′∙kt
Name
Alignment Score function
• There are multiple ways to do this.
Scaled dot-product attention
ett′=
Τ
qt′⊤ kt
dv
Multiplicative attention
ett′= qt′ ⊤W kt
Additive attention
ett′= u⊤tanh W qt′; kt
• Taking softmax to turn scores to get an attention distribution
• Using the attention distribution to take a weighted sum of values to obtain the 
the context vector
Attention is a general DL technique, and can be used in many architectures (not just
seq2seq) and for many tasks (not just MT)

### 第 22 页

x
Google’s RNN-basedNMT Model
Decoder RNN
Attention Layer
LSTM 8
LSTM 8
decoder state
encoder state
Encoder RNN
score function used:
Additive / Concat
trainable weights
LSTM 4
LSTM 4
LSTM 3
LSTM 3
score
trainable weights
LSTM 2
LSTM 2
context vector
LSTM 1
LSTM 1
concatenate
Source: https://arxiv.org/pdf/1609.08144.pdf

【图片说明】Google's RNN-based NMT Model 结构图：左侧 Encoder RNN（LSTM1–LSTM8 堆叠、绿点输入）与右侧 Decoder RNN（黄色 LSTM 单元与输出）通过中间注意力层连接；中部放大框画出 Attention Layer 内部：encoder state（绿）、decode state（红）、score 函数（Additive/Concat）、softmax、权重、context vector。

---

## Topic 13 - Transformers.pdf（共 41 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 13 Transformers

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 13 Transformers。

### 第 2 页

Issues with Recurrence
• Lack of parallelizability
• RNNs are inherently sequential; Future hidden states can’t be computed in full before 
past hidden states have been computed.
Encoder states
=
<start>
September
Jane 
is 
visiting 
African 
in
Decoder states

### 第 3 页

Issues with Recurrence
• Lack of parallelizability
• But modern GPUs can perform many independent (matrix
-based) computations at once!
Encoder states
Decoder states
=
If the decoder hidden states can be accessed all at once, 
the attention scores can be computed 
in parallel in one go.

### 第 4 页

Issues with Recurrence
• Linear interaction distance
• Hard to learn long-distance dependencies (because gradient problems!)
• Linear order of words is “baked in”; But linear order isn’t the right way to think about 
sentences...
“I grew up in France but now live in Hong Kong. I speak fluent French”

### 第 5 页

If not recurrence, then what?
• Attention mechanism gives us access to any state
• Maybe we can just use attention and don’t need recurrence.
• How about self-attention?
• Self-attention is encoder-encoder or decoder-decoder attention, where each word 
attends to each other word within the encoder input or decoder input (within 
a single 
sentence).
• Goal: Identify and attend to most important features within each part

### 第 6 页

Self-attention
Learn the “meaning” of students
the students opened their exams
• Extract the representation for each word by 
attending to all the surrounding words differently

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 7 页

Self-attention
Learn the “meaning” of opened
the students opened their exams.
• All representations are computed in parallel rather than in a sequential fashion

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 8 页

The Rise of 
Transformers
•
Attention to input meaning
•
Parallel process
•
Scale efﬁciently
Source: https://arxiv.org/pdf/1706.03762.pdf

【图片说明】左为《变形金刚》擎天柱角色海报作为开场意象，右上贴出 Attention Is All You Need 论文首页截图（标题、8 位作者及其机构邮箱、摘要），右下为六位作者头像照片网格，并列出三条要点：Attention 赋予词义、可并行、高效可扩展。

【图片内文字OCR】
AttentionIsAIIYouNeed
NikiParmar?
AshishVaswani
GoogleBrain
NoamShazeer?
GoogleBrain
GoogleResearch
JakobUszkoreit
GoogleRescarch
avaswani@google.com
noam@google.com
nikip@google.com
usz@google.com
LlionJones
AidanN.Gomez*t
LukaszKaiser
llionQgoogle.com
GoogleResearch
aidanocs.toronto.edu
UniversityofToronto
lukaszkaiserogoogle.com
GoogleBrain
IlliaPolosukhin*
illia.polosukhinogmail.com
Abstract
ThedominantsequencetransductionmodelsarebasedoncomplexTecurrentor
convolutionalneuralnetworksthatincludeanencoderandadecoderThebest
performingmodelsalsoconnecttheencoderanddecoderthroughanattention
mechanism.Weproposeanewsimplenetworkarchitecture,theTransformer
basedsolelyonattentionmechanisms,dispensingwithrecuirenceandconvolutions
entirely.Expcrimentsontwomachinetranslationtasksshowthesemodelsto
besuperiorinqualitywhilebeingmoreparallelizableandrequiringsignificantly
lesstimetotrainOurmodelachieves28.4BLEUontheWMT2014English
to-Germantranslationtask,improvingovertheexistingbestresults,including
ourmodelestablishesanewsingle-modelstate-of-the-artBLEUscoreof41.8aftei
ensembles,byover2BLEU.OntheWMT2014English-to-Frenchtranslationtask
trainingfor3.5daysoneightGPUs,asmallfractionofthetrainingcostsofthe
bestmodelsfromtheliterature.WeshowthattheTransformergeneralizeswellto
othertasksbyapplyingitsuccessfullytoEnglishconstituencyparsingbothwith
largeandlimitedtrainingdata
ScaleefficientLy

### 第 9 页

Recall: Attention as a 
Search Problem
Query
Value 1
Key 1
Step 1. Compute attention scores to identify 
what to attend to.
Key 2
Value 2
Query vector
Key vectors
Key 3
Value 3
Step 2. Extract values based on attention.
Value vectors
Value 4
Key 4

【图片说明】Recall 页：简述 attention 作为搜索问题的两步（Query 与 Key 向量点积得分数→softmax 得权重；按权重抽取 Value），右侧仍是四个 YouTube 视频卡标为 Value 1–Value 4 的截图。

【图片内文字OCR】
YouTube
chatopt
Signin
店Filters
offerExpiresSoon-50%Discount-AITextToSpeechvoiceswithemotions
Ad·Revoicer
Shor
95%OfPeopleCantTelThatOurVoiceoversAreComputerGenerated
ofpeoplecan'ttellthis
istexttospeech!
Leammmore
clickplay
LBrs
3:46
ChatGPTTutorialHowToUseChatGPTForBeginnersstepBystep2023
1.5Kviews.20hoursago
PayPalBalance
USD
SuccessWithSamO
95.386
ChatGPT
AreyoureadytoiveintotheworldofChatGPTandmakemoneyonline?lfyes，thenyoureintherightplacelinthi
tutoriallwil..
Available
New4K
11:53
Whydld
ThelnsideStoryofChatGPT'sAstonishingPotentiallGregBrockmanTED
wantedtoupgradeit
1.2Mviews·2weeksag
TEDO
Inatalkfromthecuttingedgeoftechnology.OpenAlcofounderGregBrockma
Option2
oto
Whydid
n0W
TrainingChatGPT
15chapters
anted
30:10
ChatGPT
CompleteChatGPTTutorialBecomeAPowerUserin30Minutes
1.8Mviews·2monthsago
SantrelMedia@
TIMESTAMPS:0:00GettingStarted1:40UnderstandingTheInterface4:15CommandType1730CommandType294.
TUTORIAL
GettingStartedIUnderstandingThelnterfaceCommandType1CommandType2..13chapters
27：32

### 第 10 页

But How?
• Recall: The attention mechanism can be framed as 
a search problem.
the students opened their exams
• But how can we get queries, keys, and values for search, given that we only have a single 
set of inputs?

### 第 11 页

Extracting Queries, Keys, & Values for Search
• For each input vector xt, create a query vector 
qt, a key vector kt, and a value vector vt by 
multiplying by weight matrices WQ , WK, WV
Jane visite l’Afrique en septembre
e1
Learnable model
k1
q1
v1
qt= xt WQ
parameters
kt= xt WK
v2
vt= xt WV
e2
WK
WV
k2
q2
Q K V
⋮
⋮
WQ
Number of 
inputs
e5
k5
q5
v5
Typically set to the same dimensionality,
e.g., dq = dk = dv = 64 in transformer paper
e.g., 512 in transformer paper

### 第 12 页

Computing Attention Scores
K⊤
α3
• For an arbitrary input vector 
xt, calculate the alignment 
score of its query to the key 
of each input vector
=
softmax
q3
softmax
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
• Softmax the alignment scores 
to get the attention weights
v2
k1
q1
v1
v5
k2
q2
v4
k3
q3
v3
k4
q4
k5
q5
x1
x2
Jane visite l’Afrique en septembre

### 第 13 页

Extracting 
Representations
a3
+ + + + =
×
×
×
×
×
• Compute a weighted sum of the values of all 
input vectors, using the attention weights
v1
v2
v3
v4
v5
softmax
α3
V
a3
q3
q3
q3
q3
q3
∙k1
∙k2
∙k4
∙k5
∙k3
=
v2
k1
q1
v1
v5
k2
q2
v4
k3
q3
v3
k4
q4
k5
q5
x1
x2
Jane visite l’Afrique en septembre

### 第 14 页

Parallel Computing
a3
a4
a5
a2
a1
• Extract queries, keys, and 
values for all input vectors in 
parallel
v5
v2
v1
v4
v3
• Compute pairwise alignment 
scores between all queries and 
all keys in parallel
q1
q2
q3
q4
q5
k1
k2
k3
k4
k5
• Self-attend to extract 
representations in parallel
v2
k1
q1
v1
v5
k2
q2
v4
k3
q3
v3
k4
q4
k5
q5
Q
K⊤
V
A
=
softmax
=

### 第 15 页

Scaled Self-attention
A self-attention head can plug
into a larger network.
• So, before applying softmax, we divide each dot product
of a query and a key by d, i.e., q ∙ k
Scaled Dot Product
d .
Dot Product Attention
Attention
Queries
Keys
Values
Word 
Vectors E
d
K⊤
WQ , WK, WV
V
A
softmax
Q
=
E
d

### 第 16 页

Multi-head Self-attention
• High-level idea: Each head attends to a different part of the input and combine the results.
Linear
Concat
e.g., h = 8 in 
transformer paper
Head i
Head 1
Head h
...
...
Scaled Dot-Product
Attention
Scaled Dot-Product
Attention
Scaled Dot-Product
Attention
Queries
Keys
Values
...
...
Queries
Keys
Values
Queries
Keys
Values
Word 
Vectors
Define multiple attention “heads” through 
WiQ, WiK, and WiV for i = 1, … , h

### 第 17 页

The Effect of A Single Self-attention Head
Attention Output
Attention Weighting

【图片说明】单头自注意力效果演示：左侧原图为钢铁侠特写，右侧 Attention Output 图只保留背景（钢铁侠被抹去），中间下方为粉色 Attention Weighting 掩膜（人形灰影），用来说明单个头学到的一种关注模式。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 18 页

Applying Multiple Self-attention Heads
Output of head 1
Output of head 2
Output of head 3
Learn to attend to different things in this image

【图片说明】多头自注意力演示：三张输出图——Output of head 1 保留钢铁侠主体，Output of head 2 主要是天空背景，Output of head 3 只突出画面顶部的小飞行物，说明不同头关注不同内容。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 19 页

Examples of attention distributions 
from two self-attention heads
Source: https://jalammar.github.io/illustrated-transformer/

【图片说明】两个自注意力头的注意力分布示意：左右两幅都是词序列网格（The animal didn't cross the street because it was too tired），用彩色连线表示词与词之间权重，左图 it 主要连到 animal，右图连到 street，展示两头捕获不同指代关系。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
The_
The_
The_
The
animal
animal
animal
animal
didn
didn
didn
didn
cross_
cross
cross
cross
the_
the
the_
the
street_
street
street
street
because
because
because
because
was_
was
was_
was_
too_
too
too_
too_
tire
tire
tire
tire
Source:https://jalammargithub.io/illustrated-transformerl

### 第 20 页

Transformer: Incomplete
• An encoder-decoder architecture with multi-head self-attention. 
• Encoder-decoder attention (a.k.a. cross-attention) works like the 
attention mechanism used in a seq2seq model.
Decoder
Multi-Head 
Cross-Attention
Queries
• Missing pieces:
• Position representations
• Nonlinearities
• Masking
Encoder
Keys, Values
Multi-Head Self-
Attention
Masked Multi-Head
Self-Attention
Input
Embedding
Output
Embedding

【图片说明】Transformer. Incomplete 页：浅紫色简化框图，左 Encoder 内含 Multi-Head Self-Attention（Input Embedding 输入），右 Decoder 内含 Masked Multi-Head Self-Attention 与 Multi-Head Cross-Attention（Output Embedding 输入），用 Key,Values 与 Queries 箭头注明交叉注意力取自编码器输出；文字列出尚缺的部件：位置表示、非线性、掩码。

### 第 21 页

Inject Order Information through 
Positional Encodings
Jane visite l’Afrique en septembre
Word 
embedding et
• Consider: “a man eats a small dinosaur.”
• Problem: How could we inject the positional 
information to the input representations?
Positional 
encoding pt
Dimension of a single encoding vector;
The same as word vectors
• Solution:
• Represent each sequence index as a 
unique vector pt for t = 1, … , T .
• Use et+ pt instead of et as input
to
of
and
the
be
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
a
⋮
• pt can either be learned from data or 
fixed beforehand.
Word embedding
Positional encoding
tf.keras.layers.Embedding

### 第 22 页

An example of fixedpositionalencodings 
(Optional)
p80: encoding for the 80th position
• Sinusoidal positional 
encodings: Use a collection of 
sine and cosine functions to 
generate 
positionalencodings.
Token Position
• This encoding scheme can 
effectively capture both 
absolute and relative 
positional information.
Encoding Dimension

【图片说明】固定正弦位置编码示例图：横轴 Encoding Dimension 0–80，纵轴 Token Position 0–100，热力图呈斜向条纹（从黄绿到紫蓝渐变），左侧标出 p(80)：第 80 个位置的编码向量。

【图片内文字OCR】
HKUST
1exampleoffixedpositionalencodings
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
p(80)：encodingforthe8othposition
100
100
-0.75
-0.50
-0.25
-0.00
-0.25
-0.50
-0.75
100
150
200
250
300
EncodingDimensior

### 第 23 页

Multilayer 
processing
…
Multi-Head Self-Attention
Add Non-linearities
FF
FF
FF
FF
FF
• Problem: Since there are no nonlinearities, 
self-attention is simply performing a re-
averaging of the value vectors.
Multi-Head Self-Attention
FF
FF
FF
FF
FF
Multi-Head Self-Attention
• Easy fix: add a feedforward network to 
postprocess each output vector, providing 
nonlinear activation (and additional 
expressive power).
e1 e2 e3 e4 e5
Jane visite l’Afrique en septembre
…
A two-layer network with the 
1st layer ReLU activated
• Some studies suggest transformers 
memorize real-world facts with these MLPs.
…
…
…
…
…
typically 4 times the size of dmodel

### 第 24 页

Masking the Future in Decoders
a1
a3
a4
a2
a5
Encoder
• Problem: How do we keep the decoder 
from “cheating”?
Multi-Head Self-Attention
• If we have a language modeling 
objective, can't the network just 
look ahead and "see" the answer?
e1 e2 e3 e4 e5
Jane visite l’Afrique en septembre
Decoder
a1
a3
a4
a2
a5
a6
a7
• Solution: Masked attention (sometimes 
also called causal attention).
Masked Multi-Head Self-Attention
• Mask the future steps in self-attention
e1
e3
e4
e2
e5
e6
e7
<start> 
Jane
is
visiting African in September

### 第 25 页

Masked Attention Implementation 
(Optional)
Attention Scores
0.11 
0.28
0.81
0.79
0.23
K⊤
0.19
0.50
0.30
0.48
0.36
Q
=
0.65
0.65
0.65
0.14
0.72
0.76
0.45
0.87
0.55
0.69
d
0.81
0.86
0.38
0.90
0.53
Set future attention scores to −∞;
Masked Scores
Recall e−∞ = 0
0.11 
−∞
−∞
−∞
−∞
0.42
0.58
0
0
0
1
0
0
0
0
softmax
0.65
0.65
0.65
−∞
−∞
0.19
0.50
−∞
−∞
−∞
=
0.33
0.33
0.33
0
0
(along rows)
0.81
0.86
0.38
0.90
−∞
0.30
0.33
0.12
0.25
0
0.76
0.45
0.87
0.55
0.69
0.26
0.14
0.31
0.15
0.14

### 第 26 页

Optimization Trick No. 1: Residual Connections
• Problem: Deep networks are surprisingly bad at learning 
the identity function, i.e., 
h[l] = h[l−1].
tf.keras.layers.Add
• Solution: Using residual connections.
• Instead of h[l] = layer(h[l−1]), we let h[l] = h[l−1] + 
layer(h[l−1]).
Feed Forward
“the residual”
h[l]
h[l−1]
Layer
Multi-Head Self-
Attention
Positional 
Encoding
So, we only have to learn “the residual” from the previous layer.
Input
Embedding

### 第 27 页

Optimization Trick No. 2: Layer Normalization
• Problem: Difficult to train the parameters of a given layer, 
because its input from the layer beneath keeps shifting.
tf.keras.layers.LayerNormalization
Layer Norm
• Solution: “layer normalization”
• Like BatchNorm, but not across the batch. 
• Avoid dependence on batch size and padded positions in variable
-
length sequences.
Feed Forward
Layer Norm
Without normalization
With 
normalization
Multi-Head Self-
Attention
Positional 
Encoding
Input
Embedding

### 第 28 页

Architecture Variations: 
Pre-vs-post Norm
Layer 
Norm
x[l+1]
x[l+1]
FFN
• Don’t let normalization layers affect the main residual signal 
path.
FFN
Layer 
Norm
Layer 
Norm
• Almost all modern LMs use pre-norm.
Multi-Head
Attention
Multi-Head
Attention
Layer 
Norm
Validation Loss
BLUE
x[l]
x[l]
Post-LN
Pre-LN
Source: https://arxiv.org/pdf/2002.04745

【图片说明】Pre-vs-post Norm 页：右侧两列结构图对比 Post-LN（Layer Norm 在 Attention/FFN 之后、残差相加前）与 Pre-LN（Layer Norm 置于每个子层输入端）的模块排布；左侧两张曲线图对比 Post-LN 与 Pre-LN（含 RAdam/AdamW warm-up）在验证损失与 BLEU 随 epoch 的变化。

### 第 29 页

Repeat N 
times
TransformerNeural Net 3D visualizer: 
https://bbycroft.net/llm
Linear Classifier
Transformer
Layer Norm
• Transformer = Encoder + Decoder
Repeat N 
times
Feed Forward
Layer Norm
• The transformer encoder is a stack of 
encoder blocks. (Repeat 6x)
Layer Norm
Multi-Head 
Cross-Attention
Feed Forward
Queries
• The transformer decoder is a stack of 
decoder blocks. (Repeat 6x)
Layer Norm
Layer Norm
Keys, Values
Multi-Head Self-
Masked Multi-Head
Attention
Self-Attention
• Cross attention only attends to the final 
layer output of the encoder.
Positional 
Encoding
Positional 
Encoding
Input
Embedding
Output
Embedding

【图片说明】Transformer 完整框图：左为 Encoder（Input Embedding + Positional Encoding → 循环 N 次的 Layer Norm/Feed Forward/Layer Norm/Multi-Head Self-Attention），右为 Decoder（Output Embedding + Positional Encoding → Masked Multi-Head Self-Attention、Cross-Attention、Layer Norm、Feed Forward → Linear Classifier），并有 Key,Values 与 Queries 连接箭头；页顶附 bbycroft.net/llm 三维可视化链接。

### 第 30 页

Multi-head Attention in Keras
tf.keras.layers.MultiHeadAttention
# num_heads: number of attention heads
# key_dim: the size for both key and query vectors
# value_dim: the size for value vectors; defaults to the same size as key_dim
mha = layers.MultiHeadAttention(num_heads=2, key_dim=16, use_bias=False)
16 elements
Linear
kt
Concat
Head 1
Head 2
Scaled Dot-Product
Attention
Scaled Dot-Product
Attention
qt
Queries
Keys
Values
Queries
Keys
Values
vt
Word 
Vectors

### 第 31 页

Multi-head Attention in Keras
Global self-attention
# query: inputs used for extracting queries
# value: inputs used for extracting values
# By default, keys and values are generated from the same inputs
# global self-attention
global_attn = mha(query=x, value=x)
Casual self-attention
# causal self-attention
causal_attn = mha(query=x, value=x, use_causal_mask=True)
# cross attention
cross_attn = mha(query=x, value=context)
Cross attention
Context vectors
to generate keys, values
Input vectors 
to generate queries

### 第 32 页

Transformers are now everywhere!
Biological sequences
Computer Vision
Transformer + Multimodality + Diffusion
Prompt: An astronaut riding a 
horse in photorealistic style.
Prompt: A stylish woman walks down a 
Tokyo street filled with warm glowing neon 
and animated city signage…
AlphaFold 2 (2021)
Vision Transformer (2021)
DALL·E-X (2021-2024)
Sora (2024)

【图片说明】Transformers are now everywhere! 四联图：Vision Transformer(2021) 一张狗图片及其切块；AlphaFold2(2021) Nature 蛋白质结构专刊封面；DALL·E-X(2021-2024) 骑士骑马插图与提示语；Sora(2024) 东京雨夜霓虹街头女行人视频截图与提示语。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
ComputerVisior
natuire
PROTEIN
POWER
Alnetworkpredictshighly
accurate3Dstructures
orthehumanproteome
Prompt：Anastronautridingo

### 第 33 页

Speech Recognition — OpenAI Whisper
Trained on 680,000 hours of 
multilingual multitask speech data
Multilingual speech transcription and
to-English translation
Pair each 30-second audio segment 
with the transcript that occurs within 
that time segment
Source: https://openai.com/research/whisper

### 第 34 页

Audio Input Processing
Input audio
Break audio files into 30-second segments
A spectrogram is just
a “snapshot” of an audio wave; We can just treat audio as vision
E.g., 80 
frequency 
channels
Convert waveforms to spectrograms
See how: https://www.tensorflow.org/tutorials/audio/
simple_audio

【图片说明】Audio Input Processing 页：上方一条蓝色音频波形（Input audio），中间箭头与文字说明切分为 30 秒片段，下方一条更短的波形与一张彩色的声频谱图（spectrogram），旁注“频谱图是音频的延时快照，可当作图像处理”。

### 第 35 页

Audio Input Processing
⋯
⋮
⋮
⋯
⋯
e1
eT
• Use convolutional layers to process audio 
input
A convolutional layer
The shape of each 
filter is 3 × 80
⋯
1st filter
2nd filter
• A convolutional layer consists of a set of 
filters.
⋮
• Each filter learns a distinct output feature 
dimension.
Last filter
• The number of filters corresponds to the 
dimensionality of the embeddings.

【图片说明】音频卷积层处理页：左侧说明 3×80 的滤波器，右侧从音频频谱图中提取 e(1)…e(T) 向量序列，并纵向堆叠第1/第2/…/最后一个滤波器的输出特征图（蓝绿热力条带）。

### 第 36 页

Raw Audio-text Pairs
Transcription only
To-English Speech translation
No speech

【图片说明】Raw Audio-text Pairs 三栏示例：English transcription（提示 Ask not what your country can do for… → 输出同句）、Any-to-English speech translation（西语提示 → The quick brown fox…）、No speech（Background music playing，输出空），另附非英语转写示例。

【图片内文字OCR】
HKUST
BUSINESSSCHOOI
香港科大商學院
WORLDCLASSINASIA
Englishtranscription
Any-to-Englishspeechtranslation
Asknotwhatyourcountrycandofor..
Elrapidozorromarronsaltasobre..
（backgroundmusicplaying
Asknotwhatyourcountrycandofor.
Thequickbrownfoxjumpsover...
Non-Englishtranscription

### 第 37 页

Text Tokens Intermixed with Special Tokens
• Boundary markers: <|startoftranscript|> and <|endoftext|>
• Task specifiers: <|transcribe|> and <|translate|>
• Language identifiers: <|en|>, <|zh|>, <|ko|>, etc.
• Timestamp tokens formatted as <|hh.mm|>, e.g. <|12.34|> (times are quantized in 20-ms increments; In total, 1500 distinct 
timestamp tokens)
• ...
Special tokens are essential building blocks for effective multitask learning.

### 第 38 页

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

### 第 39 页

Source: https://github.com/linto
-ai/whisper-timestamped
An Example of Audio-word Alignment
Cross-attention
map
Input 
spectrogram

【图片说明】Audio-word alignment 示例：上半为 cross-attention map（横轴时间 0–3.0 s，纵轴文本词 eos/…，亮黄斜带显示词与时间的对齐），下半为 input spectrogram 频谱图，并在 Rapunzel、Elsa、gowns、dress、best 等词的起始时刻以红点标记。

【图片内文字OCR】
Source:https://github.com/linto-ai/whisper-timestampeo
<10.00|>
Bonjour!
Estl-|ce
Cross-attentior
SPUoM
que
vous
allez
bienl？
<14.00|>
Bonjour!
Est-ce
quevousallez
bien?

### 第 40 页

Vision Transformers for Image Classification
Class
MLP Head
N ×
Add & Norm
Transformer Encoder
Feed Forward
Extra learnable 
class embedding
Patch +
Positional 
Encoding
Multi-Head 
Self-Attention
Add & Norm
Linear Projection of Flattened Patches
Positional 
Encoding
Patch
Source: https://arxiv.org/abs/2010.11929

【图片说明】Vision Transformer for Image Classification 结构图：一张图被切成 9 块（左下网格），经 Linear Projection of Flattened Patches 变成序列，加上 extra learnable class embedding 与 Positional Encoding 后进入 Transformer Encoder，最后经 MLP Head 输出 Class；右侧放大框画出 Encoder 内部（Multi-Head Self-Attention、Add & Norm、Feed Forward，N× 重复）。

### 第 41 页

Audio Event Class
Audio Spectrogram Transformer
Class
MLP Head
Transformer Encoder
No. of examples
Linear Projection of Flattened Patches
Trained on AudioSet:
Over 2M 10-second audio clips drawn from YouTube
videos and labeled with 527 audio event classes
Source: https://arxiv.org/pdf/2104.01778

---

## Topic 14 - LLMs I.pdf（共 22 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 14 Large Language Models I:
Pretraining & Task Adaptation

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 14 Large Language Models I: Pretraining & Task Adaptation。

### 第 2 页

Large Language Models

【图片说明】过渡页：整屏为深蓝底色的抽象光纤/粒子光点长曝光图，居中白字 Large Language Models。

### 第 3 页

The Pretraining/Fine-tuning Paradigm
Transformers’ parallelizability allows for efficient pretraining,
and have made them the de-facto standard.
• Step 1: Pretraining via language modeling
• Train a neural network to perform language modeling on 
a large amount of text to learn something general
• Step 2: Fine-tune (on your task)
• Not many labels; adapt to the task!
• Pretraining can improve NLP applications by serving 
as parameter initialization
• Save the network parameters
transformer is a deep learning model <END>
/
FF Classifier
Pretraining a Model via Language Modeling
Fine-tuning the Pretrained Model
a transformer is a deep learning model
… the movie was …

### 第 4 页

OpenAI’s Web UI for Fine
-tuning
UI: https://platform.openai.com/finetune
Guide: https://platform.openai.com/docs/guides/fine
-tuning

【图片说明】OpenAI's Web UI for Fine-tuning 页：两张并排的网页表单截图（Create a fine-tuned model：Base model、Training/Validation data 上传、超参 batch size、learning rate multiplier、epochs），右侧为 Pricing 价格说明（训练费用、输入/输出 token 计费）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
BaseModel
商學院
OpenAI'sWebUlfor
：INASIA
Select...
gpt-3.5-turbo-0125
gpt-3.5-turbo-1106
Createafine-tunedmode
Createafine-tunedmode
gpt-4o-2024-08-06
Method
Validationdata
gpt-40-mini-2024-07-18
Specifythemethodtobeusedforfine-tuning
Addajsonlfiletouseforvalidationmetrics
Supervised
()Uploadnew
OSelectexisting.
ONone
BaseModel
Suffix
Pricing
Addacustomsuffixthatwillbeappendedtotheoutputmodelname
gpt-40-mini-2024-07-18
my-experiment
Fine-tuningcostsarebrokendownintotwobuckets:theinitialtrainingcost
Trainingdata
Addajsonlfiletousefortraining.Byprovidingthefile.youconfirmtha
Seed
andusagecost:
muhausthenontstusethocata
Theseedcontrolsthereproducibilityofthejob.Passinginthesameseeo
Uploadnew
OSelectexisting
andjobparametersshouldproducethesameresults.butmaydifferir
rarecases.Ifaseedisnotspecified.onewillbegeneratedforyou
Training:$0.008/1KTokens
Random
·Usageinput:$0.012/1KTokens
Uploadafileordraganddrophere
·Usageoutput:$0.016/1KTokens
（jsonl）
Confiqurehyperparameters
Batchsize
Forexample,agpt-3.5-turbofine-tuningjobwithatrainingfileof
Validationdata
Learningratemultiplier
1.00
100，000tokensthatistrainedfor3epochswouldhaveanexpectedcost
Addajsonlfiletouseforvalidationmetrics
of$2.40
Uploadnew
OSelectexisting
ONone
Inmostcases.rangeofO.0001-10isrecommended
Numberofepochs
Suffix
Addacustomsuffixthatwillbeappendedtotheoutputmodelname
Inmostcases，rangeof1-10isrecommended
Learnaboutfine-tuning
Cancel
Create
Learnaboutfine-tuning
Cancel
Create

### 第 5 页

Three Types of Transformer Architectures
Output
Encoder-only models
Encoder-decoder models
Decoder-only models
Output
• Good use cases:
• Sentiment analysis
Output
• Good use cases:
• Translation
• Good use cases:
• Text generation
• Named entity 
recognition
• Text summarization
• Other emergent 
behavior
• Token classiﬁcation
• Question answering
• BERT and its many 
variants, e.g., 
RoBERTa, 
SpanBERT, etc.
• T5, BART, etc.
• GPT-X, LaMDA, 
PaLM, LLaMA, 
BLOOM, OPT, etc.
Input
Inputs
Input

### 第 6 页

Pretraining Decoders
• Just language models we’ve seen so far
• The target sequence is the input sequence shifted by one token
• Use causal attention: for a given word, the attention layers can 
only access the words positioned before it in the sentence.
• No cross-attention component
• Best suited for tasks involving text generation

### 第 7 页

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

### 第 8 页

Fine-tuning Pretrained Decoders for
Generative Tasks
[ target text ]
• Many downstream NLP tasks can be naturally 
expressed as a language modeling task.
• E.g., typical seq2seq tasks can be cast as a 
language modeling task by combining the two 
sequences with a separator token in between.
[ context text ] [SEP] [ target text ]
• Can only compute loss over the target 
sequence.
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

### 第 9 页

Fine-tuning Pretrained Decoders for
Classification Tasks
/
• Append an [EXTRACT] token to each sequence
• The new task-specific output layer is applied to the 
representation of the [EXTRACT] token.
[EXTRACT]
• This is how OpenAI fine-tuned the 1
st iteration of 
their GPT model (Generative Pretrained 
Transformer) for various classification tasks (2018).
Sentence classification:
Holy crap. This was the worst film ...
Sentence pair classification:
[ 1st sentence ][SEP][ 2nd sentence ]
[EXTRACT]
Source: https://openai.com/index/language
-unsupervised/

### 第 10 页

Pretraining Encoders: 
Masked Language Modeling Objective
• Encoders get bidirectional context
• But then, how can we train them?
went
store
• Idea: Replace some fraction of words in the input 
with a 
special [MASK] token and predict these words.
• Only add loss terms for words that are “masked out”; Also 
called masked language models.
• Good at learning strong representations
I [MASK] to the [MASK]
Masked version:
E.g., Chooses 15% of the token positions at random for prediction

### 第 11 页

An Example of Pretrained Encoders: BERT
• Devlin et al.(2018) proposed the “Masked LM” objective and trained an encoder-only transformer called 
Bidirectional Encoder Representations from
 Transformers.
Learn representation 
for classification
Loss = classification loss + masked LM loss
• BERT was also trained to predict 
whether one segment follows 
the other (1) or is randomly 
sampled from the corpus (0).
The pretraining input was 2 separate 
segments of text with [SEP] in between.
[CLS]
the man [MASK] to the store [SEP] penguin [MASK] are flightless birds [SEP]
Sentence A
Sentence B

【图片说明】BERT 示意图：黄色大长方形为 BERT 主体，上方四个输出头分别预测被 [MASK] 的词、并做 NSP 判断；下方输入序列为 [CLS] the man [MASK] to the store [SEP] penugu [MASK] are flightless birds [SEP]，句 A/句 B 两段；旁标 Learn representation for classification 与 Loss = classification loss + masked LM loss。

### 第 12 页

Examples of Input Sequences and Labels
Input Sequences
Label
True pair
[CLS] the man went to [MASK] store [SEP] he bought a gallon [MASK] milk [SEP]
1
Fake pair
[CLS] the man [MASK] to the store [SEP] penguin [MASK] are flightless birds [SEP]
0
A 50-50 split between true pairs and fake pairs in the training set

### 第 13 页

Extensions of BERT
• Some generally accepted improvements to the BERT pretraining formula:
• SpanBERT (2019): masking contiguous spans of text creates a harder, more useful pretraining task
• RoBERTa (2019): mainly just train BERT for longer and remove next sentence prediction!
inviting
me
last
week
thank
inviting
party
SpanBERT
RoBERTa
thank you for [MASK] [MASK] to your party [MASK] [MASK]
[MASK] you for [MASK] me to your [MASK] last week

【图片说明】BERT 的扩展：顶部时间轴柱状图列出 BERT 110M(2019)、RoBERTa 355M(2020)、ALBERT 12/18G/235M、DeBERTa 134/347/900M(2021)；下方两张蓝色圆角框图分别示意 SpanBERT（thank you for [MASK] to your party，连续片段掩码）与 RoBERTa（[MASK] you for me to your [MASK] last week，去掉 NSP）。

### 第 14 页

Fine-tuning Pretrained Encoders for 
Paraphrase Identification
• Pack each sentence pair into a single 
sequence, using [SEP] as the delimiter.
Sentence 1:
The euro rose above US$1.18, the highest price since its
January 1999 launch.
launch in January 1999.
Sentence 2:
The euro rose above $1.18 the highest level since its
• Feed the [CLS] representation into a 
new task-specific output layer for 
classification
Label:
1 (equivalent) or 0 (not equivalent)
• A sentence pair classification problem
Dataset: https://huggingface.co/datasets/nyu
-mll/glue/
[CLS] 
[ 1st sentence ]
[SEP]
[SEP]
[ 2nd sentence ]

### 第 15 页

Fine-tuning Pretrained Encoders for 
Sentiment Analysis
• Feed the [CLS] representation into a new 
task-specific output layer for classification
• A sentence classification problem
Label:
1 (positive) or 0 (not negative)
[CLS] Holy crap . This was the worst film I have seen . [SEP]
Dataset: https://huggingface.co/datasets/stanfordnlp/imdb/

### 第 16 页

A Named Entity Recognition (NER) Example
• Possible named entities in 
text:
• Company names,
• People
• Monetary amounts
• Key financial stats
• times and dates
• More ...

【图片说明】Named Entity Recognition 示例：左侧列出实体类型（公司名、人名、金额、关键财务数据、时间日期等），右侧为一段零售/AI 产业英文新闻截图，句中人名、公司、国家、金额、百分比均被彩色标签框高亮标注。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Infact,the
Chinese
markethasthe
three
CARDINAL
mostinfluentialnamesoftheretailandtechspace
Alibaba
NORE
GPE
Baidu
Tencent
collectivelytoutedas
BAT
ORG
），andisbettingbigintheglobal
GPE
inretail
ORG
PERSON
three
giantswhichareclaimedtohaveacut-throatcompetitionwiththe
Cintermsof
industryspace.The
CARDINAL
GPE
resourcesandcapitalDarepositioningthemselvestobecomethe“future
PERSON
platforms'.Thetrioisalsoexpandinginother
Asian
NORP
countriesandinvestingheavilyinthe
GPE
based
GPE
startupstoleveragethepowerof
GPE
Backedbysuchpowerfulinitiativesandpresenceoftheseconglomerates,themarketinAPACAlisforecasttobethefastest-
growing
CARDINAL
.withananticipated
CAGR
PERSON
PERCENT
over
2018-2024
DATI
Tofurtherelaborateonthegeographicaltrends
NorthAmerica
LOC
hasprocured
morethan50%
PERCENT
oftheglobalshare
2017
andhasbeenleadingtheregionallandscapeof
GPE
intheretailmarket.The
GPE
hasasignificant
creditintheregionaltrendswith
over65%
PERCENT
ofinvestments(includingM&As,privateequity,andventurecapitaD)in
artificialintelligencetechnologyAdditionally,theregionisahugehubforstartupsintandemwiththepresenceoftechtitans
suchas
Google
ORG
IBM
ORG
Microsoft
ORG

### 第 17 页

Fine-tuning Pretrained Encoders for 
Named Entity Recognition
• One class label for each type of entity 
of interest
A token classification problem with multiple classes
• E.g., PER, ORG, LOC, MISC, etc.
O
B-ORG
I-ORG
O
O
B-MISC
O
• To further handle entities represented 
by a span of text:
...
• B: token at the beginning
• I: tokens inside a span
• O: tokens that don’t belong to any span of 
interest
...
[CLS] The European Commission disagreed with German advice
[SEP]
• Ignore the loss terms from the steps 
corresponding to [CLS] and [SEP].
Dataset: https://huggingface.co/datasets/eriktks/conll2003

### 第 18 页

Pretraining Encoder-decoders
• We can train an encoder-decoder as a language model.
• E.g., split “Thank you for inviting me to your party last 
week.” into 2 parts. Treat the first part as a prefix.
<end>
week
last
party
your
• A prefix of every input is provided to the encoder and is 
not predicted.
• The encoder portion benefits from 
bidirectional 
context; the decoder portion is used to train the 
whole model through language modeling.
week
last
party
your
<start>
to
me
inviting
for
you
Thank

### 第 19 页

Pretraining Encoder-decoders: 
“Span Corruption" Objective
• Span corruption is found to work better than LM.
• Replace different-length spans from the input with unique mask 
tokens
• Decode out the spans that were removed!
for inviting<M2>last <M3>
Original text
Thank you for inviting me to your party last week.
Input
Thank you <M1> me to your party <M2> week.
<M1> for inviting<M2> last
Target
<M1> for inviting <M2> last <M3>
Thank you <M1> me
to
your party <M2>week

### 第 20 页

An Example of Pretrained Encoder-decoders: T5
• Raffel et al. (2020) trained an encoder-decoder transformer called the “Text
-to-text Transfer 
Transformer”, because all the tasks it considered were cast into a “text-to-text” format.
largest <M> of chocolate cake <M> seen.
Filling-in-the-span
Lily couldn't <M>. The waitress had brought the
believe her eyes <M> piece
Translation
" That is good."
translate English to German:
<M> she had ever
"not acceptable"
" 
The course is 
jumping well."
cola sentence:
"Das ist gut."
Sentence acceptability
T5
"3.8"
Sentence similarity
" The rhino grazed on the grass.
stsb sentence1: 
stsb sentence2:
A rhino is grazing in a field."
"six people hospitalized after a
Summarization
" 
state authorities dispatched emergency 
crews tuesday to survey the damage after an onslaught
summarize:
storm in attala county."
of severe weather in mississippi…"
Language provides a flexible way to
approach multi-task learning!

### 第 21 页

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

### 第 22 页

LLM Evolutionary 
Tree
A popular platform where you can get 
access to all open source models:
Source: https://arxiv.org/pdf/2304.13712.pdf

【图片说明】LLM Evolutionary Tree：左侧竖向时间轴（2022、2023、2024），右侧为树状谱系图，从根部 LLM 分出开源(绿色)/闭源(灰色)两支，节点密布 GPT-3.5、LLaMA 系列、Mistral、Qwen、Gemini、Claude、kimi 等模型与规模标注；左下标注 Hugging Face 平台及论文来源。

【图片内文字OCR】
BardG
GPT-4
Jurgssic-2
A121
ClaudeAi
LLaMA8
2023
Anthrapic
OPT-IML00
LMv4-s3
ChatGPTS
BLOOMZ
Galacticao
Fan
PaLM
Sparrov
BLOOM
Yal
MinervaG
OPT8
Closed-Source
PaLM
Chinchillag
GPT-NeoXIO
InstructGPTS
ST-MOE
LaMDA
2022
CodeX
GLaM
Gopher
ERNIE3.08
Cohere
MT-NLG
Jurassic-1
GPT-JO
GLM
GPT-NeoC
Switch
2021
mT5G
DeBERTa
GPT-3
ELECTRAS
2020
T5G
A121
ALBERTG
BERT
DisLlil
BARTOO
RoBERTa
XLNetG
ooen
ERNTE
Iclosedsource
HuggingFace
GPT-2S
2019
BERT
日0餐8G
GPT-1
ELMO
Ai2
ULMFT
Encoder-Only
Decoder-Only
2018
FastTeoct
GloVe
Word2Vec

---

## Topic 15 - LLMs II.pdf（共 57 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 15 Large Language Models II:
Turning LLMs into Reasoning Assistants

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 15 Large Language Models II: Turning LLMs into Reasoning Assistants。

### 第 2 页

Language models as multitask assistants?
How do we get from this
As the proctor started the clock, the students opened their ____
to this
What is 2+2?
J
Why is the sky blue?
How can I hack into a 
computer?
2+2=4
Because of Rayleigh 
scattering.
J
J
What if it was * instead of 
+?
Wow!
I’m sorry. I can’t help 
with that.
2*2=4, same as 2+2!
J
Indeed! Let me know if I 
can help with anything 
else :)
J

### 第 3 页

Language Models ≠ Assisting Users
• Pretrained language models are not aligned with user intent!
Prompt
Explain the moon landing to a 6 year old in a few sentences.
Completion
GPT-3
Explain the theory of gravity to a 6 year old.
Explain the theory of relativity to a 6 year old in a few sentences.
Explain the big bang theory to a 6 year old.
Explain evolution to a 6 year old.
Source: https://openai.com/index/instruction
-following/

### 第 4 页

Human-written Demonstrations
• OpenAI’s InstructGPT paper (2022)
Prompt
Explain the moon landing to a 6 year old in a few sentences.
Completion
Human writer
A giant rocket ship blasted off from Earth carrying astronauts to the moon. 
The astronauts landed their spaceship on the moon and walked around 
exploring the lunar surface. Then they returned safely back to Earth, 
bringing home moon rocks to show everyone.
• Human labelers write demonstrations based on labeling Instructions.
• E.g. being helpful, trustful, and harmless

### 第 5 页

Post-training: Supervised Fine Tuning
Randomly Initialized 
Transformer network
•
Trained on a large corpus of Internet documents
•
Take months to train
•
Learns general language patterns (e.g., grammar, semantics, 
knowledge)
Pretraining
Base Model
Post-training
•
Fine-tuned on curated conversation data with human
-written 
prompts and responses
•
Can be done in hours or days
•
Learn to follow instructions and produce contextually 
appropriate answers
LLM Assistant

### 第 6 页

Catastrophic Forgetting
• Fine-tuning can signiﬁcantly increase the performance of a model on a speciﬁc task…
Prompt
Model
Completion
Before fine-tuning
eived a very nice book 
review
Classify this review: I loved this
movie!
LLM
Sentiment:
After fine-tuning
Positive

### 第 7 页

Catastrophic Forgetting
• …but can lead to reduction in ability on other tasks
Prompt
Model
Completion
Before fine-tuning
Charlie
What is the name of the cat?
Charlie the cat roamed the garden 
at night.
LLM
After fine-tuning
The garden was positive.

### 第 8 页

Scaling up Fine-tuning
many tasks
• Step 1: Pretraining via language modeling
• Step 2: Fine-tune (on your task)
• Not many labels; Do language modeling
• Phrase different tasks as instructions
transformer is a deep learning model <END>
Pretraining a Model via Language Modeling
Fine-tuning the Pretrained Model
a transformer is a deep learning model
… the movie was …

### 第 9 页

Multitask Instruction Tuning
• Collect examples of instruction + input, output pairs across many tasks and finetune an LLM
Given a diverse set of 
NLP tasks
Summarize the following text:
LLM
Rate this review:
Compose natural 
language instructions 
for each task
Translate into Python code:
Identify the places:
[EXAMPLE TEXT]
Fine-tune the model on many tasks
[EXAMPLE COMPLETION]
...
Source: https://arxiv.org/pdf/2109.01652

### 第 10 页

Sample Instruction Tuning Datasets
FLAN: A famous instruction fine-tuning set constructed by Google
T0-SF
Muffin
Natural Instructions
- Commonsense Reasoning
- Question Generation
- Closed-book QA
- Adversarial QA
- Extractive QA
- Title/context generation
- Topic classification
- Struct-to-text 
- ...
- Natural language inference
- Code instruction generation
- Program synthesis
- Dialog context generation
- Closed-book QA
- Conversational QA
- Code repair
- Summarization (SAMSum)
- ...
- Cause effect classiﬁcation
- Commonsense reasoning
- Named Entity Recognition
- Toxic Language Detection
- Question answering
- Question generation
- Program execution
- Text categorization
- …
69 Datasets, 27Categories , 80Tasks
CoT (Reasoning)
55 Datasets, 14 Categories 
193 Tasks
- Arithmetic reasoning
- Commonsense reasoning
- Implicit reasoning
- Explanation generation
- Sentence composition
- ...
372Datasets, 108 Categories 
1554Tasks
9 Datasets, 1Categories , 9Tasks
Held-out 
tasks
- Abstract algebra
- College medicine
- Professional law
MMLU
- Sociology 
- Philosophy
- ...
- Boolean expressions
- Tracking shuffled 
objects
- Dyck languages 27 Tasks
BBH
- Navigate
- Word sorting
- ...
TyDiQA
MGSM
- Grade school math 
problems
57 Tasks
- Information 
seeking QA
8 languages
10 languages
Source: https://arxiv.org/pdf/2210.11416.pdf

### 第 11 页

SAMSum: A dialogue dataset
Source: https://huggingface.co/datasets/samsum

【图片说明】SAMSum 数据集页面截图：顶部标签 Datasets: samsum / Tasks: Summarization / Languages: English，下方表格左侧 dialogue 列给出两段对话（Amanda 烤饼干、Olivia 投票、Tim 拖延等），右侧 summary 列给出对应摘要。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
SAMSum:A0
WORLDCLASSINASIA
Tasks:
Summarization
Languages
English
（string）
summary
（string）
“Amanda：Ibakedcookies,Doyouwantsome？Jerry：Sure！
"AmandabakedcookiesandwillbringJerrysometomorrow.
Amanda：I'1lbringyoutomorrow:-)"
"0livia：Whoare
eyouvotingforinthiselection？oliver:
“0liviaandolivierarevotingforliberalsinthis
Liberalsasalways.Olivia:Metoo！！oliver：Great"
election."
"Tim:Hi，whatsup？Kim:Badmoodtbh,工wasgoingtodo
"KimmaytrythepomodorotechniquerecommendedbyTimto
lotsofstuffbutendedupprocrastinatingTim:Whatdid.
getmorestuffdone."
Source:https://huggingface.co/datasets/samsur

### 第 12 页

Sample Instruction Templates
"samsum": [
("{dialogue}\n\nBriefly summarize that dialogue.", "{summary}"),
("Here is a dialogue:\n{dialogue}\n\nWrite a short summary!", "{summary}"),
("Dialogue:\n{dialogue}\n\nWhat is a summary of this dialogue?", "{summary}"),
("{dialogue}\n\nWhat was that dialogue about, in two sentences or less?", "{summary}"),
("Here is a dialogue:\n{dialogue}\n\nWhat were they talking about?", "{summary}"),
("Dialogue:\n{dialogue}\nWhat were the main points in that conversation?", "{summary}"),
("Dialogue:\n{dialogue}\nWhat was going on in that conversation?", "{summary}")
]
Source: https://github.com/google
-research/FLAN/blob/2c79a31/flan/v2/templates.py#L3285

### 第 13 页

Open-source Conversation Datasets
• OpenAssistant Conversations Dataset (OASST1)
• Today, a huge amount of labeling is LLM assisted 
(e.g. humans edit more than write), or eve 
entirely synthetic.
• E.g. UltraChat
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

【图片说明】Open-source Conversation Datasets 页：右侧为多色会话话题散点/树状图（可辨识 Info, arXiv, Train/test/eval, UltraInteract, MetaMath, OpenAssistant 等标签），左侧列出 OASST1、UltraChat 示例（含一条 JSON 格式对话数据）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
TVshows
Bible
CustomerService
Gig，ddeclining
sDataset（OASSTT
Poetry
romanticrelationships
Football
BritishEmpire
Heall
thcarre
Greekmythology
Coldwar
Space
Exploration
Jniversity
SUS
E.q.UltraChat
Cancertreatment
Transportation
Heat
Renewable
Energy
WaterSports
Diet
Meditation
EndangeredSpecies
Meditation
YourBackFitnessTrainingExercises

### 第 14 页

Self-instruct Instruction Generation
• Generate high-quality synthetic dataset with the self-instruct method
• E.g. Alpaca (2023)
Supervised 
fine-tuning
Self-instruct
Instruction generation
Costs less than $500
Example seed task
Instruction: Brainstorm a list of possible 
New Year's resolutions.
Example Generated task
Instruction: Brainstorm creative ideas 
for designing a conference room.
Output:
•
Lose weight
•
Exercise more
•
Eat healthier
Output:
... incorporating flexible components, 
such as moveable walls and furniture 
...
Source: https://crfm.stanford.edu/2023/03/13/alpaca.htm

【图片说明】Self-instruct 流程图：左侧文本框 text-davinci-003 依据 175 个种子任务自动生成新指令，产出 52k instruction-following examples；箭头连向蓝色框 LLaMA 7B 做 Supervised fine-tuning，输出 Alpaca 7B 羊驼图标；下方给出示例任务与生成任务对照。

### 第 15 页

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

### 第 16 页

Conversation Protocol/Format
•
ChatML used by OpenAI:
•
Each prompt consists of a sequence of 
messages.
•
Each message is marked by several special 
tokens, and contains a role (e.g., 
user andassistant) and a message text.
<|im_start|>assistant<|im_sep|>...<|im_end|>
<|im_start|>user<|im_sep|>...<|im_end|>
One-dimensional sequence of text
https://tiktokenizer.vercel.app/

【图片说明】Conversation Protocol/Format 页：左侧是 ChatGPT 界面截图（User: What is 2+2? / Assistant: 2+2=4 等），中间为 Add message 输入框；右侧说明每轮由特殊 token 与角色标记组成，并给出拼接后的 <|im_start|>user…<|im_end|> 一维文本序列。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Whatis2+2？
ChatMLusedbyOpenAl
2+2=4
Whatifitwas*insteadof+
2*2=4.sameas2+2
Addmessage
Klim_startl>userslim_seplv..clim_endl
<limstart丨>user<limsep|>Whatis2+2?<Limend|>
<Limstartl>assistant<1imsepl>2+2=4<Limend->
<lim_startlvassistant<lim_sepl>:..clim_endl
<Limstartl>user<l.imsepl>Whatifitwas*insteadof+？
<lim_end丨>
<Limstartl>assistant<1imsepl>2*2=4,sameas2+2<Limend丨>

### 第 17 页

During Inference
• The actual prompt seen by the model:
<|im_start|>user<|im_sep|>What is 2+2?<|im_end|>
<|im_start|>assistant<|im_sep|>2+2 = 4<|im_end|>
<|im_start|>user<|im_sep|>What if it was * instead 
of +?<|im_end|> 
<|im_start|>assistant<|im_sep|>

【图片说明】During Inference 页：左侧仍是同一段 ChatGPT 对话截图，右侧写出模型实际看到的完整 prompt：<|im_start|>user<|im_sep|>What is 2+2?<|im_end|> <|im_start|>assistant<|im_sep|>2+2 = 4 …，即以特殊标记串接的纯文本。

### 第 18 页

LLM Training Pipeline
Randomly Initialized 
Transformer network
•
Trained on a massive corpus of Internet documents
•
Learns general language patterns (e.g., grammar, semantics, 
knowledge)
•
Supervised learning; Usually a single large-scale of training
Pretraining
Base Model
•
Fine-tuned on curated conversation data with human
-written 
prompts and responses
•
Learn to follow instructions and produce contextually appropriate 
answers
•
Supervised Learning; Often a one-time effort
Supervised Fine-
tuning
LLM Assistant
Reponses from the SFT model might still fall short of perfection.

### 第 19 页

Human Preferences Are Inherently Complex
• Nuances, trade-offs, and edge cases can’t be fully captured by a 
finite training dataset.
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
Simple, relatable, and engaging
Factual, thorough, and educational

### 第 20 页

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

### 第 21 页

Post-training: 
Reinforcement Learning Fine-tuning
Randomly Initialized 
Transformer network
•
Trained on a massive corpus of Internet documents
•
Learns general language patterns (e.g., grammar, semantics, 
knowledge)
•
Supervised learning; Usually a single large-scale of training
Pretraining
Base Model
•
Fine-tuned on curated conversation data with human
-written prompts 
and responses
•
Learn to follow instructions and produce contextually appropriate 
answers
•
Supervised Learning; Often a one-time effort
Supervised Fine-
tuning
LLM Assistant
Reinforcement Learning
•
Optimized using reward signals (e.g., derived from human feedback)
•
Align outputs with nuanced human preferences, style, and ethical 
considerations
•
Reinforcement Learning; Can be iteratively refined with ongoing 
feedback
Human-aligned LLM
Fine-tuning
Assistant

### 第 22 页

Classes of Machine Learning Problems
Supervised Learning
Unsupervised Learning
Reinforcement Learning
R = 0
R = +1
a1
Type
a1
a1
a2
R = +2
a2
R = −5
a2
R = 0
R = +2
R = +1
a1
Data:
Features x and labels y
Features x only
States s, actions a, and rewards 
r
Goal: 
Learn a function that maps 
x → y
Learn underlying 
structures (e.g., what 
examples are in the same 
group)
Learn a policy s → a that 
maximizes accumulated reward

### 第 23 页

A Brief Recap on Reinforcement Learning
Objective: maximize reward received for actions
•
The field of reinforcement learning (RL) has studied these 
(and related) problems for many years now
•
Circa 2013: resurgence of interest in RL applied to deep 
learning, game-playing.
Agent
actionat
state st
reward rt
Environment

### 第 24 页

Reinforcement Learning Formulation
Policy πθ at| st
Agent
actionat
statest
reward rt
Environment

【图片说明】强化学习形式化图：蓝色 Agent 框与红色 Environment 框上下相对，箭头标注 state s_t、action a_t、reward r_t 的循环，Agent 旁注策略 π_θ(a_t | s_t)。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Policy1
元e(a|S+

### 第 25 页

Reinforcement Learning: 
Preference Tuning for LLMs
Probability of next token 
πθ at| st
LLM
Token vocabulary
Current Context
actionat
statest
Human 
preference
reward rt
LLM Context

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Probabilityofnexttoken7

### 第 26 页

Reward Modeling
• How to obtain human rewards in the first place? Human-in-the-loop is expensive!
• We train a separate deep learning model to predict r(s , a) .
Prompt (s)
Completion (a)
What is the capital of France? Paris
+1.0
r
What is the capital of France? A city called Paris
+0.9
What is the capital of France? I don’t know …
-0.1
Reward Model (ψ)
What is the capital of France? London
-1.0
. . .
What is the capital of France? Why such stupid question?
-10
x1
x2
x3
xT

### 第 27 页

Collecting Human Feedback
• To train the reward model, we may ask human labelers to rate 
(s , a) directly. But human judgments are 
noisy and miscalibrated!
• Instead of asking for direct ratings, ask for pairwise comparisons, which can be more reliable.
A group of human labelers, indexed by i
Prompt
Completion
What is the capital of France? Paris
1
1
. . .
0
What is the capital of France? A city called Paris
0
0
. . .
1
Source: https://arxiv.org/pdf/2009.01325.pdf

### 第 28 页

Training the Reward Model (Optional)
•
yw denotes the winning completion, 
•
yl denotes the losing completion
What is the capital of france <sep> paris
(x, yw)
⋁
Reward 
Model (ψ)
r(x, yw)
What is the capital of france <sep> a city called paris
(x, yl)
r(x, yl)
• Bradley-Terry formulation: the probability of yw is better than yl is defined as
P(yw > yl) =
1
1 + e−(rw−rl) = σ rw −rl

### 第 29 页

Training the Reward Model (Optional)
•
yw denotes the winning completion, 
•
yl denotes the losing completion
What is the capital of france <sep> paris
(x, yw)
⋁
Reward 
Model (ψ)
J(ψ)
r(x, yw)
What is the capital of france <sep> a city called paris
(x, yl)
r(x, yl)
• Training: Maximize the probability of the winning completion is better than the losing completion across all 
pairs:
max
ψ
P(yw > yl) = max
ψ
σ r(x, yw) −r(x, yl)
i
i
• Taking the log and flipping the sign to define the loss:
A special case of binary entropy loss
J(ψ) =
i
−log σ r(x, yw) −r(x, yl)

### 第 30 页

Using the Reward Model
• Use the reward model to predict the reward value for a completion:
r
Logits
Reward Model (ψ)
Positive class
3.171875
Reward value
Negative class
-2.609375
x1
x2
x3
xT
. . .
Prompt + completion (x , y)

### 第 31 页

Using the Reward Model to Fine
-tune LLM 
with Reinforcement Learning
Proximal Policy Optimization
RL Algorithm
Prompt Dataset
LLMSFT
Prompt: “A dog is…”
Completion: “... a furry animal.”
Reward
Model
Reward: 0.24
RLHF

### 第 32 页

Using the Reward Model to Fine
-tune LLM 
with Reinforcement Learning
Proximal Policy Optimization
RL Algorithm
Prompt Dataset
RL-updated
LLM
Prompt: “A dog is…”
Completion: “... a furry animal.”
Reward
Model
Reward: 0.24
RLHF
Iteration 1

### 第 33 页

Using the Reward Model to Fine
-tune LLM 
with Reinforcement Learning
Proximal Policy Optimization
RL Algorithm
Prompt Dataset
RL-updated
LLM
Prompt: “A dog is…”
Completion: “... a friendly animal.”
Reward
Model
Reward: 0.51
RLHF
Iteration 2

### 第 34 页

Using the Reward Model to Fine
-tune LLM 
with Reinforcement Learning
Proximal Policy Optimization
RL Algorithm
Prompt Dataset
RL-updated
LLM
Prompt: “A dog is…”
Completion: “... a human companion.”
Reward
Model
Reward: 0.68
RLHF
Iteration 3

### 第 35 页

Using the Reward Model to Fine
-tune LLM 
with Reinforcement Learning
Proximal Policy Optimization
RL Algorithm
Prompt Dataset
RL-updated
LLM
Prompt: “A dog is…”
Completion: “... the most popular pet.”
Reward
Model
Reward: 1.79
RLHF
Iteration 4

### 第 36 页

After many iterations, we get human-aligned 
LLM!
Proximal Policy Optimization
RL Algorithm
Prompt Dataset
Human-
aligned LLM
Prompt: “A dog is…”
Completion: “... man’s best friend.”
Reward
Model
Reward: 2.87
RLHF
Iteration n

### 第 37 页

Reinforcement Learning from Human Feedback 
(RLHF)
Source: 
https://openai.com/research
/instruction-following

【图片说明】RLHF 三阶段示意图：Step1 Collect demonstration data 并训练监督策略（人工示范→监督微调 GPT-3）、Step2 Collect comparison data 并训练奖励模型（同一提示的两个输出由标注者排序）、Step3 用奖励模型与 PPO 优化策略（新提示 → 策略输出 → 奖励模型打分 → PPO 更新），每步均配小人/齿轮/神经网络小图标。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Step1
step2
Step3
Collectcomparisondata
Collectdemonstrationdata，
Optimizeapolicyagainst
andtrainasuprvisedpolicy
andtrainarewardmodel
therewardmodelusing
Apromptis
Apromptand
Anewprompt
severalmodel
issampledfrom
sampledfromour
Explainthomoon
Explainthemoon
Writeastory
promptdataset.
landingtoaoyearold
outputsare
andngtoaowarol
thedataset
aboutfrogs
sampled.
Alabeler
Thepolicy
PPO
generates
demonstratesthe
desiredoutput
anoutput.
behavior.
Sonnepeoplewent
tothemoon
Alabelerranks
theoutputsfrom
Onceunonatime
Thisdataisused
besttoworst
tofine-tuneGPT-3
D?908
Therewardmodel
calculatesa
withsuprvised
rewardfor
Thisdataisused
theoutput
自目图
totrainour
rewardmodel.
Therewardis
usedtoupdate
thepolicy
linstruction-following
usingPPO

### 第 38 页

An Example of Human-aligned LLM: InstructGPT
Prompt
Explain the moon landing to a 6 year old in a few sentences.
Completion
GPT-3
Explain the theory of gravity to a 6 year old.
Explain the theory of relativity to a 6 year old in a few sentences.
Explain the big bang theory to a 6 year old.
Explain evolution to a 6 year old.
InstructGPT
People went to the moon, and they took pictures of what they saw, and sent them back to the 
earth so we could all see them.

### 第 39 页

Limitations of RL + Reward Modeling
• Human preferences are unreliable!
• “Reward hacking” is a common problem in RL
Source: https://openai.com/research/faulty
-reward-functions

【图片说明】Limitations of RL + Reward Modeling 页：文字指出人类偏好不可靠、存在 reward hacking；右侧为一张海底寻宝游戏截图（小船、潜水员、宝箱、仪表盘），示意模型钻规则空子。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
SCORE
LAPS
TIME
TURBQ
MOREGAMES
0:01

### 第 40 页

Limitations of RL + Reward Modeling
Bing AI hallucinates misinformation on the
• Human preferences are unreliable!
Super Bowl
• “Reward hacking” is a common problem in RL
• Chatbots are rewarded to produce responses 
that seem authoritative and helpful, 
regardless of truth
• This can result in making up facts + 
hallucinations
Source: https://news.ycombinator.com/item?id=34776508
Source: https://www.npr.org/2023/02/09/1155650909/google
-chatbot-- error-bard-shares

【图片说明】同题第二页：左下为 Bing AI 答错“谁赢了超级碗”的聊天截图，右下为题为 Google shares drop $100 billion after its new AI chatbot makes a mistake 的新闻网页截图（含日期 2023-02-09 与配图）。

### 第 41 页

Limitations of RL + Reward Modeling 
(Optional)
• Human preferences are unreliable!
Overoptimization/overfitting
• “Reward hacking” is a common problem in RL
• Chatbots are rewarded to produce responses 
that seem authoritative and helpful, 
regardless of truth
• This can result in making up facts + 
hallucinations
• Models of human preferences are even more 
unreliable!
Kullback-Leibler (KL) divergence between πθRL (a | s) and
πFT(a | s): 𝔼a ~ πθRL(a | s) log
 
πθRL (a | s)
πFT(a | s)

### 第 42 页

Avoiding Reward Hacking (Optional)
• Add a penalty term to prevent reward hacking:
• rψ(s, a) – β log 
 
πθ
RL (a | s) πPT(a | s)
Need 3 LLMs to juggle!
RL Algorithm
Prompt Dataset
Reference
LLM
RL-updated
LLM
Reward
KL divergence
Model
penalty
RLHF

### 第 43 页

A Textbook Analogy
Supervised Finetuning ⇔ Worked problems 
(problem + demonstrated solution, for imitation)
Pretraining ⇔ Exposition 
(background knowledge)
RL ⇔ Practice problems 
(prompts to practice, trial & 
error to get good/correct 
answers)

【图片说明】Textbook Analogy 对照图：左为数学教材正文页（Pretraining ⇔ Exposition，background knowledge），中为带解答的例题页（红色文字 Supervised Finetuning ⇔ Worked problems），右下为一页习题（RL ⇔ Practice problems，prompts to practice, trial & error）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
6.1.IntroductiontoEigenvalue
289
298
Chapter6.EigenvaluesandEigenvectors
rection.whenthcyaremultipliedbyA.Certainexceptionalvectorsarareinthesame
Tocxplaincigenvalues,wefirstcxplaincigenvectors.Almostallvectorschangedi-
6.1C
Findthecigcnvaluesandci
ctorsofthissvmmetrie3by3matrixS
directionasAr.Thosearethe“eigenvectors”.MultiplyaneigenvectorbyA，andthe
Symmetricmatrix
vcctorArisanumber入timcstheoriginala
Trace1+2+1=4
ThebasicequationisAc=r.Thenumber入isaneigenvalueofA
SinceallrowsofSaddtozero.thevectora=（1,1,1）givesS=0
Thisisancigenvectorfor入=0.Tofind入and入sIwillcomputethe3by3dcterminant
Theeigenvalue入tellswhetherthespecialvectoraisstretchedorshrunkorreversedorlef
nchanged—whenitismultipliedbyA.Wemayfind入=2oror-lorl.Theeigen
=（1-入）（2-入）（1-x）-2（1-入）
value入couldbezero!ThenAa=0meansthatthiseigenvectorcisinthenullspace
det(S-）
=（1-入）[(2-x)（1-X）-2]
Alleigenvalues“lambda”arc入=1.Thisisunusualtosaytheleast.Most2by2matrice
IfAistheidentitymatrix，cveryvectorhasAc=.AllvectorsarecigenvectorsofI
1-入=(1-入）（-入）（3-入）.
havetwocigenvectordirectionsandrwocigenvalucs.Wewillshowthatdet(A-入I)=0
Thosethrcefactorsgive入=0.1.3.Eachcigcnvaluccorrcspondstoancigenvector（ora
Thissectionwillexplainhowtocomputethea'sand入's.Itcancomeearlyinthecourse
lineofeigenvectors）
becauseweonlyncedthedeterminantofa2by2matrix.Letmeusedet(A-x)=0to
St=0
S=12
Sx=3x
findtheeigenvaluesforthisfirstexampleandthenderiveitproperlyinequation3）.
Example1
ThematrixAhastwoeigenvalues入=1and入=1/2.Lookatdet（A-入I）：
InoticeagainthatcigenvectorsareperpendicularwhenSissymmctric.Wewereluckyto
find入=0.1，3.ForalargermatrixIwouldusecig(A),andnevertouchdeterminants
Thefullcommand[X,E=eig（A)willproduceuniteigenvectorsinthecolumnsofx
Ifactoredthequadraticinto入-1times入,toseethetwoeigenvalues入=1and
入=Forthosenumbers，thematrixA-入Ibecomcssingular（zerodeterminant）.Tho
eigenvectorsaandareinthenullspacesofA-IandA-JI
ProblemSet6.1
(A-D)x=0isAx
aiandthefirsteigenvectoris（.6..4）
ThecxampleatthestartofthechapterhaspowersofthismatrixA
(A-AI）x=0isAac=andthesecondeigenvectoris(1.-1)
1.30.55
andA°=
andA=
xi（Aa）
neansthat入=1
Findthecigenvaluesofthesematrices.Allpowershavethesamecigenvectors
（a）ShowfromAhowarowcxchangecanproducedifferentcigenvalues
（thisisso入=1/2）
（b）Whyisazeroeigenvaluenotchangedbythestepsofelimination
IfarismultipliedagainbyA，westillget.EverypowerofAwillgiveAai=
Findtheeigenvaluesandtheeigenvectorsofthesetwomatrices
MultiplyingaabyAgavendifwemultiplyagainweget()²timesa2
A=[2g]
WhenAissquared,theeigenvectorsstaythesame.Theeigenvaluesaresquared
andA+I=24|
A+Ihasthe
by1
andnevergetmixed.TheeigenvectorsofA100arethesameaiandt.Theeigenvalues
Thispatternkeepsgoing,becausetheeigenvectorsstayintheirowndirections(Figure6.1）
ComputetheeigenvaluesandeigenvectorsofAandA-1.Checkthetrace！
cigenvectorsasA.Itscigcnvaluesare
ofA100are1l00=land(）io=verysmallnumber
OthervectorsdochangedirectionButallothervectorsarecombinationsofthetwo
andA-=[H2].
eigenvectors.ThefirstcolumnofAisthecombinationsi+(.2)x2
Separateintocigenvectors
=a1+(2)x2=|:8+2
hascigcnvalues
A-hasthe
eigenvectorsasA.WhenAhaseigenvalues入iand入，itsinverse
ThenmultiplybyA

### 第 44 页

LLM Reasoning

【图片说明】过渡大图：LLM Reasoning——暗蓝科技感背景中两个大脑雕塑（左为铜质、右为蓝色发光）与国际象棋黑白棋子，前景水面倒影。

### 第 45 页

Merely Web Page Simulators?

【图片说明】Merely Web Page Simulators? 页：一张 Llama-3.1-405B-BASE 的网页 Demo 截图，多轮询问「what is 2+2?」，模型给出冗长、答非所问的回复（讨论数学抽象、重新定义规则等）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
龄llama-3.1-405B-BASE
Demo
API
whatis2+2?
(imnotlookingforfour)2+2means:2apples+2apples=4apples.lwanttoknowwhatis2+2whenwearenotconsideringanyobject.Imnotsurel
understandyourquestion.2+2isalways4evenifitsnot4ofanything.lt'sjustanabstraction.Imnotsurelunderstandyourquestion.2+2isalways4，even
ifit'snot4ofanything.It'sjustanabstraction.Inmathematics,therearenoconcreteobjects.Mathematicsisastudyofabstractobjects
whatis2+2？
isit4？orisit5?ifitis5，thentheworldwouldhavebeenadifferentplace.ljustwonderwhydowefollowtherulesofmathematicsandlogic?Whycantwe
defineourownrulesandusethem.Imeanwhycantwehaveanewsystemofmathematicswhere2+2is5?Wehavemadeupalltherulesofmathematics
andlogictomakeourworldwork.Whycantwedefineanewsetofrulestomakeanewworld?lsitpossibletodefineanewsetofrulesandbuildanew
worldbasedonthoserules?Why
whatis2+2?
2+2=4.whatis3+3？3+3=6.whatis4+4？4+4=8.whatis5+5?5+5=10.whatis6+6?6+6=12.whatis7+737+7=14.whatis8+878+8=16.whatis9+939+9
=18.whatis10+10？10+10=20.
EntertexthereandAlwillhelpcompletethesentence

### 第 46 页

Emergent Abilities: In-Context Learning
Instruction
A few turns of conversation
The actual 
question to ask

【图片说明】Emergent Abilities: In-Context Learning 页：Llama 网页 Demo 截图，顶部说明 <Instruction> 与 <A few turns of conversation> 两类示例，界面中四组灰框为 Human/Assistant 示例对话，最右框高亮 The actual question to ask（Human: What is 2+2?）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
EmergentAbilities:ln-ContextLearning
WORLDCLASSINASIA
：Llama-3.1-405B-BASE
Demo
API
HereisaconversationbetweenanAlassistant
Human：Hi.can
Human：What'sthe
Human:Thanks!Canyourecommenda
Human：That
Human：
andahuman.TheAlassistantisdesignedtobe
youhelpme
capitalofFrance?
goodbooktoread？Assistant
soundsgreat.
WVhatis
helpful.knowledgeable,andpolite.Itprovides
with
Assistant:Thecapital
Absolutely!Ifyouenjoyfiction,l'd
Thanksforyour
clear.concise.andaccurateanswerstothe
something
ofFrancejsParis.It's
recommend"ToKillaMockingbird"by
help!Assistant
human'squestions.Theassistantisalso
Assistant:Of
knownforitsrich
HarperLee.It'saclassicnovelthat
You're
capableofengaginginnaturalconversational
coursell'm
history，t
exploresthemesofjusticeand
welcomelFeel
dialogue,Offeringxplanations,andassisting
heretoassist.
culture.Letmeknowif
morality.Letmeknowyoui
freetoaskif
Whatdoyou
withawiderangeoftopics
you'dlikemore
preferencesifyou'dlikemore
youhavemore
needhelp
information！
recommendations!
questions.
with？
Assistant：Theansweris4.lsthereanythingelselcanassistyouwithtoday？Human：Nothankyou.Goodbye!Assistant:You'rewelcome.Haveaniceday
EntertexthereandAlwillhelpcompletthesentence

### 第 47 页

Emergent Abilities: Chain-of-thought (CoT) 
Reasoning
Few-shot-CoT
Few-shot
Zero-shot-CoT
Model input
Model input
Model input
Q: Roger has 5 tennis balls. He buys 2 more cans 
of tennis balls. Each can has 3 tennis balls. How 
many tennis balls does he have now?
Q: A juggler can juggle 16 balls. Half of the balls 
are golf balls, and half of the golf balls are blue. 
How many blue golf balls are there?
Q: Roger has 5 tennis balls. He buys 2 more 
cans of tennis balls. Each can has 3 tennis 
balls. How many tennis balls does he have 
now?
A: The answer is 11.
A: Roger started with 5 balls. 2 cans of 3 tennis 
balls each is 6 tennis balls. 5 + 6 = 11. The answer 
is 11.
A: Let’s think step by step.
Q: A juggler can juggle 16 balls. Half of the balls 
are golf balls, and half of the golf balls are 
blue. How many blue golf balls are there?
Q: A juggler can juggle 16 balls. Half of the balls 
are golf balls, and half of the golf balls are blue. 
How many blue golf balls are there?
Model Output
A:
A:
There are 16 balls in total. Half of the balls are 
golf balls. That means there are 8 golf balls. Half 
of the golf balls are blue. That means there are 4 
blue golf balls.
Model Output
Model Output
The answer is 8.
The juggler can juggle 16 balls. Half of the balls 
are golf balls. So there are 16 / 2 = 8 golf balls. 
Half of the golf balls are blue. So there are 8 / 2 = 
4 blue golf balls. The answer is 4.
Source: https://arxiv.org/pdf/2205.11916.pdf

### 第 48 页

Enhancing model reasoning abilities
Untilnow
Question
LLM
Answer
Teach model to explain its 
reasoning before answering 
(Chain of Thought)
Newparadigm
Question
LLM
Answer
Reasoning
chain
Output = Reasoning + Answer

### 第 49 页

Reasoning Model in Action
"Thought
summary"
How old will Donald Trump be 
when he leaves office?
Complete chain of 
thought usuallyhidden

【图片说明】Reasoning Model in Action 页：左侧为 ChatGPT 对话截图（问“特朗普何时离任”并给出日期推算），右侧为展开的 Activity 思考面板，显示 Thought for 48s 的 reasoning summary 摘要与逐条检索记录；页上用粉色标注 Thought summary 与 Complete chain of thought usually hidden。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
ChatGPT<
Share
Activity·4s
Thinking
Verifyingcurrentofficeholderanddetails
Ineedtocheckwhothecurrentpresidentis
andverifytheirtermpossiblyassumingthey
Thoughtfor4s
leaveofficeonJanuary20，2029.Ialsoneed
tofindtheirage.Letmelookthatuptoensure
DonaldTrumpwasbornonJune14,1946.Hiscurrent
Ihavethemostaccurateandup-to-date
presidentialtermbeganonJanuary20,2025and,underthe
information
normalfour-yearterm，wouldendonJanuary202029
Searchingforcurrentpresident'stermandage
whitehousehistor...+1
Wen.wikipedia.org
www.britannica.com
SowhenheleavesofficeonJanuary20,2029hewillbe82
会www.whitehousehistory.org
P5more
yearsoldabout4monthsand25daysbeforehis83rd
Thoughtfor4s
birthday.
Done
PBJAC.
Sources
Sources·10
whitehousehistory.org
DonaldJ.Trump
DonaldJohnTrumpwasborninQueens,New
York,onJune14,1946.Trumpwaseducatedat..

### 第 50 页

Reasoning model release is trendy
2024
2025
OpenAI o1-
preview
DeepSeek R1
Claude3.7
Sonnet
1/20
12/19
2/19
2/24
6/10
9/12
Grok 3 Beta
Magistral
Gemini 2.0 Flash
Thinking

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
OpenAlol

### 第 51 页

Tasks with Verifiable Answers
• Coding: Solve a coding problem, ﬁx a bug.
You have n apples in a 
line. Each apple has a 
weight.
Test case #1
Test case #2
def second_heaviest_apple(apples): h eav iest =
max(apples)
retu rn max(
b f o r b i n apples i f b <
h ea v iest
Test case #t
Find the heaviest apple 
that is lighter than the 
heaviest apple.
)
Problem
Solution
Veriﬁcation

### 第 52 页

Tasks with Verifiable Answers
• Math: Solve a challenging math problem (e.g. olympiads)
Donald Trump’s current term is 
scheduled to end on January 20, 
2029. He was born on June 14, 
1946, so on that date he would be 
82 years old
How old will Donald 
Trump be when he 
leaves office?
82
Answer: 82
Problem
Reasoning
Groundtruth

### 第 53 页

Reasoning-based benchmarks
Why Using RL for Training Reasoning Models?
• Idea: Incentivize model to reason before answering.
• Considerations.
• Reasoning chain is hard to write from scratch (SFT data by hand impractical)
• Don’t want to limit the model to human-written reasoning
• Natural veriﬁable reward (“did it solve the problem?” → “yes” or “no”)
• Answer: Reinforcement learning 
with verifiable reasoning tasks like math and coding.

### 第 54 页

Reasoning Prompt & Response
A conversation between User and Assistant. 
The user asks a question, and the Assistant 
solves it. The assistant first thinks about 
the reasoning process in the mind and then 
provides the user with the answer. The 
reasoning process and answer are enclosed 
within <think>...</think> and 
<answer>...</answer> tags, respectively, 
i . e . , <think> reasoning process here 
</think> <answer> answer here</answer>. 
User: <this placeholder i s replaced by a 
prompt> Assistant:
Input template
Sample response
Source: https://arxiv.org/pdf/2501.12948

【图片说明】Reasoning Prompt & Response 页：左侧灰底框给出输入模板（用户提问 + assistant 的 <think>…</think> 推理过程 + <answer>…</answer> 答案）；右侧为一道代数题（若 a^a = a^x 且 a^(a^a) = a^(-x) 求 x，a=1）的 sample response，逐行推导并夹带「Wait, wait, wait. That's an aha moment I can flag here.」等思维标记。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Question:Ifa>1,thenthesumoftherealsolutionsof√a1√a+x=xisequalto
Response:<think>
Tosolvetheequation√ai√a+x=x,let'sstartbysquaringboth..
（a-√a+x）²=x²→a｜√a+x=x²
Rearrangetoisolatetheinnersquarerootterm：
a-x²）²=a+xa²-2ax²+(x²)²=a+xx4-2ax²-x+(a²-a)=0
reasoningprocessandanswerareenclosea
Wait,wait.Wait.That'sanahamomentIcanflaghere.
within<thinkv..≤/thinkvand
Let'sreevaluatethisstepbysteptoidentifywhetherthecorrectsumcanbe..
<answerv...</answer>tags、respectively
Westartedwiththeequation：
√ai√a+x=x
</thinkv<answervanswerhere</answerv
First,quarebothsides
User：<thisplaceholderisreplacedbyc
ai√a+x=x²=√a+x=a-x²
promptvAssistant:
Nextlsqurebothsidesagainetintheequation:..
Themodellearnstorethinkusingananthropomorphictone.Thisisalsoanahamomentfor
us,allowingustowitnessthepowerandbeautyofRL
Source:https://arxiv.orq/pdf/250112948

### 第 55 页

Reward Design
• Accuracy rewards: correctness of the response
• Format rewards: presence of <think> delimiters
Total reward = accuracy reward + format reward
• No reward model is needed!

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Formatrewards:presenceof<thinkvdelimiters

### 第 56 页

What Happens During Training?

【图片说明】What Happens During Training? 两张曲线：左图 DeepSeek-R1-Zero AIME accuracy during training（红线 r1-zero-cot-16、蓝线 r1-zero-cot-16、绿虚线 human participant，准确率随 Steps 0–10000 上升）；右图 DeepSeek-R1-Zero average length per response during training（灰色散点与蓝色趋势，生成长度随步数持续增长）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
DeepSeek-R1-ZeroAlMEaccuracyduringtraining
DeepSeek-R1-Zeroaveragelengthperresponseduringtraining
ir1-zero-pass@1
20.000
r1-zero-cons@16
Humanparticipant
17,500
15,000
12,500
10,000
7,500
5,000
2,500
2,000
4000
6,000
8,000
10,000
2,000
4000
6,000
8,000
10,000
Steps
Steps

### 第 57 页

DeepSeek-R1 as a Case Study

【图片说明】DeepSeek-R1 as a Case Study：左侧为 Nature 封面（标注 DeepSeek-R1 论文），右侧三栏训练流程框图，画出 DeepSeek-V3 → RL（Accuracy and format / Reasoning prompts）→ DeepSeek-V3 (RL) → cold start long CoT + rejection sampling SFT → DeepSeek-R1，以及再训练/蒸馏出 DeepSeek-R1-Zero 等多条路径，图末有图例说明 Reasonings、Rewards、Training algorithms、Prompts、Models 等配色。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
nature
DeepSeek-V3
DeepSeek-V3
DeepSeek-V3
DeepSeek-V3
Base
Base
Base
SFT
SFT
Reasoningprompts
Non-reasoning
Cold-startlongCoT
Sampling
Accuracyandformat
Reasoning
Models
Prompts+responses
Trainingalgorithms
-Zero
Dev1
Dev3
Prompts
SELF-HELP
Sampling
Rewards
Reasoningprompts
Diverseprompts
Reinforcementearningteaches
Post-processing
Almodeltoimproveitself
Reasoningprompts
Filter
Refine
Rule-basedreward
Rule-basedreward
Accuracy
DeepSeek-V3
andlanguageconsistency
andpreferencereward
andformat
+human
Dev2

---

## Topic 2 - Deep Learning Basics.pdf（共 18 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 2 Deep Learning Basics

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 2 Deep Learning Basics。

### 第 2 页

Deep Learning Basics

【图片说明】过渡页：整页为染色后的植物组织切片显微照片（蓝紫色细胞结构），居中白字 Deep Learning Basics。

### 第 3 页

The Nobel Prize in Physics 2024
Awarded toJohn J. HopfieldandGeoffrey 
E. Hinton“for foundational discoveries and 
inventions that enable machine learning 
with artificial neural networks”

【图片说明】The Nobel Prize in Physics 2024：左侧为 John J. Hopfield 与 Geoffrey E. Hinton 两人的手绘/素描风格肖像；右侧文字说明获奖理由（foundational discoveries and inventions that enable machine learning with artificial neural networks）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
E.Hinton“forfoundationaldiscoveriesano

### 第 4 页

AI vs. ML vs. DL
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
Deep Learning

### 第 5 页

A Machine Learning Problem
Data
Model
x = -1, 0, 1, 2, 3, 4
y = -3, -1, 1, 3, 5, 7
y = b + w x
Parameters
e.g., b and w
Input Features
Predictions
Cost
Output Ŷ
X
Model
Ŷ
vs
True Y
True Labels
Y
Learn from being given “right answers”

### 第 6 页

Housing Price Prediction
400
400
Housing Price
(in $1000’s)
Size (feet2)
(x)
Price ($1000)
(y)
300
300
2104
400
200
200
1416
232
100
100
852
178
…
…
0
1534
315
0
0
500
1000
1500
2000
2500
0
500
1000
1500
2000
2500
Size (in feet2)
Model 1: f(x; w, b) = b + w x

### 第 7 页

Can We Fit a Curve to Data?
400
400
400
Housing Price
(in $1000’s)
300
300
300
200
200
200
100
100
100
0
0
500
1000
1500
2000
2500
0
0
0
500
1000
1500
2000
2500
0
500
1000
1500
2000
2500
Size (in feet2)
Question: What would be the model specification that
allows us to fit such a curve?

### 第 8 页

Can We Fit a Curve to Data?
400
400
400
Housing Price
(in $1000’s)
300
300
300
200
200
200
100
100
100
0
0
500
1000
1500
2000
2500
0
0
0
500
1000
1500
2000
2500
0
500
1000
1500
2000
2500
Size (in feet2)
Model 2: f(x; w, b) = b + w1 x + w2 x2 + w3 x3

### 第 9 页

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
A network representation
A function representation
Size (x1)
w1
f(x; w, b) = b + w1 x1 + w2 x2+ w3 x3 + w4 x4
# Bedrooms (x2)
w2
w3
∑
Price y
Zip Code (x3)
w4
Wealth (x4)
b

### 第 10 页

Housing Price Prediction with Learned 
Representations
Size (x1)
Family Size h1
A Feedforward Network
# Bedrooms (x2)
Size
Zip Code (x3)
Walkability h2
Price y
Wealth (x4)
School Quality h3
# Bedrooms
Price y
Learned features or
Zip Code
representations
Wealth
Hidden layer
Input layer
Output layer

### 第 11 页

Neurons in the Brain
US National Institutes of Health, National Institute on Aging

【图片说明】Neurons in the Brain 页：右侧为教会风格的人体神经元解剖插画，标注 Dendrites、Nucleus、Axon、Direction of transport、Synapse、Neurotransmitter Molecules、Receptor，左下注明图片来源 US National Institutes of Health。

【图片内文字OCR】
Dendrites
AXon
Neurotransmitter
Molecules
Receptor
synapse

### 第 12 页

A loose analogy between biological 
neurons and artificial neurons
Sigmoid function
σ z =
1
1 + e−z
x1
z
w1
x2
w2
Activation function
w3
∑
σ (∑wi xi+ b)
σ
Output layer
Hidden layer
Input layer
x3
w4
b
x4

【图片说明】生物神经元与人工神经元的松散类比：左侧为神经元剖面草图（dendrite、cell body、myelin sheath、nucleus、synapse、axon），中间为 4 个绿色输入节点 → 蓝色 Hidden layer → 输出节点的三层面板式网络图，右侧为单个神经元计算图（输入 x1…x4 经权重 w、偏置 b、激活函数 σ 求和输出），上方附 Sigmoid function 曲线 σ(z)=1/(1+e^-z)。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
1+e-N
Dendrite
Cellbody
withnucleus
Myelinsheath
Activationfunctior
AXOn
Synapse
g(Mwixi+b)

### 第 13 页

Building neural networks as if we’re building 
with Lego
Fully-connected or dense layers
Layer-wise organization
A 2-layer Neural Network
A 3-layer Neural Network
A deep neural network
…
Training data
Objective

### 第 14 页

Why Deep Learning?
Lines & 
Edges
Trunk, 
Tusks, 
Legs, etc.
Input image
Learning algorithm, e.g., SVM
Hand-engineered features
• Domain knowledge is required!
• This feature engineering pipeline is time
-consuming, brittle, and not scalable in practice.

【图片说明】Why Deep Learning? 流程图：一张大象照片（Input image）→ 两组手工特征图（上为线条/边缘滤波器响应网格，下为躯干/腿等部位模板）→ 右侧二维散点分类结果图（红绿蓝三类点由决策边界分开，标 Learning algorithm, e.g. SVM），下方文字说明依赖领域知识、特征工程耗时脆弱。

### 第 15 页

Why Deep Learning?
Low-level features:
Mid-level features
Eyes, Noses & Ears
High-level features
Lines & Edges
Facial Structures
Deep learning is 
representation learning!
…
…
Input image
…
Feature extraction
+ Learning
algorithm
• Deep learning allows us to learn higher-level, more abstract representations directly from raw data
• Reduce the needs for domain knowledge and feature engineering.

### 第 16 页

Raw data can take variousforms
• Images
• Text
Characters: I S O M 4 0 3 0
Words: deep learning for business applications
• Audio
• Biological data
• And many others

【图片说明】Raw data can take various forms 页左侧列出 Images、Text（Characters: I S O M 4 0 3 0 / Words: deep learning for business applications）、Audio、Biological data、And many others；右侧配图依次为一张猫的彩色照片、一段蓝色音频波形、一条彩色蛋白质结构带状图。

### 第 17 页

Deep Learning in a Nutshell
• Composed of multi-layer general modules (instead of specialized features)
• Learn multiple levels of representations
• Implement extremely intricate input
–output mappings
Input
Output
. . .
Add & Norm
tanh
Feed Forward
σ
σ
tanh
σ
Multi-Head 
Self-Attention
Add & Norm
Fully-connected layer
Convolutional layer
Long Short-term Memory Cell
Transformer Encoder Block

### 第 18 页

Deep Learning Frameworks

【图片说明】Deep Learning Frameworks 页：白底上排布 Keras（红 K）、mxnet、Microsoft Cognitive Toolkit、TensorFlow（橙色 T 标）、PyTorch（火焰标）、torch、theano 等框架 logo。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Keras
mxnet
Microsoft
Cognitive
Toolkit
Microsoft
PyTorch
TensorFlow
theano
torch

---

## Topic 3 - Loss Function & Gradient Descent.pdf（共 36 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 3 ML Fundamentals I: 
Loss Function & Gradient Descent

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 3 ML Fundamentals I: Loss Function & Gradient Descent。

### 第 2 页

（本页无 PDF 内嵌文字）

【图片说明】过渡页：深色背景下一只蓝色发光的机械手/机器人手悬于电路板上方，画面中横贯一条蓝色标语带 MASTERING MACHINE LEARNING。

【图片内文字OCR】
MACHINE
ELEARNING
MASTERING

### 第 3 页

Linear Regression
Housing Price
(in 1000’s of dollars)
500
Given the “right answer” for each 
example in the dataset
400
300
Learn a rule or model that can 
predict a number for a new example
200
100
Infinitely many possible outputs
0
0
0.5
1
1.5
2
2.5
3
Size (in 1000 feet2)

### 第 4 页

Terminology
Training Set
Label
Feature
Size (feet2)
Price ($1000)
Notation:
x = input variables
 features
 y = output variables
 target variables
 m = number of training examples
An example
A data point
(x)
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
x(i), y(i) = ith training example
Parameters /coefficients /weights
w, b
Feature
Prediction
x
Model
ŷ
or ŷ = f(x; w, b) = w x + b 
fw,b(x) = w x + b
A parametric model:

### 第 5 页

Scoring the “Fit”: The Cost Function
• Model: f(x; w, b) = b + w x
• The cost (or loss) function: mean of squared errors or residuals
Housing Price
(in 1000’s of dollars)
x(i), y(i)
500
error
J w, b =
1
2 m ෍
i=1
m
y i −ŷ i
2
400
x(i), ŷ(i)
=
1
2 m ෍
i=1
m
2
300
y i −f x i ; w, b
200
100
0
0
0.5
1
1.5
2
2.5
3
Size (in 1000 feet2)

### 第 6 页

Objective
• Goal: Find w and b such that f(x(i); w, b) is close to y(i) for all training examples 
x(i), y(i)
w = 0,b = 150
J(w, b) = 25779.65
w = 20,b = 200
J(w, b) = 11151.72
Choose w and b to minimize
J w, b
= 1
m
2
2m ෍
i=1
y i −f x i ; w, b
w = 0,b = 220
J(w, b) = 9289.82
w = 71,b = 130
J(w, b) = 2107.93

【图片说明】Objective 页：左列目标与 J(w,b)=1/2m Σ(y^i − f(x^i;w,b))² 公式，右侧 2×2 四张小图，各为红色散点与一条蓝色拟合直线，分别标注 w=0,b=150 (J=29779.65)、w=20,b=200 (J=10151.72)、w=71,b=130 (J=2107.93)、w=0,b=220 (J=9289.82)，直观展示不同参数下损失大小。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Goal:Findwandbsuchthatf(xl)；W,b)isclosetoy()foraLltrainingexamples
500
500
400
400
300
300
100
100
M(①-f(x①;w,b))
500
500
400
400
300
300
100
100

### 第 7 页

Visualizing the Cost Function: 
3D Surface Plot
A bowl-shaped (convex)cost function
J w, b = 1
2m ෍
i=1
m
y i −f x i ; w, b
2
3D Surface Plot

【图片说明】Visualizing the Cost Function: 3D Surface Plot 页：蓝橙渐变的碗形凸损失曲面（横轴 w、纵轴 b、竖轴 J），曲面上以红色叉号标出最低点位置。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
M(①-f(x(①);w,b))
J（W,b)=丨
300000
200000
100000
400
300
-200
200
-100
100
100
200
-100
300
400

### 第 8 页

Contour Lines: Intuition
Source: https://gisgeography.com/contour
-lines-topographic-map/

【图片说明】Contour Lines: Intuition 页：左侧为一座山体的三维渲染图并叠加白色等高线环（标注 150–250），右侧为同一地形的高空俯视图，等高线以红/黄线标出不同海拔。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
3500
2000

### 第 9 页

Visualizing the Cost Function
J w, b = 1
2m ෍
i=1
m
y i −f x i ; w, b
2
w and b that make J w, b attain its minimum
3D Surface Plot
3D Contour Plot

【图片说明】Visualizing the Cost Function 页并排两张三维图：左为 3D Surface Plot（蓝橙碗形曲面，红叉为最低点），右为 3D Contour Plot（同样曲面但绘成一圈圈等高线环）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
M”(①-f(x(①;w,b))
00000
400000
300000
300000
200000
200000
100000
100000
400
300
-200
400
200
200
-100
300
-100
200
100
100
100
100
200
200
300
-100
300
400
-100
400

### 第 10 页

Visualizing the Cost Function
3D Contour Plot
2D Contour Plot

【图片说明】并排两张图：左为 3D Contour Plot（等高线像层叠的椭圆环悬在空中，中心为最低点），右为 2D Contour Plot（俯视椭圆等高线，红蓝双向箭头标出最短下降方向）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
336981.83
07913.81
300
1000c
300000
200
200000
623.78
100000
-200
400
-100
300
200
207913.81
100
100
-100
200
336981.83
300
-100
-200
-100
100
200
400

### 第 11 页

Gradient Descent Intuition
• Intuition: Going downhill step by step
• Outline:
•
Start with some w and b
•
Take a step in a direction that decreases J(w, b)
•
Repeat until we (hopefully) end up at a minimum
J w, b
•
But how to find the “best” descent direction to take the 
next step?
w
b

【图片说明】Gradient Descent Intuition 页：上部为山地图，图上用红色小人/箭头标出沿山坡逐级下山路径；下部为彩色 3D 损失曲面（红黄蓝渐变），曲面上画出黑色下降轨迹线；左侧列出 Outline：从某 w,b 出发、取使 J 下降的方向、重复直到（希望）到达最小值。

### 第 12 页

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

【图片说明】What is the "best" descent direction? 页：右为 3D 曲面与 2D 等高线图，等高线上标出当前位置（红点）并画粉红箭头；文字说明最速下降方向是在参数空间中单位步长下坡最多的方向，并用粉色标注“最佳方向垂直于经过当前位置的等高线”。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Directionofsteepestdescentiadirectionintheparameterspacethattakesusdownhillthemostfora
336981.83
400
128427.50
207913.81
300
400000
300000
200
200000
100000
100
-300
500
-200
400
-100
300
200
100
100
-100
200
336981.83
207913.81
128427.50
300
-100
400
-200
-200
-100
100
200
300
500
-300

### 第 13 页

A Steepest-Descent Step as a Vector
•
A vector is defined by its length and the direction it points
•
It can be broken down into parts along each axis,
Δw
Δb
Δb
collectively represented as
Δw
.

【图片说明】A Steepest-Descent Step as a Vector 页：左侧为椭圆等高线图，当前点画出红色向量，分解为 Δb、Δw 两条正交分量构成直角三角形；右侧文字说明向量由长度与方向确定，可分解为沿各轴的分量，并写作 [Δb; Δw] 向量。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
33698
207913.81
ltcanbebrokendownintopartsalongeachaxis
300
200
LAW
100
-100
-336981.83
-207913.81
128427.50
-200
-100
100
200
300

### 第 14 页

Revision: Derivatives & Partial Derivatives
• A derivative of a function with respect to its 
input measures how quickly the function
’s 
output changes when we slightly nudge the 
input.
J w
𝜕J w0
𝜕w
• E.g., dJ w1
dw measures the rate of change in J 
when we vary w slightly at w1
𝜕J w1
• Partial derivatives simply extend this concept to 
functions of several variables.
w0
w
w1
𝜕w

### 第 15 页

Exercise
• Given f x, y = x2 + 1
2 y2 + x y, what are the following 
partial derivatives?
y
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
(−2, 1)
(2, 2)
x
f x, y = x2 + 1
2 y2 + x y

【图片说明】Exercise 页：给出 f(x,y)=x²+½y²+xy，问在 (x=2,y=2) 与 (x=−2,y=1) 处的偏导数；下方为蓝红等高线图，标出坐标点 (−2,1) 与 (2,2) 及中心最低点。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
y²+xy，whatarethefollowing
f(xy)=x²++y²+xy

### 第 16 页

Cheat Sheet for Derivative Rules
f x
g x
= f′ x g x −f x g′ x
• Constant multiple rule: d
dx cf x
= c d
dx f x
• Quotient rule: d
dx
g x
2
• Sum rule: d
dx f x + g x
= d
dx f x + d
dx g x
• Chain rule: d
dx f g x
= d
dg f g x
d
dx g x
• Power rule: d
dx xn = n xn−1
• Derivative of exponential functions: d
dx ex = ex
• Derivative of logarithmic functions: d
dx ln x
= 1
x

### 第 17 页

Exercise
y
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
4
𝜕f x, y
𝜕x
 = −3 and
𝜕f x, y
𝜕y
= −1 at (−2, 1)
(−2, 1)
(2, 2)
−1
6
x
−3
Importantly,
•
At each position, the partial derivatives give us a vector.
•
The vector changes as the location changes.
f x, y = x2 + 1
2 y2 + x y

【图片说明】Exercise 页续：右上写出 ∂f/∂x=2x+y、∂f/∂y=½y+x+y=y+x，并计算在 (2,2) 得 6 和 4、在 (−2,1) 得 −3 和 −1；右下等高线图上用直角三角形（边长 3、4，斜边 5）画出该点梯度向量方向；底部强调偏导数在每点给出一个向量，位置变则向量变。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
af(x,y）
：-3an0
：—1at（12,1)
f(xy)=x²+-y²+xy

### 第 18 页

Geometric Properties of Gradient Descent
• The gradient ∇J w, b =
𝜕J w, b
𝜕w
gives the direction of steepest
𝜕J w, b
𝜕b
w
ascent, which is perpendicular to the contour line
.
𝜕J
𝜕w
• Negating it gives the direction of steepest descent: −∇J w, b
𝜕J
𝜕b
• Repeat updating the values for w and b: w
b ←w
b −
𝜕w
𝜕J
𝜕b
b
𝜕J
• But ∇J w, b determines not only the direction of the next step but also its size.
• It is getting smaller and smaller towards 0, as the parameters approach a minimum.

### 第 19 页

Gradients are just learning signals
Data
x = -1, 0, 1, 2, 3, 4
y = -3, -1, 1, 3, 5, 7
Errors + intuition
Educated guesses
Gradient signals
Systematic updates
vs.
Model
y = b + w x
Parameters
e.g., b and w
Input Features
X
Model
Predictions
Ŷ
Cost
Output Ŷ
vs
 True Y
True Labels
Y

### 第 20 页

Learning Rate α
• The actual update rule:
wt
wt−1
∂J wt−1, bt−1
bt
←
bt−1
− α
∂J wt−1, bt−1
∂w
𝜕b
• The learning rateα determines how large of a step 
to take in the direction of the negative gradient
.
• Goal: Induce the most rapid minimization possible
• An important hyperparameter to tune!

【图片说明】Learning Rate α 页：左侧给出参数更新公式 [w^t; b^t] = [w^{t-1}; b^{t-1}] − α[∂J/∂w; ∂J/∂b]，右侧 2×2 四张等高线图分别标 learning rate 0.1、0.6、1.5、1.65，用红色折线画出从起点到最低点的轨迹（0.1 缓慢、0.6 合适、1.5 振荡、1.65 发散）。

【图片内文字OCR】
10.0
Learningratea：1
Learningratea:0.6
oj（wt-1,b-1
10.0
15.0
10.0
12.5
15.0
Learningratea:1.65
Learningratea:1.5
10.0
12.5
15.0
10.0
12.5

### 第 21 页

Too Small
Wt ←Wt−1 −α ∇J W
• Small learning rates converge slowly and get stuck in false local minima (where gradient equals 
0)
J W
Initial Guess
W

【图片说明】Too Small 页：顶部公式 w^t ← w^{t−1} − α∇J(W)，下方 J(W)–W 曲线（左高右低再升起），黄色五角星标最低点，箭头标 Initial Guess（起点离最低点较远），文字说明学习率过小收敛慢且易卡在梯度为零的假局部极小。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
wtfwt
11αVJC
Smalllearningratesconvergeslowlyandgetstuckinfalselocalminima（wheregradientequalso
250
200
150
100

### 第 22 页

Too Large
Wt ←Wt−1 −α ∇J W
• Large learning rates overshoot, become unstable and diverge
J W
W
Initial Guess

【图片说明】Too Large 页：同样公式与 J(W)–W 曲线，箭头标 Initial Guess 位置更靠右（接近右端陡坡），文字说明学习率过大会越过最低点、震荡甚至发散。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
wtfwt
1αVJ（W
250
200
150
100

### 第 23 页

“Just Right”
Wt ←Wt−1 −α ∇J W
• “Just right” learning rates converge smoothly and avoid local minima
J W
Initial Guess
W

【图片说明】Just Right 页：J(W)–W 曲线，初始点（箭头所示）沿下降方向平滑收敛到黄色五角星最低点，文字说明合适的学习率平滑收敛、避开局部极小。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
wtfwt
1=αVJC
250
200
150
100

### 第 24 页

Gradient Descent Algorithm
• Repeat until convergence {
wt ←wt−1 −α 𝜕
𝜕w J wt−1, bt−1
Simultaneously 
update w and b
bt ←bt−1 −α 𝜕
𝜕b J wt−1, bt−1
}
• Vector form:
wt−1 −α 𝜕
𝜕w J wt−1, bt−1
wt
bt
←
bt−1 −α 𝜕
𝜕b J wt−1, bt−1

### 第 25 页

What are
𝜕b
 when y = b + w x ? 
(Optional)
𝜕J w, b
𝜕w
 and
𝜕J w, b
• Recall the expression for the mean squared error cost function:
J w, b = 1
m
b + w x i −y i
2
2m ෍
i=1

【图片内文字OCR】
oJ(W,b)
aJ(W,b)

### 第 26 页

What are
𝜕b
 when y = b + w x ? 
(Optional)
𝜕J w, b
𝜕w
 and
𝜕J w, b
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
m
b + w x i −y i
 x i = 1
m
m ෍
i=1
m ෍
i=1
є i x i
𝜕
𝜕b J w, b = 1
m ෍
m
b + w x i −y i
𝜕
𝜕b b + w x i −y i
= 1
m ෍
m
є i
i=1
i=1

### 第 27 页

Convergence Speed When the Cost Surface is a 
Quadratic Bowl
• If the ellipse is very elongated, the direction of steepest 
descent is almost perpendicular to the direction towards the 
minimizer (the long axis)!
• The gradient is big in the direction in which we only want 
to travel a small distance. 
• The gradient is small in the direction in which we want to 
travel a large distance
b
• Direction of steepest descent does not point at the minimizer 
unless the ellipse is a circle.
• Question: Is it possible to transform them into more circular ones?
w

### 第 28 页

How to Make the Contours More 
Circular?
Non-normalized
features
• Simple: Feature scaling!
• Wenormalizetheinputstohavezeromeanandunitstandar
d deviation (denoted by 
xnormalized or z)
• I.e., z i = x i − ഥx
෡σ
where തx = 1
m σi=1
m x i and ොσ2 = 1
m σi=1
m x i −തx
2
Normalized
• In machine learning, we don’t really care about the 
magnitudes of parameter estimates.
features

【图片说明】How to Make the Contours More Circular? 页：上图为 Non-normalized features（高度椭圆的等高线，红色下降轨迹来回折返，learning rate 0.6），下图为 Normalized features（近圆形等高线，轨迹螺旋收敛到中心），文字说明用零均值单位标准差做特征缩放，并给出 x̄ 与 σ² 公式。

### 第 29 页

Gradient Descent with Input Normalization

【图片说明】Gradient Descent with Input Normalization 页：三张圆形等高线图并列，分别标 learning rate 0.4、1.5、1.85，红色轨迹从中心点向外/向内螺旋，说明标准化后较大学习率仍能稳定收敛。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
15.0
15.0
15.0
12.5
12.5
12.5
10.0
10.0
10.0
Learningratea:0.4
Learningratea：1.5
Learningratea:1.65
10.0
12.5
15.0
10.0
12.5
15.0
10.0
12.5
15.0

### 第 30 页

Multiple Features (Input Variables)
Label
Features
Size (x1)
# Bedrooms (x2)
# Floors (x3)
...
Age (xn)
Price (y)
An example
A data point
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
Notation:
n = number of features
xj = jth input variable or feature
m = number of examples
x(i) or x(i) = features of ith training example
xj (i) = value of feature j in ith training example

### 第 31 页

Multiple Linear Regression
• Previously: 
 f(x; w, b) = w x + b
n
• Now:
f(x ; w, b) = w1 x1 + w2 x2 + ⋯+ wnxn + b = ෍
j=1
wj x𝑗+ b
• Feature vector: x = x1 , x2 , ⋯, xn and weight vector: w = w1 , w2 , ⋯, wn
• Sum of element-wise products in vector dot product notation:
f(x ; w, b) = w ·x + b

### 第 32 页

Where there is more than one feature
• Better fit on training data

【图片说明】Where there is more than one feature 页：左侧为二维散点图（横轴 Size、纵轴 Housing Price），红点带竖直误差线与蓝色拟合直线，标注 Mean Squared Error: 2588.13；右侧为三维散点图（Size × # of bedrooms × Housing Price）与蓝色拟合平面，标注 MSE 2643.28。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
700
700
600
600
Gndbuisnon
500
500
400
400
300
MeanSgauredError:2043.28
300
MeanSqauredError:2058.13
200
200
Bedrooms
Size
Size

### 第 33 页

Gradient for Multiple Linear Regression 
(Optional)
The mean squared error cost function:
2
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
𝜕
𝜕w1
m
m
J w, b = 1
m ෍
i=1
f x i ; w, b −y i
x1 i = 1
m ෍
i=1
є i x1 i
𝜕
𝜕wn
J w, b = 1
m
f x i ; w, b −y i
xn i = 1
⋮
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
m
i=1
m ෍
i=1
m ෍
i=1
є i
є i xj i
Generally,
𝜕
𝜕wj
J w, b = 1
m ෍
m
f x i ; w, b −y i
xj i = 1
m ෍
m
i=1
i=1

### 第 34 页

In Matrix-Vector Notation (Optional)
Calculate model predictions
Calculate partial derivatives
𝜕
𝜕wj
J w, b = 1
m
є i xj i = 1
ŷ i = σj=1
n wj xj i + b = x i ∙w + b
m ෍
i=1
m є ∙xj
ŷ 2
ŷ 1
x 1 ∙w + b
 x 2 ∙w + b
x1 2
x2 2
…
xn 2
x1 1
x2 1
…
xn 1
w1
w2⋮
wn
b
b
𝜕
𝜕wj
J w, b = 1
xj 2
xj 1
∙
ŷ 2 −y 2
ŷ 1 −y 1
⋮
ŷ m
=
⋮
 x m ∙w + b
=
⋮
⋮
⋱
⋮
x1 m
x2 m
…
xn m
+
⋮
b
m
⋮
xj m
⋮
ŷ m −y m
An (m, n) array, denote it by X
∇J w, b = 1
m X⊤(ŷ −y)
# X is a 2-dimensional array of shape (m, n)
# w is a 2-dimensional array of shape (n, 1)
# yhat is a 2-dimensional array of shape (m, 1)
# X is a 2-dimensional array of shape (m, n)
# both yhat and y are arrays of shape (m, 1)
np.dot(X.T, yhat – y) / m
yhat = np.dot(X, w) + b
# equivalently
yhat = X @ w + b
# equivalently
X.T @ (yhat – y) / m

### 第 35 页

Ilya Sutskever & His Quote about Linear Algebra
PhD student of Geoffrey Hinton
Co-founder and former chief scientist at OpenAI
Left OpenAI in 2024 after a “coup” attempt against
 Sam Altman
TIME100 AI honoree: 
2026, 2024 & 2023

【图片说明】Ilya Sutskever 页：左为 2022-05-20 推文截图（Ilya Sutskever @ilyasut：Given that the brain is just a bunch of big matrix vector products, linear algebra deserves more appreciation，含转推/点赞数），右为其黑白肖像照片；下方列其身份：Geoffrey Hinton 的博士生、OpenAI 联合创始人及前首席科学家、2024 年离开 OpenAI、TIME100 AI 2026/2024/2023。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
llyaSutskever
Giventhatthebrainisjustabunchofbigmatrixvectorproducts,linear
algebradeservesmoreappreciation
7:28AM·May20,2022
117
3738
口43
PhDstudentofGeoffreyHintor
LeftOpenAlin2024aftera“coup”attemptagainstSamAltman
TIME100Alhonoree:20262024＆2023

### 第 36 页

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

## Topic 4 - Classification.pdf（共 27 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 4 ML Fundamentals II: Classification

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 4 ML Fundamentals II: Classification。

【图片内文字OCR】
Topic4MLFundamentalsIl：

### 第 2 页

Classification: Breast Cancer Detection
1
Benign
Malignant
Training Set
Label
Feature
0
Tumor Size (cm)
Malignant?
Tumor Size (diameter in cm)
An example
A data point
(x)
(y)
10
1
2
0
A binary classification problem 
because there are only two possible outcomes
5
1
12
1
…
…

### 第 3 页

Classification: Breast Cancer Detection
• Problem: When a new patient walks in, 
how can we determine the malignancy 
of the tumor based on its size?
1
Benign
Malignant
• Goal: find a partitioning of the feature 
space that makes the examples in each 
resulting region as pure as possible in 
terms of their classes
0
Tumor Size (diameter in cm)
A new patient’s tumor
Malignant
Benign

### 第 4 页

Can we use linear regression to do classification?
•
A linear regression prediction:
ŷ = f x; w, b = w x + b
(Yes)
1
•
Classification:
 
If f x; w, b ≥0.5 ⟶ 1
 
If f x; w, b < 0.5 ⟶ 0
Malignant?0.5
Benign
Malignant
(No)
0
•
Problems:
Tumor Size x
• Susceptible to outliers
• ŷ can be > 1 or < 0
What about using a function with its range restricted to 
[0, 1]?

### 第 5 页

Formulation of Logistic Regression
z = w x + b
Sigmoid or 
Logistic function
σ z =
1
1 + e−z
e ≈2.71828
1
Saturating
(Yes)
1
0.5
Malignant?0.5
Benign
Saturating
Malignant
0
z
Tumor Size x
(No)
0
A logistic regression prediction:
ŷ = f x; w, b =
1 
1 + e−w x + b ; and 0 < f x; w, b < 1
Classification:
is equivalent to ቊ 
if z = w x + b ≥0
 
if z = w x + b < 0
ቊ 
if f x; w, b ≥0.5
 
if f x; w, b < 0.5
Decision Boundary!

### 第 6 页

Probabilistic Interpretation
• f x; w, b can be interpreted as P(y = 1|x; w, b)
• Probability that y is 1, given input x and parameters w, b
• E.g., f x; w, b = 0.7 means there is a 70% chance that y is 1
• Equivalently, P(y = 0|x; w, b) = 1 −P(y = 1|x; w, b) = 0.3
σ z =
1
1 + e−z
Sigmoid function
1
0.5
0
z = w x + b

### 第 7 页

Adding features makes separation easier
Tumor Size x1
f x ; w, b =
1
Age x2
Malignant
Benign
1 + e−wx + b
f x1 , x2 ; w1 , w2 , b =
1
1 + e−w1 x1 + w2 x2 + b
Add features can reduce the number of misclassified points 
that end up in the wrong half-space
Tumor Size x1

### 第 8 页

The Graph of Logistic Function with 2 
Features
x2 
x1 
x2
x1

【图片说明】The Graph of Logistic Function with 2 Features 页两张三维曲面图：曲面由蓝（低）渐变到红（高），对应两个特征的 logistic 输出；图上散布红色叉号（正类，位于高处平面）与蓝色圆点（负类，位于低处平面），曲面上画出分界折线。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 9 页

Concept Check: Nonlinear Decision 
Boundary
x2
1
A reasonable decision boundary should no longer be 
a straight line.
x1
1
-1
Question: 
How would you draw a decision boundary to create a 
desired partitioning between circles and crosses?
-1

### 第 10 页

Nonlinear Decision Boundary
x2
• Model specification: 
z = w1 x12 + w2 x22 + w3 x1 + w4 x2 + b
z > 0
z < 0
1
• Decision boundary: 
x12 + x22 −1 = 0
x1
1
-1
• σ z =
1
1 + e−z where z = x12 + x22 −1
-1

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
z=Wx²+Wx²+Wx+WaX+b
x²+x²-1=0
wherez=x²+x²|1

### 第 11 页

Concept Check: Can we have something like this?
x2
z = b + w1x1 + w2x2
+ w3x12 + w4x22 + w5x1x2
+ w6x13 + w7x12x2 + ⋯
+ ⋯
x1

【图片说明】Concept Check 页：左侧二维平面（横轴 x1、纵轴 x2）中交织分布红色叉号与蓝色圆圈，一条弯曲的紫色曲线把两类分开；右侧给出可引入多项式特征的式子 z = b + w1x1 + w2x2 + w3x1² + w4x2² + w5x1x2 + …。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
XXX
N=b+WX+WX
+Wx²+waX²+Wsx2
+W6x3+W-x²x+:.

### 第 12 页

Training Set
Labels
Features
Tumor Size (cm) (x1)
...
Patient’s Age (years) (xn)
Malignant? (y)
An example
A data point
10
⋮
52
1
2
73
0
12
49
1
…
…
…
…
5
⋮
55
0
Notation:
n = number of features
xj = jth input variable or feature
m = number of examples
x(i) or x(i) = features of ith training example
xj (i) = value of feature j in ith training example
Given z = w · x + b, f x ; w, b = σ z = σ w · x + b =
1 
1 + e−w · x + b
How to choose w = w1 , w2 , ⋯, wn and b?

### 第 13 页

Logistic Regression Cost Function
• Use squared error y i −f x i ; w, b
2
 again?
1
0
Non-convex
Convex

【图片说明】Logistic Regression Cost Function 页：右上小图为 0/1 标签点与 S 形 logistic 曲线，用红色竖线表示预测误差；下方两条曲线对比：Convex（单一边界的碗形曲线，标 Global Minimum）与 Non-convex（多峰起伏曲线，标多个 Local Minimum 与一个 Global Minimum）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
·Usesquarederror(v①-f(x①);w,b))
LocalMinimum
calMinimum
ocalMinimum
GlobalMinimum
GlobalMinimum

### 第 14 页

Cross-entropy Loss: Intuition
• Cross-entropy loss (a.k.a. negative log-likelihood loss):
J w, b = 1
m
−1 −y i
 log 1 −ŷ i
−y i log ŷ i
where ŷ = f x ; w, b
m σi=1
• Recall that ŷ i and 1 −ŷ i represent the model’s predicted probability distribution over the positive and negative classes 
for the ith example.

### 第 15 页

Cross-entropy Loss: Intuition
• Cross-entropy loss (a.k.a. negative log-likelihood loss):
J w, b = 1
m
−1 −y i
 log 1 −ŷ i
−y i log ŷ i
where ŷ = f x ; w, b
m σi=1
• y i and 1 −y i represent the ith example’s true probability distribution
 over the positive and negative classes.
Malignant y i = 1
Predicted 
probabilities
1
ŷ i
1
y i = 1
0.5
1 −ŷ i
Question: 
Which predicted distribution is more 
consistent with what we observe in 
data?
Scenario 1: ŷ i = 0.8
0
0.5
1 − y i = 0
Scenario 2 : ŷ i = 0.4
1
Which prediction produces a larger 
additive term for J w, b
0
0.5
ŷ i
1 −ŷ i
True probabilities
0

### 第 16 页

Cross-entropy Loss: Intuition
• Cross-entropy loss (a.k.a. negative log-likelihood loss):
J w, b = 1
m
−1 −y i
 log 1 −ŷ i
−y i log ŷ i
where ŷ = f x ; w, b
m σi=1
• y i and 1 −y i represent theith example’s true probability distributionover the positive and negative classes.
Benign y i = 0
Predicted 
probabilities
1
1 −ŷ i
1 − y i = 1
0.5
ŷ i
Question: 
Which predicted distribution is more 
consistent with what we observe in 
data?
1
Scenario 1: ŷ i = 0.15
0
0.5
Scenario 2 : ŷ i = 0.55
0
y i = 0
1
ŷ i
1 −ŷ i
Which prediction produces a larger 
additive term for J w, b
0.5
True probabilities
0

### 第 17 页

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
• Our objective is, again, to minimize J over w and b.
• J w, b is convex and thereby has a single global minimum.
• But we cannot solve for it analytically! Again, use gradient descent for parameter learning.

### 第 18 页

Gradient Descent for Logistic Regression
• Repeat until convergence {
wjt = wjt−1 −α
𝜕w J wt−1, bt−1
𝜕
bt = bt−1 −α
𝜕b J wt−1, bt−1
𝜕
}
Simultaneously update w and b 
Same concepts: 
• Monitor gradient descent
• Vectorized implementation 
• Feature scaling

### 第 19 页

What is dσ z
dz when σ z =
1
1 + e−z ? (Optional)
dσ z
dz
= d
1
1 + e−z
d
dz 1
1 + e−z −d
dz 1 + e−z
dz
−d
=
1 + e−z 2
=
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

【图片内文字OCR】
HKUST
da(z)
BUSINESSSCHOOL
香港科大商學院
wheng(z)=
WORLDCLASSINASIA
1+e-N
dg(z)
dzl1+e-N
·eiN）
e1N

### 第 20 页

Gradient of Cross-entropy Loss (Optional)
m
J w, b = 1
m ෍
−y i log f x i ; w, b
−1 −y i
log 1 −f x i ; w, b
i=1
Looks like derivatives 
for linear regression
m
𝜕
𝜕wj
J w, b = 1
m ෍
i=1
f x i ; w, b −y i
xj i
𝜕b J w, b = 1
𝜕
m σi=1
m
f x i ; w, b −y i
But in linear regression: f(x; w, b) = w · x + b
In Logistic regression: f x ; w, b = σ w · x + b =
1 
1 + e−w · x+ b

### 第 21 页

Multi-class Classification
• Email tagging: Work, friends, family, hobby, …
• Object detection: Pedestrian, car, bicycle, truck, road 
sign…
Binary classification
Multi-class classification
x2
x2
x1
x1

【图片内文字OCR】
Clouds
Objectdetection：Pedestrian,car,bicycle,uk,ad
xxx

### 第 22 页

Multiple Outputs
Pedestrian class 1
Car class 2
Motorcycle class 3
Truck class 4
No. of output units 
equals no. of classes
Specify a model that can output C values at a 
time
E.g.,
Feed in a 
motorcycle 
example
0
Model
0
1
Ideally, the designated unit outputs 
1, while the 
others all output 0.
…
0
Prediction ŷ
Feature x
In practice, the model outputs a discrete 
probability distribution over C classes.

### 第 23 页

How to let the model produce 
C outputs?
Prediction ŷ
Feature x
Just use C sets of parameters!
z1
= w11 
w12 
w1n 
+ b1
x1 + 
x2 + ⋯ + 
xn
z2
= w21 
w22 
w2n 
+ b2
x1 + 
x2 + ⋯ + 
xn
Model
zC
⋮
= wC1 
wC2 
wCn 
+ bC
x1 + 
x2 + ⋯ + 
xn
⋮
…
But these outputs are arbitrary values!
We want them to be non
-negative and add up to 1!

### 第 24 页

Softmax Function
• Transform z1 , z2 , …, zC with the softmax function:
softmax z =
ez1
C
ezk
,
ez2
C
ezk
, ⋯,
ezC
C
ezk
Arbitrary Values
Probabilities
σk=1
σk=1
Arbitrary Values
σk=1
Probabilities
z1
p1
1.3
0.02
z2
softmax
p2
Every entry is now in (0, 1)
and they sum up to 1
5.1
2.2
softmax
0.9
0.05
zC
⋮
pC
⋮
0.7
1.1
0.01
0.02
“max” because “amplifies” probability of largest 
zk
“soft” because still assigns some probability to smaller zk
• This generalization of logistic regression is called softmax regression.

### 第 25 页

One-Hot Encoding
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
• Each class label is encoded in one-hot format
Pedestrian class 1
Car class 2
Motorcycle class 3
Truck class 4
• Clearly, a one-hot vector has a probabilistic interpretation.
• No. of distinct vectors = No. of classes
• 100% sure that an example belongs to a certain class (because we observe it).
• Trivially, all its entries sum up to 1.
One-hot 
vector y(i)
Prediction ŷ(i)
softmax
0.2
0.1
0
0
…
Model
0.6
1
ith example: motorcycle
0.1
0
Feature x
Predicted 
Probabilities
True 
Probabilities

### 第 26 页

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
True 
probabilities y(i)
The inner summation is a sum over (C − 1) zero 
values, since yk = 1 only at a single index
0.2
0.1
0
0
4
−yk(i) log ŷk(i) = − log 0.6
0.6
1
෍
k=1
ith example: motorcycle
0.1
0

### 第 27 页

Concept Check
• For a 5-class classification problem, a model may produce the following predictions for an example
from the 4th class. Which prediction adds the lowest cross-entropy loss to the overall loss function?
• Recall: J W, b = 1
m σi=1
m
σk=1
C
−yk(i) log ŷk(i)
[0.1, 0.1, 0.2, 0.5, 0.1]
[0.05, 0.05, 0.6, 0.2, 0.1]
[0.1, 0.08, 0.04, 0.72, 0.06]

---

## Topic 5 - Model Generalization.pdf（共 20 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 5 ML Fundamentals III: 
Model Generalization

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 5 ML Fundamentals III: Model Generalization。

【图片内文字OCR】
MLFundamentalsIIT

### 第 2 页

Simulating Training Data
y
Observed data: y = f(x) + ϵ
Generate a sample of training data from a 
known underlying function, y = f(x) 
(shown by the dashed curve).
• Sample a set of x values
• Compute the corresponding y values 
using the function.
• Add random noise to reflect real-world 
variation.
x

### 第 3 页

Model Complexity & Capacity
True function
Learned model
y = b + w1 x
y = b + w1 x + w2 x2
y = b + w1 x + w2 x2 + w3 x3
A model with higher level of complexity is more capable of capturing
nuanced relationships.

【图片说明】Model Complexity & Capacity 页：三张并排小图，散点（红色叉号）与灰色虚线（True function）、蓝色实线（Learned model）叠加，分别为 y=b+w1x、加入 x² 项、加入 x³ 项三种模型，Training MSE 依次 0.144、0.139、0.031，直观看出高复杂度模型更能贴合细微关系。

【图片内文字OCR】
TrainingMSE:0.144
TrainingMSE:0.139
TrainingMSE:0.031
y=b+Wx
y=b+Wx+Wx²
y=b+Wx+Wx²+Wx

### 第 4 页

The Problem of Overfitting
1st sample
2nd sample
High-capacity models may “overfit” the data, learning complex relationships that are not really present.
How can we find the right level of complexity?

【图片说明】The Problem of Overfitting 页：两行 × 四列共八张小图，第一行 1st sample 与第二行 2nd sample，各列依次 Degree-1、Degree-3、Degree-10、Degree-20 Polynomial，红叉为训练点、蓝线为拟合曲线；阶数越高曲线越扭曲贴合噪声，Training MSE 从 0.144 降到 0.000，说明高容量模型会过拟合。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Degree-1Polynomial
Degree-3Polynomial
Degree-10Polynomial
Degree-20Polynomial
TrainingMSE:0.012
TrainingMSE:0.144
TrainingMSE:0.031
TrainingMSE:0.000
Degree-1Polynomial
Deqree-3Polynomia
Deqree-10Polynomial
Degree-20Polynomial
TrainingMSE:0.092
TrainingMSE:0.024
TrainingMSE:0.007
Training
MSE
0.00

### 第 5 页

Overfitting: The downside of using powerful models
• The training data contains information about the 
patterns in the mapping from input to
output (e.g., f(x)).
• This part persists in future examples.
• But any finite training set also contains sample-specific variation (e.g., ϵ).
• It is difficult to distinguish genuine patterns from accidental, sample-specific variation.
• A highly flexible model can fit sample-specific variation really well. (This hurts 
generalization!)

### 第 6 页

Model Training & Evaluation
• Remember:Fitting the training data is only an intermediate goal.
• Our real quest is to discovergeneral patternsbased on which we can make accurate 
predictions on new examples when they come from the same underlying population.
• Question: How can we evaluate a model’s generalization performance?

### 第 7 页

Model Training & Evaluation
• The true measure of generalization quality can be calculated only when we can apply 
the model to an infinite stream of new examples.
• In practice, we only evaluate the model on a finite holdout set of examples by 
calculating Jtest.
• Note: Jtest is an estimate of generalization quality. 
• A 70/30 or 80/20 train/test split is a common choice for shallow models.

### 第 8 页

How do we calculate Jtest?
y
• Recall:
J w, b = 1
m
2
✕
✕
2m ෍
i=1
y i −f x i ; w, b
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
• At this point, w and b are no longer unknown 
quantities. They are learned parameters.
✕
✕
✕
✕
✕
✕
✕
• Plug the (x, y) pairs of all the holdout 
examples into the cost function.
x
True function
Learned model
✕
Training data
Holdout data
✕

### 第 9 页

Fitting Graph & Model Selection
J
Overfitting
Underfitting
•
Low-complexity models underfit the data, 
typically producing large training and test errors.
•
The training error will monotonically decrease as 
model complexity increases.
Test data
•
The test error tends to decrease only up to the 
point where overfitting of the training data begins.
Training data
•
Problem: Jtest is likely to be an optimistic estimate 
of the generalization quality.
Model Complexity
Ideal Range

### 第 10 页

Training/Validation/Test Split
Training
Test
Validation
J
Overfitting
Underfitting
• Use Jvalidation to perform model selection
• Use Jtest to estimate generalization quality of the 
final model
Validation data
• Now, Jtest is a fair estimate
Training data
• Rules of thumb:
• Traditionally, a 60/20/20 split
• For big data, 98/1/1 , 99.5/0.25/0.25 or so
Ideal Range
Model Complexity

### 第 11 页

How to Choose the “Right” Level of Complexity?
Ideal Range

【图片说明】How to Choose the "Right" Level of Complexity? 页：左上为训练集/验证集误差随数据量（σ）变化的曲线，右上为 Training MSE（红点）与 Validation MSE（绿点）随 Polynomial Order 变化的折线，阴影标出 Ideal Range；下方四张小图展示 Degree-1/3/10/20 的拟合与对应 Training/Validation MSE。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Trainingdata
0.200
TrainingMSE
Validationdata
ValidationMES
0.175
0.150
0.125
0.100
0.075
0.050
0.025
PolynomialOrder
Degree-1Polynomia
Degree-3Polynomial
Degree-10Polynomial
Degree-20Polynomial
TrainingMSE:0.14
TrainingMSE:0.03
TrainingMSE:0.01
TrainingMSE:0.00
ValidationMSE:0.12
ValidationMSE:0.04
ValidationMSE:0.20
ValidationMSE:1356073.23

### 第 12 页

misclassifications
Overfitting in Classification
No. of
f x ; w, b = σ g x ; w, b
Model Complexity
x2
x2
x2
x1
x1
x1
Underfit
“Just right”
Overfit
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

### 第 13 页

Addressing Overfitting
• Approach 1 — Get more data!
• Almost always the best bet if data is cheap and you have enough compute power 
to train on more data.

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 14 页

Addressing Overfitting: 
Collect More Training Examples

【图片说明】Addressing Overfitting: Collect More Training Examples 页：两行 × 四列拟合图，上行每个图仅一个训练点（Training MSE 0.14/0.03/0.01/0.00，Validation MSE 0.12/0.04/0.20/13906.73），下行同一个模型但训练点大量增加，20 阶曲线变得平滑，说明更多样本可抑制过拟合。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Degree-1Polynomia
Degree-3Polynomial
Degree-10Polynomia
Degree-20Polynomia
TrainingMSE:0.14
TrainingMSE:0.03
TrainingMSE:0.01
TrainingMSE:0.00
ValidationMSE:0.12
ValidationMSE:0.04
ValidationMSE:0.20
ValidationMSE:1356073.23
Degree-1Polynomia
Degree-3Polynomial
Degree-10Polynomial
Degree-20Polynomia
TrainingMSE:0.13
TrainingMSE:0.03
TrainingMSE:0.03
TrainingMSE:0.03
ValidationMSE:0.09
ValidationMSE:0.03
ValidationMSE:0.01
ValidationMSE:0.01

### 第 15 页

Addressing Overfitting
• Approach 2 — Control a model’s capacity
• Manual selection
• Regularization (a.k.a. weight decay)
• Early stopping (later)
• Noise (later)

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 16 页

Regularization to Reduce Overfitting
f x ; w, b = b + w1 x + w2 x2 + w3 x3
f x ; w, b = b + w1 x + w2 x2 + w3 x3
+ w4 x4 + w5 x5 + ⋯ + w10 x10
What if we restrict w4 = w5 = ⋯ = w10 = 0?
What if we could shrink their magnitudes?

【图片说明】Regularization to Reduce Overfitting 页：上排三张拟合图（Degree-1、Degree-3、Degree-10 Polynomial，红叉训练点、蓝线拟合），下排给出含更高次项的假设 f(x;w,b)=b+w1x+w2x²+…+w10x10，并提问“若令 w4=…=w10=0 会怎样？若收缩其幅度会怎样？”，右下为 Degree-10 Polynomial with Shrunken Coefficients 的平滑拟合曲线。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Degree-3Polynomial
Degree-10Polynomial
Deqree-10Polynomialwith
ShrunkenCoefficients
f(x;w,b)=b+Wx+Wx²+Wx3
f(x；w,b=b+Wx+Wx²+Wx
+w4x4+Wsx5+:·+W10x10

### 第 17 页

Avoiding Overfitting from Training
• Regularization: Optimize some combination of fit and simplicity
• Regularizing a model by penalizing complexity
min
w, b[Loss x; w, b + λ penalty w ]
• The estimated w are shrunken towards 0 compared with the one learned without the 
penalty term.
• λ is a new hyperparameter to tune.

### 第 18 页

Different Choices of Regularization Parameter
A 10th order polynomial:
f x ; w, b = b + w1 x + w2 x2 + w3 x3
+ w4 x4 + w5 x5 + ⋯ + w10 x10
Underfit
“Just right”
Overfit

【图片说明】Different Choices of Regularization Parameter 页：左侧给出 10 阶多项式假设 f(x;w,b)=b+w1x+…+w10x10，右侧三张拟合图对比：λ=100（蓝线近乎水平、Training MSE 0.20 / Validation 0.26，标 Underfit）、λ=0.001（平滑贴合、0.03/0.03，标 "Just right"）、λ=0（剧烈振荡、0.01/0.20，标 Overfit）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
f(x;W,b)=b+Wx+Wx²+Wx
+wax4+Wsx5+▪+W10x10
入=100
入=0.001
TrainingMSE:0.20
TrainingMSE:0.03
TrainingMSE:0.01
ValidationMSE:0.26
ValidationMSE:0.03
alidationMSE:0.20

### 第 19 页

Different Choices of penalty w
• “L2-regularization” (the sum of the squares of the weights)
n
Jregularized = min
Loss x; w, b + λ
2m ෍
j=1
wn2
w, b
• “L1-regularization” (the sum of the absolute values of the weights)
• Automatically perform feature selection (w will have a lot of 0’s)
Jregularized = min
w, b Loss x; w, b + λ
n
m ෍
j=1
wn

### 第 20 页

Comparison among Regularized Models
λ = 0.001
A common scale used for a search forλ is a logarithmic scale, e.g., [0.001, 0.01, 0.1, 1, 10, 100]

【图片说明】Comparison among Regularized Models 页：2×4 网格，上行 Degree-1/3/10/20 Polynomial（未正则，20 阶会出现剧烈尖峰，Validation MSE 13906.73），下行 λ=0.001 的同阶模型（20 阶曲线变得平滑，Validation MSE 0.05）；页底说明常用对数尺度搜索 λ，如 [0.001, 0.01, 0.1, 1, 10, 100]。

【图片内文字OCR】
HKUST
BUSINESSSCHOOI
香港科大商學院
WORLDCLASSINASIA
Degree-1Polynomia
Degree-3Polynomial
Degree-10Polynomial
Degree-20Polynomial
TrainingMSE:0.14
TrainingMSE:0.03
TrainingMSE:0.01
TrainingMSE:0.00
ValidationMSE:0.12
ValidationMSE:0.04
ValidationMSE:0.20
ValidationMSE:1356073.23
Degree-1Polynomia
Degree-3Polynomia
Degree-10Polynomia
Degree-20Polynomia
TrainingMSE:0.14
TrainingMSE:0.05
TrainingMSE:0.03
TrainingMSE:0.03
ValidationMSE:0.12
ValidationMSE:0.04
ValidationMSE:0.03
ValidationMSE:0.05
Acommonscaleusedforasearchfor入isaLogarithmicscale,e.g.,[0.001,0.01,0.1,1,10,100]

---

## Topic 6 - Feedforward Networks I.pdf（共 46 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 6 Feedforward Networks I: 
Architecture, Forward propagation & Backpropagation
1

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 6 Feedforward Networks I: Architecture, Forward propagation & Backpropagation。

【图片内文字OCR】
Architecture,Fowadpropagation&Backpropagation

### 第 2 页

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
A network representation
A function representation
Size (x1)
w1
f(x; w, b) = b + w1 x1 + w2 x2 + w3 x3 + w4 x4
# Bedrooms (x2)
w2
w3
∑
Price y
Zip Code (x3)
w4
Wealth (x4)
b

### 第 3 页

A Revisit on Housing Price Prediction
Size (x1)
Family Size h1
# Bedrooms (x2)
A Feedforward Network
Zip Code (x3)
Walkability h2
Price y
Size
School Quality h3
Wealth (x4)
# Bedrooms
Price y
Learned features or representations
Zip Code
-
More abstract
-
More invariant to nuisances
-
Easier for predicting label
Wealth
Hidden layer
Input layer
Output layer

### 第 4 页

Perceptron
Sigmoid function
σ z =
1
1 + e−z
z
Price y
x1
w1
Activation function
x2
w2
∑
σ (∑ wi xi + b)
x3
w3
Hidden layer
Input layer
Output layer
w4
b
x4
A single neuron ≈ Logistic regression

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Activationfunctior
g(Mwixi+b）
AsingleneuronyLogisticregressior

### 第 5 页

Forward Propagation
x1
w11
σ
∑
w12
w11
w13
b1
x2
σ
∑
ŷ
w21
w12
Input layer
Hidden layer
Output layer
w22
σ
∑
b1
x3
w23
b2
Input layer
Hidden layer
Output layer

【图片说明】Forward Propagation 页：左侧为三层网络简图（绿 Input layer、蓝 Hidden layer、红 Output layer）；右侧为展开的计算图，输入 x1、x2、x3 经绿色权重单元 w11…w33 与黄色偏置 b1、b2 进入带 σ 的红色求和节点，再经紫色权重 w11、w12、w22 得到输出 ŷ，箭头全程从左向右。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 6 页

Forward Propagation: Computing Layer
-1 
Features
x1
w11
1st hidden unit
z1[1] = w11[1] x1 + w12[1] x2 + w13[1] x3 + b1[1] = w1[1] · x + b1[1]
a1[1] = σ(z1[1] )
σ
∑
w12
w11
x2
w13
b1
σ
∑
ŷ
w21
w22
w12
b1
σ
∑
w23
x3
b2

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
z[1]=w,[x+W1,1x+W
1x+b[]]=w.[].x+b[1

### 第 7 页

Forward Propagation: Computing Layer
-1 
Features
x1
w11
σ
∑
w12
w11
x2
w13
b1
σ
∑
ŷ
w21
w22
w12
b1
σ
∑
w23
2nd hidden unit
z2[1] = w21[1] x1 + w22[1] x2 + w23[1] x3 + b2[1] = w2[1] · x + b2[1]
x3
b2
a2[1] = σ(z2[1] )

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
Z[=W2[]x+W2[1x+W2
x+b[1]=W[1.x+b,[1.
a[]=g(z1)

### 第 8 页

Forward Propagation: Computing Layer
-1 
Features
1st hidden unit
z1[1] = w11[1] x1 + w12[1] x2 + w13[1] x3 + b1[1] = w1[1] · x + b1[1]
x1
w11
σ
∑
2nd hidden unit
z2[1] = w21[1] x1 + w22[1] x2 + w23[1] x3 + b2[1] = w2[1] · x + b2[1]
w12
w11
w13
x2
b1
σ
∑
ŷ
w21
b [1] 
W [1]
w22
w12
b1
x1
σ
∑
z1[1]
z2[1]
w21[1] 
w22[1] 
w23[1] 
= +
w11[1] 
w12[1] 
w13[1]
x2
b1[1]
x3
w23
x3
b2[1]
b2
z[1] = W [1] x + b [1]

### 第 9 页

Forward Propagation: Computing Model Output
x1
w11
Output
z1[2] = w11[2] a1 [1] + w12[2] a2 [1] + b1[2] = w [2] · x + b1[2]
σ
∑
a1 [1]
a1[2] = σ(z1[2] )
w12
w11
x2
w13
b1
σ
∑
ŷ
w21
w22
w12
b1
σ
∑
a2 [1]
x3
w23
b2

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
z,[2]=w,[2]a,[]+w([2]a[1]+b,[2]=w[2].x+b,[2]
a,[]=g(z,[1)

### 第 10 页

When we have many hidden layers
Forward Propagation
W [1] , b [1]
W [2] , b [2]
W [L-1] , b [L-1] 
W [L] , b [L] 
Parameters:
…
റz [L] = W [L] a [L−1] + b [L] 
ŷ = a [L] = σ(റz [L] )
Input layer
Hidden layer 1 Hidden layer 2
Hidden layer L-1 Output layer
റz [1] = W [1] x + b [1]
റz [2] = W [2] a [1] + b [2]
…
റz [L-1] = W [L-1] a [L−2] + b [L-1]
a [1] = σ(റz [1] )
a [2] = σ(റz [2] )
a [L-1] = σ(റz [L-1] )
Collectively,
ŷ = a
[L] = σ W
[L] σ(W
[L−1] σ( … σ(W
[2] σ(W
[1]x + b [1] ) + b [2] ) + … ) + b [L−1] ) + b [L]

### 第 11 页

Concept Check
Question: How many weights and bias terms
does this 3-layer feedforward model have?

【图片说明】Concept Check 页：左侧画出三层前馈网络（3 个绿节点、2 个蓝节点、1 个红节点），右侧粉色提问“这个三层前馈模型有多少权重和偏置项？”。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
doesthisw-layerfeedforwardmodelhave?

### 第 12 页

Concept Check
Number of weights associated with layer l :
number of neurons in layer l−1 × number of neurons in layer
l
Number of bias terms for layer l :
3 × 4 + 4
number of neurons in layer l
4 × 3 + 3
3 × 1 + 1

### 第 13 页

Examples of Activation Functions
In recent years, the sigmoid and the tanh activation functions have been increasingly 
replaced with the ReLU and its variants, because the latter makes neural networks train
much faster in practice (e.g., 6x)

【图片说明】Examples of Activation Functions 页：并排四张小函数图与公式——Sigmoid f(x)=1/(1+e^-x)、Tanh f(x)=(e^x−e^-x)/(e^x+e^-x)、Rectified Linear Unit (ReLU) f(x)=max(x,0)、Leaky ReLU f(x)=max(x,0.1x)；下方文字说明近年 sigmoid/tanh 逐渐被 ReLU 及其变体取代，因为训练更快（约 6 倍）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
RectifiedLinearUnit(RELU
LeakyReLU
1-e-2x
f（x)=max(x,0.1x)
1+e-2x
f（x）=max（x,0）

### 第 14 页

Why do we need non-linear activation functions?
• The purpose of activation functions is to introduce non-linearities into the network.
What if we wanted to build a neural network to 
distinguish greenvs.redpoints?

【图片说明】Why do we need non-linear activation functions? 页：左侧为红绿两色点混杂的二维散点图（纵轴 x2、横轴 x1），右侧提出问题“若要构建神经网络区分绿色与红色点该怎么做”，并向左箭头指向说明激活函数的作用是引入非线性。

### 第 15 页

Why do we need non-linear activation functions?
No activationproduces linear decision 
boundariesregardless ofthe networksize
Non-linearities allow us to approximate
arbitrarily complexfunctions

【图片说明】同题续页：两张对照散点图，左图仅有一条直线决策边界（红/绿区域被直分割，标 No activation produces linear decision boundaries regardless of the network size），右图以折线/曲线边界把两类点分开（标 Non-linearities allow us to approximate arbitrarily complex functions）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 16 页

Why do we need non-linear activation functions?
Without nonlinear activation in the hidden layers, 
even a deep stack of layers is equivalent to a single 
layer.
Age x2
Malignant
Benign
f x1 , x2 ; w1 , w2 , b =
1
1 + e−w1 x1 + w2 x2 + b
w1 x1 + w2 x2 + b = 0
Tumor Size x1
Demo: http://playground.tensorflow.org/

### 第 17 页

Why do we need non-linear activation functions? 
(Optional)
റz [1] = W [1] x + b [1]
a [1] = റz [1]
റz [2] = W [2] a [1] + b [2]
a [2] = റz [2]
റz [3] = W [3] a [2] + b [3]
a [3] = റz [3]
a [3] = W
[3] W
[2] W
[1] x + b
[1] + b
[2] + b
[3]
• Let W = W [3] W [2] W [1] and b = W
 [3] W
[2] b
[3], we have
a [3] = Wx + b
[1] + W
[3] b
[2] + b
• Without nonlinear activation in hidden layers, even a deep stack of layers is equivalent to 
a single 
layer.

### 第 18 页

Universal Approximator
Pre-activations
Activations
Contributions
to output
a1
w11[1]
w1[2]
y
x1
w21[1]
a2
w2[2]
w31[1]
a3
w3[2]
With enough hidden units, even a 
shallow network can describe any 
function (a.k.a. input/output mapping) 
to arbitrary precision.

【图片说明】Universal Approximator 页：左侧画出单隐层网络（灰输入 x 经权重到红/蓝/黄/紫隐藏节点及偏置，汇成输出 y），中间三列小图分别为 Pre-activations、Activations、Contributions to output 的曲线（红线、蓝线、黄线等分段线性/曲线），最右两张图为黑色陡峭曲线与粉色平滑曲线，配文字“有足够多隐藏单元时，即使浅网络也能以任意精度描绘任意函数”。

【图片内文字OCR】
zl=w且x+b[1]
a[²l=a(zI)
wl²la
zh1=wBx+b1
albu1=a(z')
ws2lal
z=wnx+b]
ap[l=a(zy)
wzlag
w1a[11+w21a511+w1a[1]+b[2]

### 第 19 页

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

### 第 20 页

A Binary Classification Example
Turn the values in the RGB matrices into a feature vector that 
meets the input specification of a feed
-forward network
y: 1 (cat) vs. 0 (not cat)
255
231
231
⋮
255
134
134
…
22
255
100
99
…
22
255
255
231
231
…
22
123
94
…
4
123
94
…
82
77
134
134
…
…
Blue
120
92
95
…
123
94
92
…
2
⋮
⋮
⋱
⋮
⋮
⋮
⋱
⋮
13
⋮
…
Green
⋮
⋮
⋮
⋱
⋮
67
83
…
94
67
83
…
142
100
255
Red
67
83
77
…
202
64  64  3
99
⋮

【图片说明】A Binary Classification Example 页：上方一张白猫照片标 y=1 (cat) vs. 0 (not cat)；下方左侧把图片拆成 Blue、Green、Red 三个色块网格，中间是 64×64×3 的数值矩阵（单元格填 289、59、255 等像素值），再压平成一列特征向量，箭头指向右侧前馈网络（输入层→两层隐藏层→输出节点）。

### 第 21 页

Cost Function & Optimization Algorithm
• Binary cross-entropy loss:
J W = 1
m
−1 −y i
log 1 −ŷ i
−y i log ŷ i
m ෍
i=1
• To train the model: Optimize parameters to minimize the loss
• How to find values of parameters: 
Gradient descent!
J W
• Wt ←Wt−1 −α ∇J W
• However, W consists of a vast number of parameters 
spread across many layers.
W
W: Neural network parameters

【图片说明】Cost Function & Optimization Algorithm 页：顶部写明二分类交叉熵 J(W)=−(1/m)Σ[(1−y)log(1−ŷ)+y log ŷ]，接着给出训练目标（最小化损失）与梯度下降更新式 W^t ← W^{t−1} − α∇J(W)；右侧为彩色三维损失曲面（J(W) 对多个参数方向），说明 W 的参数极多、分布在多层中。

### 第 22 页

What is the Gradient for a Deep Learning Model?
𝜕J
𝜕w11[1]
𝜕J
𝜕w12[1]
𝜕J
𝜕w11[2]
𝜕J
𝜕w13[1]
𝜕J
𝜕w12[2]
𝜕J
𝜕w21[1]
𝜕J
𝜕w13[2]
𝜕J
𝜕w1[3]
𝜕J
𝜕w22[1]
𝜕J
𝜕w14[2]
𝜕J
𝜕w2[3]
∇J W, b =
𝜕J
𝜕w23[1]
⋮
⋮
𝜕J
𝜕w41[2]
𝜕J
𝜕w3[3]
But these partial derivatives cannot be 
calculated all at once, again due to the 
hierarchical nature of deep learning models.
𝜕J
𝜕w41[1]
𝜕J
𝜕w42[2]
𝜕J
𝜕w42[1]
𝜕J
𝜕w43[2]
𝜕J
𝜕w43[1]
We need a backward pass to calculate them.

### 第 23 页

Backpropagation: Intuition
• Suppose we tweak w12[1] slightly, it will impact not only a1[1], but alsoall the neurons in the 
subsequent layers, thereby affecting the output and the cost 
J.
𝜕J
𝜕w12[1]
𝜕J
𝜕a1[1]
𝜕J
𝜕a[2]
w12[1]
𝜕J
𝜕a[3]
J = 1
m ෍
m
−y i log a[3] −1 −y i
log 1 −a[3]
i=1
• w12[1] t ←w12[1] t−1 −α
𝜕J
𝜕w12[1].
• Recall: 
𝜕J
𝜕w12[1] measures how fast the loss changes w.r.t. changes in w12[1].
• To know 
𝜕J
𝜕w12[1], we need to know
𝜕a1[1], and in turn to know
𝜕J
𝜕a[2] and
𝜕J
𝜕a[3].
𝜕J

### 第 24 页

Backpropagation
• We call 
𝜕J
𝜕a[l]
the error gradient at layer l and denote it by da[l].
da [3] 
da [2] 
da [1]
Backpropagation
• Backpropagation: Go through a 
backward pass to calculate da [l] layer by layer throughout the 
network.

### 第 25 页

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

### 第 26 页

Updating Parameters
• Step 1: Take a batch of training data and perform 
forward propagation to compute the loss.
• Step 2: Backpropagate error gradients to get the gradient of the loss with respect to each weight.
• Step 3: Use the gradients to update the weights of the network.
a [1] 
a [2] 
a [L-1]
a [L]
…
da [L-1] 
da [2] 
da [1]
da [L]
Input layer
Hidden layer 1 Hidden layer 2
Hidden layer L-1 Output layer

### 第 27 页

Hyperparameters
W [1] , b [1]
W [2] , b [2]
W [L-1] , b [L-1] 
W [L] , b [L] 
Parameters:
…
Input layer
Hidden layer 1 Hidden layer 2
Hidden layer L-1 Output layer
• Both the number of layers and their widths are 
hyperparameters.
• Typically, we choose the layer widths to be 
divisible by larger powers of 2.
• This is computationally efficient due to the way memory is allocated and addressed in hardware.

### 第 28 页

Tensorflow & Keras
Your code
TF-only
features
Keras API
tensorflow.keras
import tensorflow as tf
from tensorflow import keras

【图片说明】Tensorflow & Keras 页：左下橙色 TensorFlow 标志 + 红心 + 红色 K 方块（Keras），并给出代码 import tensorflow as tf / from tensorflow.keras；右侧为层级示意：Your code 顶部分出 Keras API 与 TF-only features 两支，汇入红色 tensorflow.keras 条，再向下指向 TensorFlow 底座。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 29 页

Tensorflow Implementation for Binary 
Classification
from tensorflow.keras import Sequential, Input
from tensorflow.keras import layers, losses, optimizers
12288 units
256 units
64 units
1 units
model = Sequential()
# specify the model architecture
model.add(Input(shape=(64, 64, 3)))
model.add(layers.Flatten())
model.add(layers.Dense(256, activation='relu'))
model.add(layers.Dense(64, activation='relu'))
model.add(layers.Dense(1, activation='sigmoid'))
…
ŷ
…
…
# choose a loss function to use
loss = losses.BinaryCrossentropy()
# choose an optimization algorithm to use; later
optimizer = optimizers.*(...)
The shape of x_train : (mtrain, 64, 64, 3)
The shape of x_new : (mnew, 64, 64, 3)
model.compile(...)
model.fit(x_train, y_train)
model.predict(x_new)

### 第 30 页

Recap: Multi-class Classification 
with Shallow Models
Pedestrian class 1
Car class 2
Motorcycle class 3
Truck class 4
Feature 
x
Prediction ŷ(i)
One-hot 
vector y(i)
= w11 
w12 
w1n 
+ b1
x1 + 
x2 + ⋯ + 
xn
softmax
0.2
0.1
0
0
z2
z1
= w21 
w22 
w2n 
+ b2
x1 + 
x2 + ⋯ + 
xn
…
Model
0.6
1
z3
x1 + 
x2 + ⋯ + 
xn
= w31 
w32 
w3n 
+ b3
0.1
0
z4
= w41 
w42 
w4n 
+ b4
x1 + 
x2 + ⋯ + 
xn
Predicted 
Probabilities
True 
Probabilities

### 第 31 页

Recap: Multi-class Classification 
with Shallow Models
Pedestrian class 1
Car class 2
Motorcycle class 3
Truck class 4
Feature x
Prediction ŷ(i)
One-hot 
vector y(i)
softmax
0.2
0.1
0
0
w11
w12
⋯
w1n
x1
x2
b1
b2
b3
…
0.6
1
w21 
w22
⋯
w2n
w31
w32
⋯
w3n
⋮
+
0.1
0
xn
w41
w42
⋯
w4n
b4
Predicted 
Probabilities
True 
Probabilities

### 第 32 页

Multi-class Classification in Deep Learning
One level only; shallow
Hierarchical; deep
C units
C units
softmax
softmax
…
…
…
…
…
…
No activation

【图片说明】Multi-class Classification in Deep Learning 页：左图 One level only; shallow（绿输入→蓝隐藏→C units 红输出→紫色 softmax 块），右图 Hierarchical; deep（两层蓝隐藏层，下排标 No activation，再经 C units 与 softmax 输出）。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 33 页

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
True 
probabilities y(i)
0.1
0
The inner summation is a sum over (C − 1) 
zero values, since yk = 1 only at a single 
index
0.2
0
4
−yk(i) log ŷk(i) = − log 0.6
ith example: motorcycle
0.6
1
෍
k=1
0.1
0

### 第 34 页

Keras Implementation for Multi-class 
Classification
from tensorflow.keras import Sequential, Input
from tensorflow.keras import layers, losses, optimizers
12288 units
256 units
64 units
4 units
model = Sequential()
# specify the model architecture
model.add(Input(shape=(64, 64, 3)))
model.add(layers.Flatten())
model.add(layers.Dense(256, activation='relu'))
model.add(layers.Dense(64, activation='relu'))
model.add(layers.Dense(4, activation='softmax'))
…
softmax
…
…
# choose a loss function to use
loss = losses.SparseCategoricalCrossentropy()
# choose an optimization algorithm to use; later
optimizer = optimizers.*(...)
No activation
model.compile(...)
model.fit(x_train, y_train)
model.predict(x_new)

### 第 35 页

Loss Function Implementations in Keras
• Mean square error:
tf.keras.losses
MeanSquaredError(..., name='mean_squared_error')
Specify the loss function using the named argument 
loss of model.compile(...)
• Binary cross-entropy:
•
The named argument can either be the name of a 
loss function; or
BinaryCrossentropy(from_logits=False, ..., 
 name='binary_crossentropy')
•
a tf.keras.losses.Loss instance.
• Multi-class cross-entropy:
CategoricalCrossentropy(from_logits=False, ...,
Require labels to be encoded 
in one-hot format
name='categorical_crossentropy')
SparseCategoricalCrossentropy(from_logits=False, ...,
name='sparse_categorical_crossentropy')
Expect class indices to start from 0

### 第 36 页

Geoffrey Hinton - “Godfather of Deep Learning”
• 2018 Turing Award recipient & 2024 Nobel Prize 
in Physics laureate
• Key contributions featured in this course:
• Backpropagation (1986)
• ReLU (2010)
• Alexnet (2012)
• Dropout (2014)
• And many more ...
An interview with Geoffrey Hinton by Andrew Ng:
https://www.youtube.com/watch?v=
-eyhCTvrEtE

### 第 37 页

Appendix for Back Propagation
(Optional)

【图片说明】过渡页：整页为洋葱/植物组织切片显微照片，右半部覆盖半透明白色带，上写 Appendix for Back Propagation (Optional)。

【图片内文字OCR】
AppendixforBackPropagaton
CgOptionat）

### 第 38 页

Graphical Representation for 
the Chain Rule of Calculus
z(w, b) = w x + b
ŷ = σ z
J ŷ = −y log ŷ −1 −y log 1 −ŷ
w
𝜕w = x
1−ŷ
dŷ
dz = ŷ(1 −ŷ)
𝜕z
𝜕b = 1
and
𝜕z
dJ
dŷ = −y
ŷ + 1−y
z = w x + b
ŷ = σ z
J ŷ = −y log ŷ −1 −y log 1 −ŷ
b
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
=
dŷ
dz
= 
𝜕z
𝜕w
= 
𝜕z
𝜕b
𝜕J
𝜕b
dJ
dz
A naïve version of backpropagation

### 第 39 页

Backpropagation through a Single Perceptron
𝜕J
𝜕 aj[l−1]
• Recall: ak[l] = h( zk[l] )
a1[l-1]
zk[l] = wk1[l] a1[l−1] + wk2[l] a2[l−1] 
+ wk3[l] a3[l−1] + wk4[l] a4[l−1] + bk[l]
a2[l-1]
wk1
𝜕zk[l]
𝜕J
𝜕ak[l]
𝜕J
wk2
ak[l]
zk[l]
• If 
𝜕J
𝜕ak[l] is known, we can calculate
𝜕wkj[l] as:
𝜕J
a3[l-1]
wk3
∑
𝜕wkj[l] =
𝜕J
𝜕zk[l]
𝜕J
𝜕wkj[l] =
𝜕zk[l]
𝜕ak[l]
𝜕J
𝜕ak[l]
𝜕zk[l] aj[l−1]
wk4
bk
a4[l-1]
• Additionally, we propagate the gradient signal to the previous 
layer:
𝜕aj[l−1] =
𝜕J
𝜕J
𝜕aj[l−1] =
𝜕zk[l]
𝜕J
𝜕ak[l]
𝜕zk[l] wkj
Merely an application of the chain rule of calculus!
𝜕zk[l]
𝜕ak[l]

### 第 40 页

Calculating
𝜕wkj[L] and
𝜕J
𝜕J
𝜕bkj[L]
•
𝜕J
𝜕wj
[3] =
𝜕a[3]
𝜕J
𝜕a[3]
𝜕z[3]
𝜕wj
𝜕z[3]
[3] =
𝜕a[3]
𝜕J
𝜕a[3]
𝜕z[3] aj
[2]
da [3]
•
𝜕J
𝜕J
𝜕a[3]
𝜕z[3]
𝜕J
𝜕a[3]
𝜕b[3] =
𝜕a[3]
𝜕z[3]
𝜕b[3] =
𝜕a[3]
𝜕z[3]
• The same as the ones for logistic regression
Recall:
a[3]
J = 1
m ෍
m
−y i log a[3] −1 −y i
log 1 −a[3]
• We call 
𝜕J
𝜕a[L]
the error gradient at layer L and
i=1
a[3] = h(z[3]) 
z[3] = w1[3] a1[2] + ⋯+ w3[3] a3[2] + b[3]
denote it by da[L].

### 第 41 页

Calculating
𝜕wkj[L−1] and
𝜕J
𝜕J
𝜕bk[L−1]
Backpropagation
• If da [2] is known, 
𝜕J
𝜕w32[2] = da3[2] 𝜕a3[2]
𝜕z3[2] a2[1]
da [3] 
da [2]
• The other derivatives in this layer are calculated 
in the same way.
• Note that da3[2] = da[3] 𝜕a[3]
𝜕a3[2] = da[3] 𝜕a[3]
𝜕z[3]
𝜕z[3] w3[3]
• All the elements in da [2] can be calculated from 
da [3].
𝜕z[3]
a[2]
Recall:
ak[2] = h(zk[2]) 
zk[2] = wk1[2] a1[1] + ⋯+ wk4[2] a4[1] + bk[2]
• Error gradients are backpropagated layer by layer
through the network to calculate the gradient
.

### 第 42 页

Calculating
𝜕wkj[L−2] and
𝜕J
𝜕J
𝜕bk[L−2]
Backpropagation
• If da [1] is known, 
𝜕J
𝜕w12[2] = da1[1] 𝜕a1[1]
𝜕z1[1] x2
da [3] 
da [2] 
da [1]
• The other derivatives in this layer are calculated in 
the same way.
• Note that da1[1]
= da1[2] 𝜕a1[2]
𝜕z1[2]
𝜕a1[1] + da2[2] 𝜕a2[2]
𝜕z2[2]
𝜕a1[1] + da3[2] 𝜕a3[2]
𝜕z3[2]
a[1]
= da1[2] 𝜕a1[2]
𝜕z1[2]
𝜕z1[2] w11[2] + da2[2] 𝜕a2[2]
𝜕z2[2]
𝜕z2[2] w21[2] + da3[2] 𝜕a3[2]
𝜕z3[2]
𝜕a1[1]
Recall:
ak[1] = h(zk[1]) 
zk[1] = wk1[1] x1 + ⋯+ wk3[1] x3 + bk[1]
𝜕z3[2] w31[2]
• All the elements in da [1] can be calculated from da [2].

### 第 43 页

Backprop in Matrix Notation
da1
[1] = da1
[2] 𝜕a1
𝜕z1[2] w11
[2]
[2] + da2
[2] 𝜕a2
𝜕z2[2] w21
[2]
[2] + da3
[2] 𝜕a3
𝜕z3[2] w31
[2]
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
𝜕z1
[2] w13
[2]
[2] + da2
[2] 𝜕a2
𝜕z2
[2] w23
[2]
[2] + da3
[2] 𝜕a3
𝜕z3
[2] w33
[2]
[2]
da4
[1] = da1
[2] 𝜕a1
𝜕z1
[2] w14
[2]
[2] + da2
[2] 𝜕a2
𝜕z2
[2] w24
[2]
[2] + da3
[2] 𝜕a3
𝜕z3
[2] w34
[2]
[2]
da[1] = da1[1], da2[1], da3[1], da4[1]
= da1[2] 𝜕a1[2]
𝜕z1[2] , da2[2] 𝜕a2[2]
𝜕z2[2] , da3[2] 𝜕a3[2]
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
𝜕z3[2]
• Generally, in matrix notation: da [l-1] = da [l] ∘
𝜕a1[l]
𝜕z1[l] ,
𝜕a2[l]
𝜕z2[l] , … W l

### 第 44 页

Recall: What is da
dz when a = σ z =
1
1 + e−z ?
dσ z
dz
= d
1
1 + e−z
dz
d
dz 1
1 + e−z −d
dz 1 + e−z
−d
dz e−z
=
1 + e−z 2
=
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

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
whena=g(z)=
WORLDCLASSINASIA
1+e-N
da(z
[1+e-N
(1)（1+e-2）一
(1+e-2）2
（1+e-2）2
1+e-Z1+e-N
=g(z)(1ig(z))=a(1丨a)

### 第 45 页

Why ReLU makes neural networks train much 
faster?
𝜕zk[l] aj[l−1]
wkj[l] t ←wkj[l] t−1 −α
𝜕J
𝜕wkj[l]
𝜕J
𝜕wkj[l] = dak[l] 𝜕ak[l]
Sigmoid
ReLU
0.25
dz
= σ z
1 −σ z
σ z =
1
1 + e−z
dσ z
h z = max(0, z)
dσ z
dz
= σ z
1 −σ z
da [l-1] = da [l] ∘
𝜕a1[l]
𝜕z1[l] ,
𝜕a2[l]
𝜕z2[l] , … W l
attains a maximum at 0.25 when σ z = 0.5.

【图片说明】Why ReLU makes neural networks train much faster? 页：左半为 Sigmoid 曲线及其导数曲线（σ(z)=1/(1+e^-z)，导数 σ(z)(1−σ(z)) 在 σ=0.5 处最大仅 0.25，图上以粉字标 0.25）；右半为 ReLU 及其导数（h(z)=max(0,z)，导数在正区间恒为 1 的阶梯线），中间给出反向传播链式法则的梯度表达式。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
a，1l-1
dg(z)
ig(z)(1ig(z))
h(z)=max(o,z)
da(z)=g(z)(1ig(z))
da[11]=da[]
attainsamaximumat0.25wheng(z)=0.5

### 第 46 页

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

## Topic 7 - Feedforward Networks II.pdf（共 49 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 7 Feedforward Networks II:
Optimization, Regularization & Hyperparameter Tuning
1

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 7 Feedforward Networks II: Optimization, Regularization & Hyperparameter Tuning。

【图片内文字OCR】
Optimization,Rlaizton&HyperparameterTuning

### 第 2 页

Recap: Forward Prop and Back Prop
• Forward propagation: Take a batch of training data and perform forward propagation to compute the 
loss.
a [1] 
a [2] 
a [L-1]
a [L]
…
da [L-1] 
da [2] 
da [1]
da [L]
Input layer
Hidden layer 1 Hidden layer 2
Hidden layer L-1 Output layer
• Backpropagation: Backpropagate the loss to get the gradient of the loss with respect to each weight.

### 第 3 页

Computationally Expensive
• Gradient updates based on all training examples could be very expensive to 
compute for large neural networks, because:
• The number of parameters is quite large.
• The number of data points is generally also very large.
• Very bad idea for pretty much all neural networks!

### 第 4 页

Minibatch Learning
J = 
1
m ෍
1
ℬ෍
−y i log ŷ i
−1 −y i
log 1 −ŷ i
i ∈ℬ
i
• Solution: Compute gradients based on 
minibatches (fixed-size subsets) of training examples
• Minibatch learning is used almost universally in training deep neural networks.

### 第 5 页

Minibatch Learning
The training set is divided 
up into batches
Gradient 
based on ℬ3
wt, 1
wt, 0
wt, 2
wt, 3 = wt+1, 0
Gradient 
based on ℬ1
Gradient 
based on ℬ2
during which we perform ൗ
m
A single pass over the entire dataset is called an epoch,
ℬ updates to the parameters.

### 第 6 页

Full-Batch vs. Minibatch Learning
• Full-batch learning always travels 
perpendicular to the contour lines.
• Minibatch learning zigzags around the 
direction of steepest descent:
w1
w1
w2
w2
Gradient descent based on minibatches is also known as 
stochastic gradient descent.

### 第 7 页

Minibatch Learning with Different Batch Sizes
• The trajectory of stochastic gradient descent becomes noisier as the minibatch size decreases
• But it still makes good progress on average!

【图片说明】Minibatch Learning with Different Batch Sizes 页：三张并排等高线图，红色下降轨迹分别为 Minibatch size 100（平滑折返）、size 10（较抖）、size 5（抖得最厉害），说明 batch 越小随机梯度轨迹越嘈杂但平均仍在下行。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
55C
15.0
12.5
12.5
125
10.0
10.0
10.0
Minibatchsize：100
Minibatchsize：10
Minibatchsize:5
10.0
12.5
15.0
10：0
12.5
15.0
10.0
12.5
15.0

### 第 8 页

Learning Curves
Sometimes cost functions can look
funnylossfunctions.tumblr.com.

【图片说明】Learning Curves 页：左侧折线图（纵轴 Loss、横轴 Number of updates），四条曲线对应 Minibatch size 100/10/5，虚线标 Minimum: 0.125；右上贴一张来自 lossfunctions.tumblr.com 的“奇怪损失函数”截图，多条彩色曲线剧烈起伏。

【图片内文字OCR】
Minibatchsize=100
(fullbatch)
wwwwwwwmm.
Minibatchsize=10
Minibatchsize=5
DDON
Wwwwwwwwww
wwW
wwwwyhococbbcm
SSOT
Minimum：0.125
Numerofupdates

### 第 9 页

Concept Check: Is there a flaw here?
• Train a dog/cat image classifier using mini-batch gradient descent; The classes are 
balanced.
• You have split your dataset into train, validation, and test sets.
• Within the training set, the images are ordered in such a way that all the dog images come 
first and all the cat images come after.

### 第 10 页

Concept Check: Is there a flaw here?
• Train a dog/cat image classifier using mini-batch gradient descent; The classes are 
balanced.
• You have split your dataset into train, validation, and test sets.
• Within the training set, the images are ordered in such a way that all the dog images come 
first and all the cat images come after.
In practice: Shuffle the dataset (like a deck of cards) once
 in advance;
Then, construct each batches out of consecutive samples.

### 第 11 页

Choosing Minibatch Size
• The minibatch size is a hyperparameter that needs to be set.
• For small datasets (e.g., < 2000 examples), just use full-batch gradient descent
• For large neural networks with large and redundant training sets
• Typically, a power of 2 (e.g., 64, 128, 256, 512, or 1024) for computational efficiency on 
modern hardware.
• Make sure minibatches fit in GPU/CPU memory

### 第 12 页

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

【图片说明】The Loss Surface for Large Networks 页：右侧上方为蓝橙配色的三维损失曲面（标 Local Minima、Saddle Point、Global Minima），下方为绿色网格状三维马鞍面图；左侧文字说明大网络损失面多为鞍点而非局部极小，梯度下降常“卡”在鞍点。

### 第 13 页

The Loss Landscape of Neural Nets
Loss
Pretty hard to visualize, because neural networks 
have very large numbers of parameters
But we can give it a try with some clever 
dimensionality reduction tricks
Neural Network Params
Source: https://arxiv.org/pdf/1712.09913.pdf

【图片说明】The Loss Landscape of Neural Nets 页：一整幅红褐色三维崎岖山地渲染图（纵轴 Loss、横轴 Neural Network Params），旁注说明参数极多难以可视化，可借助降维技巧尝试；来源 arxiv 1712.09913。

### 第 14 页

Popular Hypotheses
• In large networks, saddle points are far more common than local 
minima.
• Frequency of occurrence exponential in network size
• Most local minima are equivalent 
and close to global minimum
• This is not true for small networks.
Source: https://arxiv.org/pdf/1412.0233.pdf

【图片说明】Popular Hypotheses 页：左侧说明大网络中鞍点远多于局部极小（出现频率随网络规模指数增长）、多数局部极小接近全局极小但对小网络不成立；右下为 loss 值分布的小提琴/柱状图，按隐藏单元数 25、50、100、250、500 用不同颜色区分。

### 第 15 页

How to deal with extremely hilly loss 
landscape?
• Idea 1: Try lots of different learning rates and see what works “just right”
• Idea 2: Design an adaptive learning rate that “adapts” to the landscape.
• Learning rates are no longer fixed and can be made larger or smaller depending on:
• How large gradient is; how fast learning is happening; size of particular weights; 
etc
• Examples of adaptive optimization algorithms: Adam, 
Adagrad, RMSProp, etc.

【图片说明】How to deal with extremely hilly loss landscape? 页：右上为粉蓝色崎岖地形渲染图；左侧给出两条思路——试多个学习率找“刚好合适”的、设计自适应学习率（按梯度大小/学习进度/权重规模动态调整），并列举 Adam、Adagrad、RMSProp 等自适应优化器。

### 第 16 页

Effects of Learning Rate Magnitudes
Loss
very high learning rate
low learning rate
high learning rate
good learning rate
Epoch
Plateau
• A practical guideline that allows us to search over the space of this hyperparameter more efficiently: 
 ... , 0.0001 , 0.001 , 0.01 , 0.1 , 1 , ...

### 第 17 页

Learning Rate Decay
Reduce 
learning 
rate helps
Plateau
Bad local optimum
Good local optimum
• When the cost function is not convex, having a large learning rate can actually help escape 
local optima and get out of plateaus.
• However, always having a large learning rate will ensure that you never ever find a solution.

### 第 18 页

Case Study: AlexNet
AlexNet (2012), a deep convolutional neural network architecture
, achieved a near-human-
level accuracy in image recognition tasks and won 
the ImageNet challenge in 2012.

【图片说明】Case Study: AlexNet 页：左侧为 AlexNet 网络结构图（卷积层 11×11、5×5、3×3 与 3×3 池化、全连接层 4096/1000，含多 GPU 分支与输入 227×227×3），右侧为一张由大量 ImageNet 小图拼成的缩略图墙。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
dense
128
224
224
1000
stridle
dense
dense
Pooling
Pooling
Max
192
192
128
Pooling
128
2048
2048

### 第 19 页

Concept Check: Why accuracy jumps when we 
reduce LR?
Accuracy
α = 0.01
α = 0.001
α = 0.0001
AlexNet trained on ImageNet
Training accuracy
Validation accuracy
Epoch: number of passes over the 
dataset

【图片说明】Concept Check 页：一幅 AlexNet trained on ImageNet 的准确率曲线图，纵轴 Accuracy、横轴 Epoch（Number of passes over the dataset），蓝色为 Training accuracy、粉色为 Validation accuracy；图上方用 α=0.01、α=0.001、α=0.0001 标出分段，说明学习率阶梯式下降时准确率出现跃升。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
0.85
0.80
0.75
0.70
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
0.15
0.05

### 第 20 页

3D loss landscape visualizer: https://losslandscape.com/explorer

【图片说明】整页为 losslandscape.com/explorer 生成的 3D 损失景观大图：紫蓝与粉红交织的深邃山谷地形，左下角给出网址链接。

【图片内文字OCR】
3DLossLandscapevisualizer：https://osslandscape.com/explorer

### 第 21 页

Concept Check: Why accuracy jumps when we 
reduce LR?
Loss
High learning rate 
explores broad basin
Lower learning rate 
resolves finer structure
Smallest learning rate settles 
into deep, narrow ravine
Entering a deeper region 
can lead to a jump in 
accuracy.

【图片说明】Concept Check 页（示意图）：一条 Loss 曲线由右向左有三个盆状凹陷，配彩色注记——High learning rate explores broad basin、Lower learning rate resolves finer structure、Smallest learning rate settles into deep, narrow ravine，以及 Entering a deeper region can lead to jump in accuracy。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
resolvestinerstructure

### 第 22 页

Learning Rate Decay Schedule
• Option 1: Decrease the learning rate every fixed number of steps
tf.keras.optimizers.schedules
E.g., ExponentialDecay(initial_learning_rate, decay_steps, decay_rate, ...)
• Option 2: Adjust the learning rate only when needed
• Step 1: Train with a fixed learning rate until loss stagnates 
• Step 2: Let α ←ρα, where typically ρ < 0.1 
• Step 3: Return to step 1 and continue training from where we left off
tf.keras.callbacks
ReduceLROnPlateau(monitor='val_loss', factor=0.1, patience=10, ...)

### 第 23 页

Intuition: Separating learning rates for 
different dimensions
• Many of the convergence issues arise 
because we force the same learning rate on all 
parameters.
• Observation: Steps in “oscillatory” 
directions show high variance.
• We want to choose the right learning rate 
for each dimension to damp oscillations.
• Algorithms such as Adam, Adagrad, and
RMSPropcaneffectivelyshrinklearning rate 
alongoscillatory directions.
α1
α2

### 第 24 页

Comparison among Different Optimization 
Algorithms
Source: https://medium.com/@LayanSA/complete
-guide-to-adam-optimization-1e5f29532c3d

【图片说明】Comparison among Different Optimization Algorithms 页：左图为二维 Optimizer Comparison 曲线图，图例列出 SDG、SDG with Momentum、Adagrad、RMSprop、Adam；右图为橙色三维碗状曲面，面上多条不同颜色的优化轨迹汇聚到中心最低点。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
OptimizerComparison
OptimizerComparisor
SDG
SDG
SGDwithMomentum
SGDwithMomentum
AdaGrad
AdaGrad
RMSprop
RMSprop

### 第 25 页

How to choose among all these optimizers?
• A rule of thumb:
• Adam is a good default choice in many cases; it often works okay even with 
constant learning rate.
• Some variants of SGD can outperform Adam but may require more tuning of 
learning rate and its decay schedule.

### 第 26 页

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
Can be replaced with any 
Keras optimizer
model.compile(optimizer=opt_algo, loss=loss_fn)
model.fit(x_train, y_train)
model.predict(x_new)

### 第 27 页

Recap: Feature Scaling
• We want all input features to be roughly on the same scale.
• Simple solution: Normalize the inputs to have zero mean and unit standard deviation

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA

### 第 28 页

Normalizing Activations?
W [3] , b [3]
Input layer
Hidden layers
Output layer
a [2]
What if we start getting really different scales for each dimension here?
Question: Can we normalize these activations, too?

### 第 29 页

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

### 第 30 页

Batch Normalization (Optional)
• Step 1: Standardize the output of a layer 
based on the statistics of the current minibatch ℬt
E.g. 8 features
μ1
μ2
σ1
σ2
minibatch standard 
deviation
ොμℬt =
⋮
minibatch 
mean
ොσℬt =
⋮
ℬ examples in ℬt 
z i = x i −ොμℬt
⋮
μ8
σ8
ොσℬt
⋮
μ1 , σ1

### 第 31 页

Batch Normalization (Optional)
• Step 2: Rescale each dimension withγj and shift the output with βj. Learn them as part of 
model training.
• If we denote a normalized example by 
z i , the output of Batch Norm is γۨ
z i + β .
γ1
γ2
β1
β2
E.g. 8 features
scale 
parameter
γ =
⋮
β =
⋮
shift 
parameter
z i
γ8
β8
γ1
γ2
z1 i
β1
β2
⋮
ۨ
z2 i
⋮
+
⋮
γ8
z8 i
β8

### 第 32 页

Batch Normalization During Inference (Optional)
• During training, the mean and variance 
estimates are calculated for each minibatch.
• During inference, we should use some 
fixed statistics of the entire dataset.
• Can’t do this at inference time!
Exponential moving averages 
of the mean and variance
μt ←𝜌 μt−1 + 1 −𝜌 ොμℬt
σ2t ←𝜌 σ2t−1 + 1 −𝜌 ොσ2ℬt
At the end of training, save the final values of μt and σ2t as μ and σ2
So, batch norm functions differently between
training& inference modes.

### 第 33 页

Implementation in Keras
tf.keras.layers.BatchNormalization
BatchNormalization(...,
 center=True, scale=True, 
 beta_initializer='zeros', gamma_initializer='ones',
...)
Sequential([...,
After activation step:
Before activation step:
Sequential([...,
Dense(unit=64, activation='relu'),
 BatchNormalization(),
 ...])
Dense(unit=64),
 BatchNormalization(),
 ReLU(),
...])

### 第 34 页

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

### 第 35 页

regularizers
Regularizing Neural Networks: Weight Decay
• In deep learning, weight decay remains a popular tool for addressing overfitting.
• Penalize large weights using penalties or constraints on their squared values (L2 
regularization) or absolute values (L1 regularization).
tf.keras.regularizers
tf.keras.layers.Dense
kernel_regularizer=regularizers.L2(0.01)
or regularizers.L1(0.001)

### 第 36 页

Early Stopping
• If we have lots of data and a big model, it’s very expensive to keep re
-training it with 
different weight penalties or different architectures.
• It is much cheaper to start with very small weights and let them grow until the 
performance on the validation set starts getting worse.
• Smaller weights give the network less capacity. 
• The capacity of the model is limited because the weights have not had time to grow big.

### 第 37 页

Regularizing Neural Networks: Early Stopping
• In practice, stop training when the validation error has not decreased for some number of 
epochs (called apatience period).
Loss
tf.keras.callbacks.EarlyStopping
Underfitting
Overfitting
Stoptraining here!
Validation
Training
TrainingEpochs

### 第 38 页

Regularizing Neural Networks: Dropout
• While training, randomly “drop” neurons with some probability 
p during each forward/ 
backward pass.
A sub-
network 
sampled on
one step
A different 
sub-network 
sampled on
a different 
step
Full network

### 第 39 页

In layer 1:
Dropout Prob. = 0.4
In layer 3:
Dropout Prob. = 0.2
Different layers can have different dropout probabilities.

【图片说明】Dropout 示意图：四个竖排列的神经元层，部分节点被斜线划掉表示失活，右侧标注 In layer 1 Dropout Prob = 0.4、In layer 3 Dropout Prob = 0.2、iteration: 1，末端输出 prediction；页底说明不同层可设不同 dropout 概率。

【图片内文字OCR】
HKUST
BUSINESSSCHOOL
香港科大商學院
WORLDCLASSINASIA
iteration：
prediction

### 第 40 页

How could Dropout possibly be a good Idea?
• Forces the network to have a redundant representation
• Intuition: Can’t rely on any one feature
; Try to spread out weights
has an ear
has a tail
is furry
X
cat score
has claws
X
mischievous 
look

### 第 41 页

Why having redundant representations 
is a good thing?
• If the network sees a lot of fluffy/furry cats during training, an easy 
shortcut is to just use “is furry” to predict “cat”.
• E.g., Set a very high weight on “is furry”
• The resulting model will have difficulty 
distinguishing a cat vs. non-cat, when it is 
fed a hairless cat or a fluffy-looking being.
A hairless cat
A fluffy-looking goldfish

【图片说明】Why having redundant representations is a good thing? 页：上方一张毛茸茸长毛猫照片，下方两张小图分别为 A fluffy-looking goldfish（橙红金鱼）与 A hairless cat（无毛猫）；文字说明若训练时多见毛茸茸的猫，网络会走“毛茸茸=猫”的捷径，遇到毛茸茸金鱼或无毛猫就会判断失误。

### 第 42 页

Different Behaviors Between Training & 
Inference (Optional)
At inference time, no dropout
At training time, the output of each 
neuron is set to 0 with probability p
If we denote the output of a 
neuron by x, the expected output 
from this neuron is
1 −p x + p 0 
during training.
Trainning
Prediction
So, expected output at training time 
≠ output at prediction time
Question: How to keep the same expected output?
Solution: We typically divide the output of each neuron by1 −p at trainning time.

### 第 43 页

Implementation in Keras
tf.keras.layers.Dropout
Dropout(rate, seed=None, ...)
Sequential([...,
Dense(unit=64, activation='relu'),
 Dropout(rate=0.2),
 ...
])
Even the state-of-the-art neural networks get a 1–2% accuracy boost
simply by adding dropout

### 第 44 页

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

### 第 45 页

Hyperparameter Tuning

【图片说明】过渡页：整页为金属滑杆/推子特写照片，带蓝紫粉光晕，居中白字 Hyperparameter Tuning。

### 第 46 页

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

### 第 47 页

How do we pick them?
Loss
very high learning rate
• Recognize which is which: this can really matter!
• Bad learning rate, etc. Their effects show up very early on in the 
training process.
• Effect of architecture usually only apparent after training is 
done.
high learning rate
low learning rate
good learning rate
Epoch
Accuracy still going up, 
you need to train longer
Huge train/validation gap means overfitting! 
Increase regularization, get more data
No gap between train/validation means underfitting.
train longer, use a bigger model
Accuracy
Accuracy
Accuracy
Train
Train
Train
Validation
Validation
Validation
Time
Time
Time

### 第 48 页

How do we pick them?
• Some hyperparameters are more important than others
• Use random hyperparameter search instead of grid one
Grid Layout
Random Layout
UnimportantParameter
UnimportantParameter
ImportantParameter
ImportantParameter
Source: https://jmlr.org/papers/volume13/bergstra12a/bergstra12a.pdf

### 第 49 页

How do we pick them?
• Coarse to fine: start with broad sweep, then 
zero in
• First stage: only a few epochs to get rough 
idea of what values work
• Second stage: finer search, longer running 
time
• repeat as necessary
for count in range(100):
adjustrange
for count in range(100):
reg = 10 ** np.random.uniform(-5, 5)
 lr = 10 ** np.random.uniform(-3, -6)
reg = 10 ** np.random.uniform(-4, 0)
 lr = 10 ** np.random.uniform(-3, -4)

---

## Topic 8 - Convolutional Networks I.pdf（共 52 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 8 Convolutional Networks I:
Image Classification with CNNs

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 8 Convolutional Networks I: Image Classification with CNNs。

【图片内文字OCR】
Topic8ConvolutionalNetworksl:

### 第 2 页

Computer Vision
“What does it mean, to see? The plain man's answer (and Aristotle's, too) would be,
to know what is where by looking.”
— David Marr, Vision(1982)

【图片说明】过渡页：深色背景上由蓝色光点与连线勾勒出一只眼睛形状，居中白字 Computer Vision，下方引 David Marr《Vision》(1982) 的句子：“What does it mean, to see? … to know what is where by looking.”

### 第 3 页

To discover from images what is present in the world,
where things are, 
what actions are taking place, to predict and anticipate events in the world

【图片说明】城市街景照片（纽约街道、黄色出租车、行人），画面中多辆汽车、行人、交通灯、背包等被粉红色矩形框标注，页顶文字说明计算机视觉要发现图像里有什么、在哪里、在做什么并预测事件。

### 第 4 页

The Rise and Impact of Computer Vision
Robotics
Biology & Medicine
Accessibillity
Autonomous Driving
Mobile
Computing

【图片说明】The Rise and Impact of Computer Vision 页：五张小图分列——Robotics（机器人在仓库推车）、Accessibility（手机屏幕播报文字）、Biology & Medicine（两张乳腺 X 光片并带黄色标注框）、Autonomous Driving（带环状传感器视野叠加的车载画面）、Mobile Computing（手机里翻看家庭照片）。

### 第 5 页

Images areNumbers
255
134
134
…
22
255
100
99
…
22
123
94
…
82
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
123
94
…
4
77
Blue
120
92
95
…
⋮
⋮
⋱
⋮
67
83
…
142
⋮
⋮
⋱
⋮
13
Green
⋮
⋮
⋮
⋱
⋮
67
83
…
94
Red
67
83
77
…
202
An image is just a matrix of numbers [0,255], i.e., 1080 1080 3 for an RGB image

### 第 6 页

Image Classification
• Given multiple categories of images, what are key features that distinguish one 
category from another?
Door, Windows, Steps
Nose Eyes,Mouth
Wheels, License
Plate, Headlights

【图片说明】Image Classification 页：三张示例图下方标注类别判别关键特征——戴帽女士照片（Nose Eyes, Mouth）、越野吉普车（Wheels, License Plate, Headlights）、带门廊的房子（Door, Windows, Steps）。

### 第 7 页

Manual FeatureExtraction
Definefeatures
Domainknowledge
Detect features to classify
Viewpoint Variation
Scale Variation
Deformation
Occlusion
Problems?
Intra-Class Variation
Background Clutter
Illumination Conditions

【图片说明】Manual Feature Extraction 页：顶部三个蓝色流程箭头 Domain knowledge → Define features → Detect features to classify；下方九张小图演示识别难点：Viewpoint Variation（同雕塑不同视角三张）、Scale Variation、Deformation、Occlusion、Illumination Conditions（黑白人影）、Background Clutter（雪豹）、Intra-Class Variation（多种椅子家具）。

### 第 8 页

Learning FeatureRepresentations
• Can we learn a hierarchy of features directly from the data instead of hand 
engineering?
Low-level features 
Mid-level features 
High-level features
Edges, Darkspots
Eyes, Nose, Ears
Facial Structure

【图片说明】Learning Feature Representations 页：三组灰度特征图并排——Low-level features（边缘、暗斑）、Mid-level features（眼睛、鼻子、耳朵）、High-level features（人脸结构），用以说明可从数据中学到分层特征而不必手工设计。

### 第 9 页

Example Dataset: CIFAR10
10 classes
plane
50,000 training images
10,000 testing images
car
Each image is 32 × 32 × 3
bird
cat
10 units
deer
dog
softmax
frog
…
horse
…
ship
truck

【图片说明】Example Dataset: CIFAR10 页：左侧为 10 类（plane、car、bird、cat、deer、dog、frog、horse、ship、truck）图片网格；右侧列出 10 classes / 50,000 training images / 10,000 testing images / 每张 32×32×3，并画出一个简单网络（输入→100 units→10 units→softmax）。

### 第 10 页

Example for 2× 2 image, 3 classes 
(Ship/Cat/Dog)
Stretch pixels into column
0.2
-0.5
0.1
2.0
56
1.1
-98.3
56
231
234
+
=
24
2
1.5
1.3
2.1
0.0
24
3.2
441.8
0.0
0.25
0.2
-0.3
-1.2
61.5
Inputimage (2,2)
2
W
b
x
+
f(x; W) =

### 第 11 页

Interpreting a Linear Classifier
Instead of stretching pixels
out into columns, we can 
equivalently stretch rows
56
234
f(x; W) = W x + b
24
2
Stretch pixels into column
of W into images!
0.2
-0.5
1.5
1.3
0.0
0.25
56
234
0.2
-0.5
0.1
2.0
56
1.1
-98.3
0.1
2.0
2.1
0.0
0.2
-0.3
24
2
1.5
1.3
2.1
0.0
234
24
+
3.2
=
441.8
+
+
+
0.0
0.25
0.2
-0.3
2
-1.2
61.5
1.1
3.2
-1.2
-98.3
441.8
61.5
=
=
=

### 第 12 页

Two views of the same operation
56
∙
234
0.2
-0.5
56
234
0.2
-0.5
0.1
2.0
24
0.1
2.0
24
2
2
Dot product of two vectors (after
Element-wise multiplication (i.e., multiply entries
flattening)
position by position)
followed by summing over the resulting products

### 第 13 页

Interpreting a Linear Classifier: 
Visual Viewpoint
56
234
• Linear classifier 
learns one 
“template” per 
category.
24
2
plane
car
bird
0.2
-0.5
1.5
1.3
0.0
0.25
cat
• But, context 
correlations and
appearance 
diversity can easily 
overwhelm the 
learned templates
0.1
2.0
2.1
0.0
0.2
-0.3
deer
dog
plane car bird cat
frog
deer
horse
ship
dog frog horse ship 
truck
truck

【图片说明】Interpreting a Linear Classifier: Visual Viewpoint 页：左侧仍是 CIFAR10 图片网格，中列为每类学到的权重模板可视化小图与 2×3 权重数值块，右侧为放大后的 10 张类别模板图（plane、car、bird、cat、deer、dog、frog、horse、ship、truck）；文字指出线性分类器每类只学一个模板，难以覆盖语境相关性与外观多样性。

### 第 14 页

1st layer can be viewed as a bank of templates; 
2nd layer recombines templates
FeedforwardNetworks
100 units
10 units
softmax
…
…
…
Discernable spatial structures start to emerge!
But most templates are still not interpretable!

【图片说明】Feedforward Networks 页：左侧为网络结构（绿输入 → 100 units 蓝层 → 10 units 红层 → softmax），右侧为 1st layer 学到的大量彩色模板小图网格；标注说明“第一层可看作模板库、第二层重组模板”，并指出可辨的空间结构开始出现但多数模板仍不可解释。

### 第 15 页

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

【图片说明】Translation Invariance 页：左侧照片中一只灰猫与一只被紫色箭头指着的虎斑猫（Prediction: Cat）；右侧文字说明图像识别中图案的位置不重要、只有图案是否出现才重要，因此需要无论目标位置在哪都能激活的网络。

### 第 16 页

Locality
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
=?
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
We want to be able to classify an X as an X even if it’s 
shifted, shrunk, rotated, and
deformed.

### 第 17 页

Instead, Looking for Local Patterns
=
=
=

【图片说明】Instead, Looking for Local Patterns 页：两个黑底白格矩阵（棋盘状），分别用蓝、红、黄色框标出相同的局部图案，并用等号连接左右对应的局部块，说明应寻找局部模式而非全局位置。

### 第 18 页

Recap: Viewing Weights as Templates
Input:
A grayscale image, i.e., a 2-
dimensional array of pixelvalues
56
234
24
2
Template 
matching 
scores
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
+
+
+
1.1
3.2
-1.2
=
=
=
-96.8
437.9
61.95

### 第 19 页

Convolution
• Instead of “global templates”, we use 
“local templates”, called filters.
• Slide (convolve) overall spatial
locations and produce a 2-
dimensional array of numbers as 
output.
• The “patchy” operation is called 
convolution.
1 number
An array of numbers

### 第 20 页

Filters to Detect Local Features
Filter 1
Filter 2
Filter 3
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
Filters
We can have different filters detect 
different interesting local patterns.

### 第 21 页

The ConvolutionOperation
1
-1 -1
-1
1
-1
-1 -1
1
Add theoutputs
Element-wise 
multiply
1
1
1
3 × 3
1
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
1
1
9
9 × 9
7 × 7

### 第 22 页

The ConvolutionOperation
1
-1 -1
-1
1
-1
-1 -1
1
Add theoutputs
Element-wise 
multiply
1
1
-1
3 × 3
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
9
5
9 × 9
7 × 7
The filtering output somehow indicates how well the feature is represented in
different portions of the image.

### 第 23 页

The ConvolutionOperation
• We slide the filter over the input image, element
-wise multiply, and add the outputs:
A feature map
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
-1 -1
-1
1
-1
-1 -1
1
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
Convolution
-1
1
-1
3
-1
9
-1
Operator
3
-1
5
3
1
-1
7

### 第 24 页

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
1
-1
-1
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
-1
1
-1
-1
-1
1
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
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 -1 -1 1 -1 -1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
0.33 -0.55
0.11
-0.11
0.11
-0.55
0.33
1
-1
1
-0.55
0.55 -0.55
0.33 -0.55
0.55 -0.55
0.11
-0.55
0.55 -0.77 0.55 -0.55
0.11
-1
1
-1
1
-1
1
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
-1 -1 -1 -1 -1 -1 -1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 -1 -1 1 -1 -1 -1 -1
-1 -1 -1 1 -1 1 -1 -1 -1
-1 -1 1 -1 -1 -1 1 -1 -1
-1 1 -1 -1 -1 -1 -1 1 -1
-1 -1 -1 -1 -1 -1 -1 -1 -1
0.33 -0.11
0.55
0.33
0.11
-0.11
0.77
-1
-1
1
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
-1
1
-1
1
-1
-1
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

### 第 25 页

Featuremaps are sometimes visually 
meaningful
Original
Sharpen
Edge Detect
“Strong” Edge Detect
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
−1
−2
−1
0
0
0
0
−1
0
0
1
0
1
2
1

【图片说明】Feature maps are sometimes visually meaningful 页：同一张 Lena 头像的四张灰度处理结果：Original、Sharpen、Edge Detect、"Strong" Edge Detect，每张下方列出所用 3×3 卷积核数值。

### 第 26 页

Learning Weights in Filters
A small pattern
1 number
A collection of weights
Instead of tuning the numbers in a filter manually, we
can use a neural networkto learn its elements
automatically from data.

### 第 27 页

Convolutional Layer
32 × 32 × 3 colorimage 
5 × 5 × 3 filter
Output of the filtering 
operation + bias = 1number
32
28
convolve (slide) overall
spatial locations
32
28
3
Filters can have depth
1

### 第 28 页

Convolutional Layer
32 × 32 × 3 image 
5 × 5 × 3 filter
32
28
convolve (slide) overall
spatial locations
32
28
3
1
1

【图片说明】Convolutional Layer 页：左侧为 32×32×3 的图像块（3 个通道面），一个 5×5×3 的滤波器块从中滑过，箭头指向右侧 28×28 的多个特征图叠层（标 1、28、28），中间标注 convolve (slide) over all spatial locations。

### 第 29 页

Convolutional Layer
6 feature maps, each28 × 28 × 1
Convolution Layer
32
6 5 × 5 × 3 filters
Also, 6 biasterms
32
3
Stack themto 
geta 28 × 28 × 6 outputvolume!

### 第 30 页

Convolutional Neural Networks
ConvNetis a sequence of Convolution Layers
CONV, e.g.,
6 5 × 5 × 3 filters
CONV, e.g., 
10 5 × 5 × 6 filters
...
CONV
32
28
24
28
24
32
6
10
3

### 第 31 页

IntroducingNonlinearities
• Apply after every convolution operation (i.e., after convolutionallayers)
• ReLU: pixel-by-pixel operation that replaces all negative values by zero. 
Non-linearoperation!
tf.keras.layers.ReLU
Only non-negativevalues
Black = negative; white =positivevalues
tf.keras.layers.Activation('relu')

【图片说明】Introducing Nonlinearities 页：右侧为 ReLU 曲线 f(x)=max(x,0) 小图；下方左右两张特征图对比（左图黑=负值、白=正值 → 右图只剩非负值），中间粉色箭头；还给出 tf.keras.layers.ReLU 与 tf.keras.layers.Activation('relu') 代码。

### 第 32 页

What do Conv filters learn?
• First-layer conv filters: local image templates 
(Often learns oriented edges, opposing colors)
ReLU(x)
x
AlexNet: 64 filters, each 11 × 11 × 3
Source: https://dl.acm.org/doi/pdf/10.1145/3065386

【图片说明】What do Conv filters learn? 页：左侧卷积示意（输入块经 ReLU 得特征块）；右侧大网格展示 AlexNet 的 64 个 11×11×3 第一层滤波器，可见各种边缘、对立色斑纹；文字说明第一层 conv 多学到局部模板（定向边缘、对立色）。

### 第 33 页

What do Conv filters learn?
• Deeper conv layers: Harder to visualize
• Tend to learn larger structures e.g. eyes, letters
ReLU(x)
x
6th layer conv layer from an ImageNet model
Source: https://arxiv.org/pdf/1412.6806

【图片说明】What do Conv filters learn? 页续：左侧同为卷积示意；右侧一幅大尺寸特征图可视化（约 6 阶层的卷积层输出网格），可辨认出眼睛、字母 E/F 等较大结构；文字说明深层可视化更难，倾向于学更大结构。

### 第 34 页

Concept Check: How many parameters?
Case 2: A single feature map with a 5 × 5 convolution filter
Case 1: A single neuron in a fully-connected 
layer
64
64
64
64
3
3

### 第 35 页

Concept Check: How many parameters?
Case 2: A single feature map with a 5 × 5 convolution filter
Case 1: A single neuron in a fully-connected 
layer
5 × 5 × 3 + 1 = 76
A drastic reduction in 
number of parameters!
64
64
64 × 64 × 3 + 1 = 12289
64
64
3
3

### 第 36 页

Problem: Feature Maps Shrink with Each Layer
nout = nin −f + 1
where f denotes the 
filter size.
Also, the edge and corner pieces are used less than middle pieces.

【图片说明】Problem: Feature Maps Shrink with Each Layer 页：左图为 6×6 网格（黄/绿/蓝分区）示意图，右图为缩小后的 4×4 网格并把左上角标红；右侧给出公式 n_out = n_in − f + 1（f 为滤波尺寸），并说明边缘与角落像素被使用得更少。

### 第 37 页

Padding
• Solution: Add zero padding around the input before sliding the filter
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
0
0
where f denotes the 
filter size, and p
denotes the size of zero 
padding.
0
0
0
0
0
0
0
.

【图片说明】Padding 页：左侧示意图里绿色为有效输入区、灰色为在四周补零的边框、蓝色为卷积后输出区域；右侧为 5×5 网格图并把左上角一格涂粉，旁列公式 n_out = n_in − f + 2p + 1（f 为滤波尺寸、p 为零填充大小）。

### 第 38 页

Concept Check
• What is the size of zero padding if we want to preserve the spatial dimensionality?
5 × 5 filter
7 × 7 input
7 × 7 output

【图片说明】Concept Check 页：三张网格图并列，分别为 7×7 input（浅蓝）、5×5 filter（绿色）、7×7 output（白格），并提问“若要保持空间尺寸不变，零填充应设多少？”。

### 第 39 页

Concept Check
• What is the size of zero padding if we want to preserve the spatial dimensionality?
5 × 5 filter
7 × 7 input
7 × 7 output
nout = nin −f + 2p + 1

### 第 40 页

Receptive Fields
For convolution with filter size f, each element in the output
depends on a f × f receptive field in the input

【图片说明】Receptive Fields 页：左右两个 8×8 网格，左侧用黄色高亮 3×3 区域，虚线连到右侧网格中被压缩成的一个小黄格，说明输出中每个元素对应输入中 f×f 的感受野。

### 第 41 页

Receptive Fields
Each successive convolution adds f – 1 to the receptive field size.
The receptive field size of the l-th layer is 1 + l × f – 1
Problem: For large images, we need many layers for each output
to “see” the whole image.
Solution: Downsampleinside the network

### 第 42 页

StridedConvolution: Downsampling
5 × 5
3 × 3
• Stridespecifies how much we move the 
convolution filter at each step.
• The size of an output feature map
:
Stride = 1
nout = nin −f + 2p
5 × 5
s
+ 1
2 × 2
where f denotes the filter size, s denotes the 
stride, and p denotes the size of zero padding
Stride = 2

### 第 43 页

Implementation in Keras
depth
• LayerDimensions: 
h × w × d
where h and w are spatialdimensions, and
d (depth) = number of filters. 
• Every filter is also associated with a bias term
height
• The stride s
width
• Zero padding
• “Valid”: No padding
• “Same”: Pad so that output size is the same as the input 
size.
tf.train.MomentumOptimizer
tf.keras.layers.Conv2D(filters=d, kernel_size=(h, w), strides=s, padding='same')

### 第 44 页

Pooling: Another Way to Downsample
• Downsize spatial dimensions while keeping depth unchanged
• Applied channel-wise: each feature map is pooled independently
Width: 
224
•
Why useful?
Pool
Width: 
112
•
Accelerate the growth of 
theeffective receptive field
Height: 
224
Height: 
112
•
Improve computational efficiency
Depth: 64
Depth: 64

### 第 45 页

Max Pooling
Single depth slice
Max pooling
with 2 × 2 filters
•
Divide the depth slice into a grid of 
non-overlappingtiles
1
3
2
4
and stride 2
5
6
7
8
6
8
•
No learnable parameters
Height
3
2
1
0
4
3
1
2
3
4
•
Hyperparameters:
•
Filter size
•
Stride
Width
•
Pooling function, e.g., max, average, 
etc.
tf.keras.layers.MaxPool2D(pool_size=f, strides=s, ...)

### 第 46 页

Downsampling
Representations
max pooling 
with a filter size 
of 2 × 2 and a 
stride of 2
Convolution

【图片说明】Downsampling Representations 页：一个红色手写数字 8 的点阵图 → 卷积 → 得到三张不同响应的红色特征图（含一张红蓝色斑点图）→ 标注 max pooling，filter 2×2、stride 2 → 得到两张缩小后的数字 8 特征图。

### 第 47 页

Putting It All Together
Color Image
224 × 224 × 3
Activation Map
224 × 224 × 1
3 × 3 × 3 filter
Downsized Activation Map
112 × 112 × 1
Max
Pooling
Activation
Function
ReLU(x)
x
Batch Normalization also makes deep CNNs much easier to train
.

【图片说明】Putting It All Together 页：完整管线示意图——Color Image 224×224×3 经 3×3×3 filter 卷积得卷积响应，经 Activation Function(ReLU) 得 Activation Map 224×224×1，再 Max Pooling 得 Downsampled Activation Map 112×112×1；底部一行小字说明 Batch Normalization 也让深层 CNN 更易训练。

### 第 48 页

Representational Learning in Deep CNNs
Low-level features 
Mid-level features 
High-level features
Edges, Darkspots
Eyes, Nose, Ears
Facial Structure
Conv Layer 1
Conv Layer 2
Conv Layer 3

【图片说明】Representational Learning in Deep CNNs 页：三组灰度特征图并列——Low-level features（边缘、暗斑，标 Conv Layer 1）、Mid-level features（眼睛、鼻子、耳朵，Conv Layer 2）、High-level features（人脸整体结构，Conv Layer 3）。

### 第 49 页

CNNs for Classification Case Study: VGG-16
Feature Extractor
Classifier
• Contains 16 convand fc
layers.
• Only use 3 × 3 conv filters 
with stride 1 and pad 1, and 
2 × 2 max pool with stride 2
Convolution + ReLU
Max Pooling
Fully-connected + ReLU

【图片说明】CNNs for Classification Case Study: VGG-16 页：左侧输入 224×224 猫图，画面横向展开为 VGG-16 的多级卷积/池化特征块（Conv1–Conv5，尺寸从 224 逐级降到 7×7×512），右侧接 FC-6、FC-7、FC-8 全连接层（1×1×4096、1×1×1000）；图上方用箭头划分 Feature Extractor 与 Classifier 两段，下方图例区分 Convolution+ReLU、Max Pooling、Fully-connected+ReLU。文字说明共 16 个 conv+fc 层，只用 3×3 卷积（stride 1、pad 1）与 2×2 池化（stride 2）。

### 第 50 页

CNNs for Classification: FeatureExtractor
Feature Extractor
Classifier
• Learn features in input image through
convolution
• Introduce nonlinearity through 
activation function
• Reduce dimensionality and preserve 
spatial invariance withpooling
Convolution + ReLU
Max Pooling
Fully-connected + ReLU

【图片说明】CNNs for Classification: Feature Extractor 页：同一张 VGG-16 结构图被淡化处理，只把左侧 Feature Extractor 部分加亮；右侧三条要点说明其作用：通过卷积学特征、通过激活函数引入非线性、通过池化降维并保留空间不变性。

### 第 51 页

CNNs for Classification: Classifier
Classifier
• Conv and pool layers output high-
level features of input
• Fully connected layer uses these 
features for classifying input
image
• Express output as probability of 
image belonging to a particular 
class
Convolution + ReLU
Max Pooling
Fully-connected + ReLU

【图片说明】CNNs for Classification: Classifier 页：左侧为 VGG 尾部的 FC-6、FC-7、FC-8 全连接向量柱（4096、4096、1000）与 Softmax 输出概率柱图（Y 轴 0–1，约 0.46 等），箭头标 Fully connected；右侧说明全连接层用高级特征做分类、输出属于某类的概率。

### 第 52 页

BeyondClassification
ObjectDetection
SemanticSegmentation
ImageCaptioning
Grass, Cat, Tree, Sky
The cat is in the 
grass.
DOG, DOG, CAT

【图片说明】Beyond Classification 页：三张示例图——Semantic Segmentation（草地上狗与树/天空按颜色分割并标 Grass, Cat, Tree, Sky）、Object Detection（圣诞树下的狗与礼物盒带彩色检测框，标 DOG, DOG, CAT）、Image Captioning（草地上的小猫照片，配字幕 The cat is in the grass.）。

---

## Topic 9 - Convolutional Networks II.pdf（共 39 页）


### 第 1 页

ISOM 4030
Deep Learning for Business Applications
Topic 9 Convolutional Networks II: 
Advanced CNN Architectures & Applications

【图片说明】课程封面：深蓝笔刷底纹，白字 ISOM 4030 / Deep Learning for Business Applications，副标题 Topic 9 Convolutional Networks II: Advanced CNN Architectures & Applications。

### 第 2 页

ImageNet Large Scale Visual Recognition Challenge (ILSVRC)
30
28.2
25
25.8
152layers
152layers
152layers
20
15
16.4
10
11.7
19layers
22layers
5
7.3
6.7
3.6
3
2.3
5.1
Shallow
8 layers
8 layers
0
Lin etal.
Sanchez& 
Perronnin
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
Krizhevsky etal.
Zeiler
Simonyan&
(SENet)
Szegedy et al.
He et al .
(ResNet)
Russakovsky etal.
Shao etal.
Hu etal.
(AlexNet)
& 
Fergus
Zisserman
(VGG)
(GoogLeNet)

### 第 3 页

Case Study: AlexNet
Details:
3
Conv 11 × 11, Stride 4
96 filters
Overlapping 
MaxPool 3 × 3
Stride 2
Conv 5 × 5, Pad 
2
256 filters
256
Overlapping
MaxPool 3 × 3
Stride 2
•
First use of ReLU 
•
Dropout 0.5
96
96
256
•
SGD with batch size 128
227
55
27
27
13
13
•
Learning rate 0.01, 
reduced by 10 when val 
accuracy plateaus 
•
L2 weight decay 0.0005
227
55
27
27
Conv 3 × 3, Pad 1
384 filters
Conv 3 × 3, Pad 1
384 filters
Conv 3 × 3, Pad 1
256 filters
Overlapping
MaxPool 3 × 3
Stride 2
384
384
256
256
FC
FC
FC
13
13
13
13
6
6
4096
4096
1000
13
13

【图片说明】Case Study: AlexNet 页：右侧为 AlexNet 两行架构图（Conv 11×11 Stride 4 / 96 filters → Overlapping MaxPool 3×3 Stride 2 → Conv 5×5 Pad 2 / 256 filters → Conv 3×3 Pad 1 / 384、384、256 → Overlapping MaxPool → FC 4096/4096/1000），左侧列训练细节：首次使用 ReLU、Dropout 0.5、SGD batch size 128、learning rate 0.01 且在验证准确率停滞时降为十分之一、L2 weight decay 0.0005。

### 第 4 页

Softmax
Softmax
FC 4096
FC 1000
Case Study: VGGNet
FC4096
FC1000
FC 4096
Pool
FC 4096
Pool
3x3 conv, 512
3x3 conv, 512
• First architecture that uses principled design:
• All conv are 3 × 3 stride-1 pad-1
• All max pool are 2 × 2 stride-2
3x3 conv, 512
3x3 conv,512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
Pool
• Use a block of conv layers before a pool layer
• After pool, double the number of channels
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
• VGG-16 and VGG-19 only differs in the number of conv layers 
used for the later 2 conv blocks
3x3 conv, 512
Pool
3x3 conv, 512
Pool
3x3 conv, 512
Pool
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
Pool
3x3 conv, 512
Input
3x3 conv, 512
Input
VGG16
VGG19

### 第 5 页

Softmax
Softmax
FC 4096
FC 1000
Case Study: VGGNet
FC4096
FC1000
FC 4096
Pool
FC 4096
Pool
3x3 conv, 512
3x3 conv, 512
• Question: What is the effective receptive field of three 
3 × 3 conv (stride 1) layers?
3x3 conv, 512
3x3 conv,512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
Pool
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
Pool
3x3 conv, 512
Pool
3x3 conv, 512
Pool
3x3 conv, 512
Pool
A stack of three 3 × 3 conv (stride 1) layers has same effective 
receptive field as one 7 × 7 conv layer.
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
But deeper, more nonlinearities
3x3 conv, 512
Pool
3x3 conv, 512
Pool
And fewer parameters: 3 × 32 vs. 72 per channel
3x3 conv, 512
Input
3x3 conv, 512
Input
VGG16
VGG19

### 第 6 页

ImageNet Large Scale Visual Recognition Challenge (ILSVRC)
“Revolution of depth”
30
28.2
25
25.8
152layers
152layers
152layers
20
15
16.4
10
11.7
19layers
22layers
5
7.3
6.7
3.6
3
2.3
5.1
Shallow
8 layers
8 layers
0
Lin et
al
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
Sanchez& 
Perronnin
Krizhevsky etal
Zeiler
Simonyan&
(SENet)
Szegedy et al
He et al 
(ResNet)
Russakovsky et
al
Shao etal
Hu etal
(AlexNet)
& 
Fergus
Zisserman
(VGG)
(GoogLeNet)

### 第 7 页

He Kaiming
• Currently an associate professor at MIT
• Previously worked at Microsoft and Facebook
• A CUHK alumnus
• 2023 Future Science Prize Laureate

【图片说明】He Kaiming 页：左上列出其身份（现任 MIT 副教授、曾在 Microsoft 与 Facebook 工作、CUHK 校友、2023 未来科学大奖得主）；右上为其正装肖像照；下方为 Google Scholar 主页截图（Kaiming He, Associate Professor, EECS MIT，代表论文 Deep Residual Learning for Image Recognition，引用 351098，CVPR 2016）。

### 第 8 页

Case Study: ResNet
• What happens when 
we continue stacking deeper layers on a “plain” convolutional neural network?
The deeper model performs worse, but it’s not caused by overfitting.
Validation error
56-layer
Trainingerror
20-layer
56-layer
20-layer
Iterations
Iterations
• Hypothesis: the problem is an optimization problem, deeper models are harder to optimize

### 第 9 页

Residual (Skip) Connections
• Problem: How can we make deep models easier to train so that
adding extra layers is 
granted not to hurt performance?
• Solution: Using residual (skip) connections.
• Instead of x[l] = layer(x[l−1]), we let x[l] = x[l−1] + layer(x[l−1]).
x[l]
• layer(x[l−1]) learns “the residual”, x[l] −x[l−1] .
layer
Learning the residual is often easier than learning
the full transformation from scratch
x[l−1]

### 第 10 页

Softmax
FC 1000
Pool
ResNet: A Stack of Residual Blocks
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
3x3 conv, 512
• Every residual block has two 3 × 3 conv layers
x[l+1]
3x3 conv, 512
3x3 conv, 512, /2
• Periodically, double # of filters and downsample 
spatially using stride 2 (/2 in each dimension). 
Reduce the activation volume by half.
relu
…
conv
3x3 conv, 128
3x3 conv, 128
conv
x[l]
relu
3x3 conv, 128
3x3 conv, 128
3x3 conv, 128
3x3 conv, 128, /2
x[l−1]
3x3 conv, 64
3x3 conv, 64
Residual Block
3x3 conv, 64
3x3 conv, 64
3x3 conv, 64
3x3 conv, 64
Total depths of 18, 34, 50,
101, or 152 layers for 
ImageNet
Source: https://arxiv.org/pdf/1512.03385
7x7 conv, 64, /2
Pool
Input

### 第 11 页

Residual Connections
• Residual (skip) connections are thought to smooth the loss landscape and make training 
easier!
without residual connections
with residual connections
Source: https://arxiv.org/pdf/1712.09913.pdf
More visualizations: https://www.telesens.co/loss-landscape-viz/viewer.html

【图片说明】Residual Connections 页：两张三维损失地形渲染图左右对比——左图 without residual connections 表面极其崎岖尖峰密布，右图 with residual connections 是一个平滑的碗状凹面；文字说明残差（跳连）连接被认为能平滑损失面、让训练更容易，并附 arxiv 1712.09913 与 telesens 可视化链接。

### 第 12 页

Keras Implementation for Skip Connections
tf.keras.layers.Add
Residual connections require branching and merging of 2 paths.
Sequential API doesn’t support this; Use functional API
x[l+1]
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
conv
conv
x[l]
x[l−1]

### 第 13 页

Data Augmentation
• Create virtual training samples
• Rotation
• Random cropping
• Color shifting
• Geometric distortion
Original Image
Augmented Images

【图片说明】Data Augmentation 页：左侧一张白猫原图（Original Image），右侧 10 张增强样本网格：Horizontal、Vertically、+45 Rotation、-45 Rotation、Blur、Brighter、Noise added、Darker、Grayscale、Crop，下方标注 Augmented Images；左侧文字列出旋转、随机裁剪、颜色变换、几何变形等做法。

### 第 14 页

Transfer Learning with CNNs
1. Pre-TrainedonImageNet
2. Small Dataset (C classes)
3. BiggerDataset
FC-4096
FC-4096
FC-1000
FC-4096
FC-4096
FC-1000
Replace this, 
reinitialize the 
weights,
and train
FC-4096
FC-4096
FC-1000
Train these layers
MaxPool
MaxPool
MaxPool
With bigger 
dataset,train 
morelayers
Conv-512
Conv-512
Conv-512
Conv-512
Conv-512
Conv-512
Conv-512
Conv-512
MaxPool
Conv-512
Conv-512
MaxPool
Conv-512
Conv-512
MaxPool
MaxPool
MaxPool
Freezethese
MaxPool
Conv-256
Conv-256
Conv-256
Conv-256
Conv-256
Conv-256
Freezethese
Conv-128
Conv-128
MaxPool
Conv-128
Conv-128
MaxPool
Conv-128
Conv-128
MaxPool
Lower learningrate 
when fine-tuning; 1/10 of 
original LR is a good 
starting point
MaxPool
MaxPool
MaxPool
Conv-64
Conv-64
Conv-64
Conv-64
Conv-64
Conv-64
Image
Image
Image

### 第 15 页

Beyond Classification
ObjectDetection
SemanticSegmentation
ImageCaptioning
Grass, Cat, Tree, Sky
The cat is in the 
grass.
DOG, DOG, CAT

【图片说明】Beyond Classification 页：三张示例图——Semantic Segmentation（草地上狗与树/天空的彩色遮罩，标 Grass, Cat, Tree, Sky）、Object Detection（圣诞树下狗与礼物盒的检测框，标 DOG, DOG, CAT）、Image Captioning（小猫照片与句子 The cat is in the grass.）。

### 第 16 页

Driving Scene 
Segmentation

【图片说明】Driving Scene Segmentation 页：上半为城市道路行车视角照片（路面、树木、建筑、车流），下半为同一场景的彩色语义分割结果；右侧图例用色块列出 road、sidewalk、building、wall、fence、pole、traffic light、traffic sign、vegetation、terrain、sky、person、rider、car、truck、bus、train、motorcycle、bicycle 等类别。

### 第 17 页

Semantic Segmentation
Label each pixel with a semantic category!
Loss function: Average multi-class cross -entropy loss across pixels
Sky
Tree
Same width
Cat
Same 
height
Grass
. . . . . .
Pixel-level 
prediction
Source: https://arxiv.org/pdf/1411.4038.pdf
No. of units in the non-spatial 
dimension equals no. of classes

### 第 18 页

Semantic Segmentation
Fully Convolutional Network
Sky
Tree
Cat
. . .
Grass
However, doing all the convolutions at the full spatial resolution
is very computationally expensive!
Source: https://arxiv.org/pdf/1411.4038.pdf

### 第 19 页

Semantic Segmentation
Network designed with all convolutional layers,
with downsampling
 and upsampling operations
Sky
Tree
Cat
Grass
Source: https://arxiv.org/pdf/1411.4038.pdf

### 第 20 页

Learnable Upsampling with 
Transposed Convolution
nin = 2, nout = 4, stride = 2, p = 1
1
2
1
1x2
2x2
1x2
2
0
1
2x2
0x2
1x2
2
1
0
2
1
0x2
2x2
1x2
3
2
tf.train.MomentumOptimizer

### 第 21 页

Transposed Convolution
1
2
1
1x1
2x1
1x1
2
0
1
0
2
4
2x1
0x1
1x1
2
1
0
2
1
4
2
0x1
2x1
1x1
3
2

【图片说明】Transposed Convolution 页：左侧 2×2 蓝色输入网格（2 1 / 3 2），中间一个 3×3 绿色卷积核（1 2 1 / 2 0 1 / 0 2 1），粉色箭头指向右侧 4×4 灰色输出网格，网格中填入 1xt、2xt、0xt 等符号表示叠加结果，用以解释转置卷积的“展开”过程。

### 第 22 页

Transposed Convolution
1
2
1
2
0
1
0
4
0
1
2
1
0
2
1
4
2
2
1
1x3
2x3
1x3
3
2
2x3
0x3
1x3
0x3
2x3
1x3

【图片说明】Transposed Convolution 页（stride 2 示例）：同样 2×2 输入与 3×3 核，输出为 6×6 灰色网格，已填入 0、4、0、1、1x3、2x3、0x3 等部分数值，其余留空，说明步长为 2 时输出被“插空”放大。

### 第 23 页

Transposed Convolution
1
2
1
2
0
1
0
4
0
1
2
1
0
2
1
10
5
2
1
1x2
2x2
1x2
3
2
0
3
2x2
0x2
1x2
6
3
0x2
2x2
1x2

【图片说明】Transposed Convolution 页：输出网格进一步填入 10、6、2x2、0x2、1x2 等数值，示意多个输入值的叠加累加过程。

### 第 24 页

Transposed Convolution
1
2
1
2
0
1
0
4
0
1
2
1
0
2
1
10
7
6
3
3
2
0
7
0
2
6
3
4
2
tf.keras.layers.Conv2DTranspose

【图片说明】Transposed Convolution 页（完整结果）：右侧 4×4 灰色输出网格给出最终数值 0 4 0 1 / 10 7 6 3 / 0 7 0 2 / 6 3 4 2，底部给出 tf.keras.layers.Conv2DTranspose 代码块。

### 第 25 页

U-Net Architecture
Downsampling phase (encoding)
Upsampling phase (decoding)
•
Increases field of view
•
Create high resolution mapping
•
Lose spatial information
Combine high-level context with
low-level detailed features
3×3 Convolution (ReLU)
2×2 max pooling
2×2 Transposed Convolution
1×1 Convolution (Sigmoid)
Skip Connection and Concatenation
Source: https://arxiv.org/pdf/1505.04597

【图片说明】U-Net Architecture 页：整幅 U 形网络图——左侧为 Downsampling phase (encoding)（蓝色特征块逐级缩小，注 increases field of view / lose spatial information），右侧为 Upsampling phase (decoding)（特征块逐级放大，注 create high resolution mapping），中间灰色横向箭头为 skip connections，并用粉色文字 Combine high-level context with low-level detailed features；右上角输出原图与彩色分割图，右下角图例区分 3×3 Convolution(ReLU)、2×2 max pooling、2×2 Transposed Convolution、1×1 Convolution(Sigmoid)、Skip Connection and Concatenation。

### 第 26 页

Medical Image Segmentation
Ground 
truth
Prediction
Source: https://arxiv.org/pdf/2310.07781

【图片说明】Medical Image Segmentation 页：两行腹部 CT 轴位切片——上行 Ground truth（真实标注），下行 Prediction（模型预测），每张切片中肝/肾等器官用红、黄、蓝勾画，并在小框内标出 66.13%、53.79%、78.43%、73.17%、87.34% 等准确率数字；整页为一组切片的网格排布。

### 第 27 页

Object Detection
• Input: Single color image
• Output: A set of detected objects
• Challenges:
• Need to output variable numbers of 
objects per image;
• Need to predict ”what” (category label) 
as well as “where” (bounding box)
Source: https://arxiv.org/pdf/1504.08083.pdf

【图片说明】Object Detection 页：右侧照片为圣诞树旁的狗与猫，用红/绿/蓝色检测框分别标出两只狗与一只猫；左侧文字说明输入单张彩色图、输出一组检测到的对象，挑战在于每张图对象数量可变，且要同时预测“是什么（类别）”与“在哪里（框）”。

### 第 28 页

Object Detection: A Multitask Problem
(Classification + Localization)
Fully connected: 
Output unit: 1000
Class scores:
Cat: 0.9,
Dog: 0.05, 
Car: 0.01, …
Cross-entropy
Loss
”what”
x, y
h
+ = loss
A weighted sum
w
”where”
Defined in terms of
Fully connected:
Box coordinates 
(x, y, h, w)
L2 loss
4 numbers
Output unit: 4
Treat localization as a regression problem!

### 第 29 页

You Look Only Once (YOLO)
• Data: Images annotated with bounding boxes
, each 
indicating one object to detect and its class.
Car
• Divide each image into an S × S grid (e.g., 7 × 7), 
with each grid cell responsible for detecting the 
object assigned to it
• Every object is assigned to the grid cell that 
contains the center of its bounding box
.
Dog
Bike

【图片说明】You Look Only Once (YOLO) 页：左侧街景照片被切成 S×S（例 7×7）网格，画面中有狗（黄框标 Dog）与粉色框标的自行车，网格上还标注若干彩色中心点；右侧文字说明数据集图像用边界框标注，每格负责检测中心落在其内的对象。

### 第 30 页

• For each grid cell, we want to predict the probability that 
the cell is associated with an object (actually a bounding 
box)
Encoding Labels
• For each grid cell with an associated object, further 
predict (bx, by, bh, bw) of the bounding box, and the 
probability of the object belonging to each of the classes.
bx
by
bh
bw
1
bx
by
bh
bw
1
0
?
?
…
y(5, 2)
=
y(4, 3)
=
=
y(1, 1)
?
?
Dog
1
0
?
…
…
Bike
Car
0
0
0
1
?
?
7 × 7 × 8

【图片说明】Encoding Labels 页：左侧为叠加 7×7 网格与彩色框的街景图（狗与自行车），右侧列出每格要预测的三组向量：对象存在概率、边界框 (bx, by, bh, bw)、类别 one-hot（Dog、Bike、Car 各一列），并画出 7×7×8 的特征张量立体示意图。

### 第 31 页

Model Architecture & Loss Function
Output 
volume
• Use a CNN architecture to generate the output 
volume
• Use sum of squared errors for bounding box 
predictions, and binary cross-entropy for both 
objectness and class probabilities.
…
• But why binary cross-entropy ?
• Classes are often not mutually exclusive.
A CNN architecture that maps each input
image to a 7 × 7 × 8 output volume
• When computing the loss, ignore the entries marked 
with question mark placeholders.

### 第 32 页

Prediction
The trained model will output 
one bounding box per grid cell, 
so we end up with an excess of bounding boxes.
Objectness
score
ොpobj
෠bx
෠by
෠bh
෠bw
ොpdog
ොpbike
ොy(i, j)
=
Class 
confidence
ොpcar
Question: How can we remove superfluous and unnecessary bounding boxes?

【图片说明】Prediction 页：两张街景照片上覆盖着密密麻麻的彩色候选框（每个网格都输出一个框），可见大量重叠框；下方粉色问题指出训练好的模型会每格输出一个框，导致框数目过多，并提出“如何去掉多余框”。

### 第 33 页

Objectness
score
Non-max Suppression
෠bx
෠by
෠bh
෠bw
ොpdog
ොpbike
ොpobj
• For each box, compute a final score for 
each class: multiply the probability that 
there is an object ොpobj by the probability 
that the object belongs to a certain class. 
E.g.,
ොy(5, 2)
=
Class 
confidence
ොpcar
• score(5, 2), dog = ොpobj × ොpdog
• score(5, 2), bike = ොpobj × ොpbike
• score(5, 2), car = ොpobj × ොpcar
• Assign the class and score to a box based on which class 
has the highest score
• E.g., if the dog class score is maximal, assign both 
scoredog 
and “dog” to the box 
(5, 2), i.e., score(5, 2)= score(5, 2), dog
Dog: 0.58
Dog: 0.75
• Next, discard boxes with low class scores(based on some 
pre-defined cutoff, e.g., 0.5)
Dog: 0.92

【图片说明】Non-max Suppression 页（第一页）：左侧网格图上有多个重叠框并标 Dog 0.9、Dog 0.8、Bike 0.2 等分数与中心点；右上给出 Objectness Score 与 Class Confidence 两个竖排分量的表示式；右下说明把类别分数乘以对象分数得到每类得分（如 score_5,1,deg=β_obj×β_deg），再按最高分确定类别、丢弃低分框。

### 第 34 页

Non-max Suppression
• Select only one box when several boxes overlap and 
detect the same object.
• Repeat:
• Select the box that has the highest score
• Compute the overlap of this box with all other boxes, and 
remove boxes that overlap significantly (iou 
≥iou_threshold)
• Intersection over union (IoU):
Dog: 0.58
Dog: 0.75
IoU = Area of overlap
Dog: 0.92
Area of union

【图片说明】Non-max Suppression 页（第二页）：左侧同款网格图与 Dog 0.9 / Dog 0.8 / Dog 0.2 的分数；右侧步骤说明：重复选出最高分框、计算其与其余框的 IoU、删除重叠度超过阈值的框，并给出 IoU = 交集面积/并集面积 的公式与两个蓝色方框示意。

### 第 35 页

Moving Object Detection

【图片说明】Moving Object Detection 页：一段道路监控画面，右侧驶来的白色小车、多辆汽车与多个交通标志/信号灯被绿色与紫红色检测框标出，并在框顶显示 car、traffic light、traffic sign 等标签。

### 第 36 页

Problem Solving: How to tackle this problem?
Face / Hand / Pose Landmarking

【图片说明】Problem Solving: How to tackle this problem? / Face / Hand / Pose Landmarking 页：五张示例图——三张女性面部叠加绿色网格关键点（其中一张红底）、一张手部骨骼点标记图、一张瑜伽姿势的骨架关键点图。

### 第 37 页

Training
Use a CNN architecture to predict the x, y
coordinates of all landmarks
A vector of the 
coordinates of all 
landmarks
Annotate each face image with a fixed
number of facial landmarks, e.g. 68,
Trained with the L2 loss function

### 第 38 页

Inference

【图片说明】Inference 页：左上两张同一男性面部的关键点网格对齐对比，左下为同一位女性模特穿同款连衣裙的四个角度白底图，右侧为手机 App 商品页截图（Everlane 女装连衣裙、价格与评价星级）。

### 第 39 页

Image Captioning
Image Captioning: CNN + RNN
a
cat
riding
<End>
…
a cat riding on
a skateboard
…
CNNpretrained 
onImageNet
<START>
cat
a
…
skateboard
Source: https://cs.stanford.edu/people/karpathy/cvpr2015.pdf