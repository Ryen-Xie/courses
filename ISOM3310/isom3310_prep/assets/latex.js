/* LaTeX source for every formula-bearing surface.
   Rendered by KaTeX. Chinese stays outside math; math stays symbolic. */

var LATEX_FORMULAS = {
  "CTR（点击率）": String.raw`\mathrm{CTR}=\frac{\text{Clicks}}{\text{Impressions}}\times 100\%`,
  "Conversion rate（转化率）": String.raw`\mathrm{CVR}=\frac{\text{Conversions}}{\text{Visitors}}\times 100\%`,
  "合并率（pooled rate）": String.raw`\text{Pooled rate}=\frac{\sum \text{Numerator}}{\sum \text{Denominator}}`,
  "Average page views per visit": String.raw`\frac{\text{Total page views}}{\text{Total visits}}`,
  "Bounce rate（弹跳率）": String.raw`\mathrm{Bounce\ rate}=\frac{\text{Single-page-view visits}}{\text{Total visits}}\times 100\%`,
  "相对提升（relative improvement）": String.raw`\text{Relative lift}=\frac{\text{New rate}-\text{Control rate}}{\text{Control rate}}\times 100\%`,
  "A/B 增量购买": String.raw`\text{Additional purchases}=N\times\left(\mathrm{CVR}_{B}-\mathrm{CVR}_{A}\right)`,
  "漏斗 step-to-step": String.raw`\text{Step rate}_{k}=\frac{\text{Stage}_{k}}{\text{Stage}_{k-1}}\times 100\%`,
  "Page exit ratio / Link CTR": String.raw`\begin{aligned}\text{Exit ratio}&=\frac{\text{Exits}}{\text{Page views}}\\[2pt]\text{Link CTR}&=\frac{\text{Link clicks}}{\text{Link seen}}\end{aligned}`,

  "Metcalfe 网络价值": String.raw`V(n)=\frac{n(n-1)}{2}`,
  "新增网络价值与增幅": String.raw`\begin{aligned}\Delta V&=V(n+k)-V(n)\\\text{Increase}&=\frac{\Delta V}{V(n)}\times 100\%\end{aligned}`,
  "正常市场均衡（基准）": String.raw`Q^{D}(P)=Q^{S}(P)`,
  "两侧参与（联立）": String.raw`\begin{aligned}Q^{E}&=a-b\,p^{E}+c\,Q^{F}\\Q^{F}&=d-e\,p^{F}+g\,Q^{E}\end{aligned}`,
  "交易费均衡": String.raw`\begin{aligned}P^{D}&=P^{S}+f\\Q^{D}\!\left(P^{S}+f\right)&=Q^{S}\!\left(P^{S}\right)\end{aligned}`,
  "交易费利润": String.raw`\pi=(f-F)\times\min\left(Q^{D},Q^{S}\right)`,
  "Access fee 利润": String.raw`\pi=\left(p^{D}-c^{D}\right)Q^{D}+\left(p^{S}-c^{S}\right)Q^{S}-F`,
  "费用归属（线性供需）": String.raw`\text{Buyer share}=\frac{d}{b+d},\qquad \text{Seller share}=\frac{b}{b+d}`,

  "基线偏差": String.raw`\hat{r}(u,i)=\mu+b_{u}+b_{i}`,
  "TF-IDF": String.raw`\begin{aligned}\mathrm{TF}(t,d)&=\frac{\text{count}(t,d)}{|d|}\\[2pt]\mathrm{IDF}(t)&=\log_{10}\!\left(\frac{N}{\mathrm{DF}(t)}\right)\\[2pt]w(t,d)&=\mathrm{TF}(t,d)\times\mathrm{IDF}(t)\end{aligned}`,
  "余弦相似度": String.raw`\cos(x,y)=\frac{\sum_{k}x_{k}y_{k}}{\sqrt{\sum_{k}x_{k}^{2}}\,\sqrt{\sum_{k}y_{k}^{2}}}`,
  "Pearson 相关": String.raw`\rho(x,y)=\frac{\sum_{k}\left(x_{k}-\bar{x}\right)\left(y_{k}-\bar{y}\right)}{\sqrt{\sum_{k}\left(x_{k}-\bar{x}\right)^{2}}\,\sqrt{\sum_{k}\left(y_{k}-\bar{y}\right)^{2}}}`,
  "User-based CF 预测": String.raw`\hat{r}(u,i)=\bar{r}(u)+\frac{\sum_{v}\mathrm{sim}(u,v)\left(r(v,i)-\bar{r}(v)\right)}{\sum_{v}\left|\mathrm{sim}(u,v)\right|}`,
  "Item-based CF 预测": String.raw`\hat{r}(u,i)=\frac{\sum_{j}\mathrm{sim}(i,j)\,r(u,j)}{\sum_{j}\left|\mathrm{sim}(i,j)\right|}`,
  "显著性加权": String.raw`\mathrm{sim}'=\mathrm{sim}\times\frac{\min(n,50)}{50}\qquad\text{or}\qquad \mathrm{sim}\times\frac{n}{n+\beta}`,
  "矩阵分解": String.raw`\hat{r}(u,i)=\mathbf{p}_{u}\cdot\mathbf{q}_{i}`
};

var LATEX_STEPS = {
  "Q13 两张 campaign 合并": [
    String.raw`3{,}600+3{,}200=6{,}800`,
    String.raw`60{,}000+40{,}000=100{,}000`,
    String.raw`\frac{6{,}800}{100{,}000}=0.068=6.8\%`,
    String.raw`180+128=308`,
    String.raw`\frac{308}{6{,}800}=0.04529=4.53\%`
  ],
  "Q14 流量与访客识别": [
    String.raw`4+2+1+3+2+1=13`,
    String.raw`12+5+1+9+3+2=32`,
    String.raw`\frac{32}{13}=2.4615\approx2.46`,
    String.raw`\frac{3}{13}=0.23077\approx23.08\%`
  ],
  "Q15 A/B 测试": [
    String.raw`\frac{400}{8{,}000}=5\%`,
    String.raw`\frac{450}{7{,}500}=6\%`,
    String.raw`\frac{6\%-5\%}{5\%}=20\%`,
    String.raw`20{,}000\times(6\%-5\%)=200`
  ],
  "Marriott 漏斗": [
    String.raw`\frac{367{,}495}{2{,}347{,}892}=15.65\%`,
    String.raw`\frac{103{,}471}{367{,}495}=28.16\%`,
    String.raw`\frac{72{,}498}{103{,}471}=70.07\%`,
    String.raw`\frac{72{,}498}{2{,}347{,}892}=3.09\%`
  ],
  "页面退出率 + 链接点击率": [
    String.raw`\frac{300}{1{,}200}=25\%`,
    String.raw`\frac{40}{800}=5\%`
  ],

  "Q16 Metcalfe 增量": [
    String.raw`V(40)=\frac{40\times39}{2}=780`,
    String.raw`V(50)=\frac{50\times49}{2}=1{,}225`,
    String.raw`1{,}225-780=445`,
    String.raw`\frac{445}{780}=0.5705=57.05\%`
  ],
  "Q17 两侧参与联立": [
    String.raw`Q^{E}=100-40+0.4Q^{F}=60+0.4Q^{F}`,
    String.raw`Q^{F}=80-20+0.25Q^{E}=60+0.25Q^{E}`,
    String.raw`Q^{E}=60+0.4\left(60+0.25Q^{E}\right)`,
    String.raw`Q^{E}=60+24+0.1Q^{E}=84+0.1Q^{E}`,
    String.raw`0.9Q^{E}=84\ \Rightarrow\ Q^{E}=93.33`
  ],
  "讲义交易费例子": [
    String.raw`P^{D}=P^{S}+10`,
    String.raw`Q^{D}=120-2\left(P^{S}+10\right)=100-2P^{S}`,
    String.raw`100-2P^{S}=20+3P^{S}`,
    String.raw`80=5P^{S}\ \Rightarrow\ P^{S}=16,\ P^{D}=26,\ Q=68`,
    String.raw`P=20,\ Q=80;\quad \text{buyer }+6,\ \text{seller }-4`
  ],
  "Q18 Access fee 利润": [
    String.raw`(12-4)\times2{,}000=16{,}000`,
    String.raw`(30-10)\times300=6{,}000`,
    String.raw`16{,}000+6{,}000-8{,}000=14{,}000`,
    String.raw`(8-4)\times2{,}800=11{,}200`,
    String.raw`11{,}200+6{,}000-8{,}000=9{,}200`
  ],
  "赢家通吃的三问判断": [null, null, null, null],

  "Q27 TF-IDF 与余弦": [
    String.raw`N=4;\quad \mathrm{DF}(\text{statistics})=1`,
    String.raw`\log_{10}(4/1)=0.6021`,
    String.raw`\tfrac{1}{3}\log_{10}(4/2)=0.1003`,
    String.raw`\tfrac{1}{3}\log_{10}(4/1)=0.2007`,
    String.raw`0.1003^{2}+0.1003^{2}=0.02012`,
    String.raw`|A|=0.1737,\quad |B|=0.2458`,
    String.raw`\frac{0.02012}{0.1737\times0.2458}=0.4714`
  ],
  "Q28 User-based CF": [
    String.raw`5-3.5=+1.5`,
    String.raw`4-4.0=0`,
    String.raw`1-3.0=-2.0`,
    String.raw`0.8(1.5)+0.6(0)+(-0.4)(-2.0)=2.0`,
    String.raw`|0.8|+|0.6|+|-0.4|=1.8`,
    String.raw`3.8+\frac{2.0}{1.8}=4.91`
  ],
  "Q29 Item-based CF": [
    String.raw`0.8(5)+0.6(4)+0.3(2)+(-0.2)(1)=6.8`,
    String.raw`0.8+0.6+0.3+0.2=1.9`,
    String.raw`\frac{6.8}{1.9}=3.58`,
    String.raw`\frac{0.8(5)+0.6(4)}{0.8+0.6}=4.57`
  ],
  "基线偏差": [String.raw`3.6+(-0.4)+0.7=3.9`, String.raw`3.9`],
  "Pearson 的直觉": [null, null, null]
};

var LATEX_CHEAT = {
  "CTR": String.raw`\frac{\text{Clicks}}{\text{Impressions}}`,
  "Conversion": String.raw`\frac{\text{Conversions}}{\text{Visitors}}`,
  "合并率": String.raw`\frac{\sum \text{num}}{\sum \text{den}}`,
  "平均浏览页数": String.raw`\frac{\text{Page views}}{\text{Visits}}`,
  "Bounce rate": String.raw`\frac{\text{Single-page visits}}{\text{Visits}}`,
  "Relative lift": String.raw`\frac{\text{New}-\text{Control}}{\text{Control}}`,
  "A/B 增量": String.raw`N\times\left(\mathrm{CVR}_{B}-\mathrm{CVR}_{A}\right)`,
  "Step rate": String.raw`\frac{\text{Stage}_{k}}{\text{Stage}_{k-1}}`,
  "Exit ratio": String.raw`\frac{\text{Exits}}{\text{Page views}}`,
  "Link CTR": String.raw`\frac{\text{Clicks}}{\text{Link seen}}`,

  "Metcalfe": String.raw`\frac{n(n-1)}{2}`,
  "ΔV": String.raw`V(n+k)-V(n)`,
  "两侧参与": String.raw`\begin{aligned}Q^{E}&=a-bp^{E}+cQ^{F}\\Q^{F}&=d-ep^{F}+gQ^{E}\end{aligned}`,
  "交易费": String.raw`P^{D}=P^{S}+f`,
  "交易费利润": String.raw`(f-F)\times Q`,
  "Access fee 利润": String.raw`(p^{D}-c^{D})Q^{D}+(p^{S}-c^{S})Q^{S}-F`,
  "费用归属": String.raw`\text{Buyer}=\frac{d}{b+d}`,

  "Baseline": String.raw`\mu+b_{u}+b_{i}`,
  "TF": String.raw`\frac{\text{count}(t,d)}{|d|}`,
  "IDF": String.raw`\log_{10}\frac{N}{\mathrm{DF}(t)}`,
  "TF-IDF": String.raw`\mathrm{TF}\times\mathrm{IDF}`,
  "Cosine": String.raw`\frac{\sum xy}{\sqrt{\sum x^{2}}\sqrt{\sum y^{2}}}`,
  "Pearson": String.raw`\frac{\sum(x-\bar{x})(y-\bar{y})}{\sqrt{\sum(x-\bar{x})^{2}}\sqrt{\sum(y-\bar{y})^{2}}}`,
  "User-CF": String.raw`\bar{r}(u)+\frac{\sum \mathrm{sim}(r-\bar{r}(v))}{\sum|\mathrm{sim}|}`,
  "Item-CF": String.raw`\frac{\sum \mathrm{sim}\,r(u,j)}{\sum|\mathrm{sim}|}`,
  "Matrix factorization": String.raw`\mathbf{p}_{u}\cdot\mathbf{q}_{i}`
};

/* Inline replacements for question stems/options/explanations.
   Exact-match only; no regex, so prose is untouched. */
var LATEX_INLINE_REPLACEMENTS = [
  ["V(n)=n(n−1)/2", String.raw`\(V(n)=\frac{n(n-1)}{2}\)`],
  ["V(n) = n(n − 1)/2", String.raw`\(V(n)=\frac{n(n-1)}{2}\)`],
  ["Q^E = 100 − 2p^E + 0.4Q^F", String.raw`\(Q^{E}=100-2p^{E}+0.4Q^{F}\)`],
  ["Q^F = 80 − 2p^F + 0.25Q^E", String.raw`\(Q^{F}=80-2p^{F}+0.25Q^{E}\)`],
  ["Q^E = 120 − 2p^E + 0.5Q^F", String.raw`\(Q^{E}=120-2p^{E}+0.5Q^{F}\)`],
  ["Q^F = 90 − p^F + 0.3Q^E", String.raw`\(Q^{F}=90-p^{F}+0.3Q^{E}\)`],
  ["Q^D=100−2P^D", String.raw`\(Q^{D}=100-2P^{D}\)`],
  ["Q^S=10+3P^S", String.raw`\(Q^{S}=10+3P^{S}\)`],
  ["P^D=P^S+5", String.raw`\(P^{D}=P^{S}+5\)`],
  ["TF(t,d) = occurrences of t in d / total words in d", String.raw`\(\mathrm{TF}(t,d)=\frac{\text{count}(t,d)}{|d|}\)`],
  ["IDF(t) = log10(N / DF(t))", String.raw`\(\mathrm{IDF}(t)=\log_{10}\frac{N}{\mathrm{DF}(t)}\)`],
  ["TF-IDF(t,d) = TF(t,d) × IDF(t)", String.raw`\(\mathrm{TF\text{-}IDF}(t,d)=\mathrm{TF}(t,d)\times\mathrm{IDF}(t)\)`],
  ["r̂(u,i) = r̄(u) + Σ[sim(u,v) × (r(v,i) − r̄(v))] / Σ|sim(u,v)|", String.raw`\(\hat{r}(u,i)=\bar{r}(u)+\frac{\sum_v\mathrm{sim}(u,v)(r(v,i)-\bar{r}(v))}{\sum_v|\mathrm{sim}(u,v)|}\)`],
  ["r̂(u,i) = Σ[sim(i,j) × r(u,j)] / Σ|sim(i,j)|", String.raw`\(\hat{r}(u,i)=\frac{\sum_j\mathrm{sim}(i,j)r(u,j)}{\sum_j|\mathrm{sim}(i,j)|}\)`],
  ["r̂ = 3.8 + [0.8(5−3.5) + 0.6(4−4) − 0.4(1−3)] / (0.8+0.6+0.4)", String.raw`\(\hat{r}=3.8+\frac{0.8(5-3.5)+0.6(4-4)-0.4(1-3)}{0.8+0.6+0.4}\)`],
  ["r̂(u,i) = r̄(u) + Σ[sim·(r−r̄(v))] ÷ Σ|sim|", String.raw`\(\hat{r}(u,i)=\bar{r}(u)+\frac{\sum\mathrm{sim}(r-\bar{r}(v))}{\sum|\mathrm{sim}|}\)`],
  ["Σ[sim·r(u,j)] ÷ Σ|sim|", String.raw`\(\frac{\sum\mathrm{sim}\,r(u,j)}{\sum|\mathrm{sim}|}\)`],
  ["Single-page-view visits ÷ Total visits", String.raw`\(\dfrac{\text{Single-page-view visits}}{\text{Total visits}}\)`],
  ["Single-page-view visits ÷ Unique visitors", String.raw`\(\dfrac{\text{Single-page-view visits}}{\text{Unique visitors}}\)`],
  ["Page views ÷ Total visits", String.raw`\(\dfrac{\text{Page views}}{\text{Total visits}}\)`],
  ["Exits ÷ Page views", String.raw`\(\dfrac{\text{Exits}}{\text{Page views}}\)`],
  ["N=4", "N=4"],
  ["log10(3/2)", String.raw`\(\log_{10}(3/2)\)`]
];

var LATEX_QA = {
  "wa-f1": {
    explain: String.raw`\(\mathrm{CTR}=\frac{3{,}600+3{,}200}{60{,}000+40{,}000}=\frac{6{,}800}{100{,}000}=6.8\%\)。转化率（among clicks）\(=\frac{180+128}{6{,}800}=\frac{308}{6{,}800}=4.53\%\)。`
  },
  "wa-f2": {
    explain: String.raw`平均 \(=\frac{32}{13}=2.46\)；弹跳率 \(=\frac{3}{13}=23.08\%\)。分母都是 visits（13），不是 customers（6）。`
  },
  "wa-f3": {
    explain: String.raw`A \(=5\%\)，B \(=6\%\)；相对提升 \(=\frac{6\%-5\%}{5\%}=20\%\)。增量 \(=20{,}000\times(6\%-5\%)=200\)。`
  },
  "wa-f4": {
    explain: String.raw`CTR \(=\frac{2{,}500}{50{,}000}=5\%\)；转化率 \(=\frac{150}{2{,}500}=6\%\)。`
  },
  "wa-f5": {
    explain: String.raw`\(\frac{55}{20}=2.75\)；\(\frac{4}{20}=20\%\)。`
  },
  "wa-f6": {
    explain: String.raw`A \(=5\%\)，B \(=6\%\)；\(\frac{6\%-5\%}{5\%}=20\%\)；\(50{,}000\times1\%=500\)。`
  },
  "wa-f7": {
    explain: String.raw`整体 \(=\frac{2{,}000}{100{,}000}=2\%\)；逐步 \(=\frac{20{,}000}{100{,}000}=20\%\)，\(\frac{5{,}000}{20{,}000}=25\%\)，\(\frac{2{,}000}{5{,}000}=40\%\)。`
  },
  "wa-f8": {
    explain: String.raw`\(\frac{300}{1{,}200}=25\%\)；\(\frac{40}{800}=5\%\)。`
  },

  "pe-f1": {
    explain: String.raw`\(V(40)=\frac{40\times39}{2}=780\)，\(V(50)=\frac{50\times49}{2}=1{,}225\)，\(\Delta V=445\)；\(\frac{445}{780}=57.05\%\)。`
  },
  "pe-f2": {
    stem: String.raw`\(Q^{E}=100-2p^{E}+0.4Q^{F}\) and \(Q^{F}=80-2p^{F}+0.25Q^{E}\); initially \(p^{E}=20\) and \(p^{F}=10\).`,
    explain: String.raw`\(Q^{E}=60+0.4Q^{F}\)；\(Q^{F}=60+0.25Q^{E}\)；代入得 \(Q^{E}=84+0.1Q^{E}\)，所以 \(Q^{E}=93.33\)。`
  },
  "pe-f3": {
    explain: String.raw`初始 \(=(12-4)\times2{,}000+(30-10)\times300-8{,}000=14{,}000\)。新 \(=(8-4)\times2{,}800+20\times300-8{,}000=9{,}200\)。`
  },
  "pe-f4": {
    explain: String.raw`\(V(20)=190\)，\(V(30)=435\)，\(\Delta=245\)；\(\frac{245}{190}=128.95\%\)。`
  },
  "pe-f5": {
    stem: String.raw`\(Q^{E}=120-2p^{E}+0.5Q^{F}\) and \(Q^{F}=90-p^{F}+0.3Q^{E}\); \(p^{E}=25,\ p^{F}=20\).`,
    explain: String.raw`\(Q^{E}=70+0.5Q^{F}\)；\(Q^{F}=70+0.3Q^{E}\)；\(Q^{E}=105+0.15Q^{E}\)，\(0.85Q^{E}=105\)，\(Q^{E}=123.53\)；\(Q^{F}=107.06\)。`
  },
  "pe-f6": {
    explain: String.raw`\((15-5)\times1{,}000+(40-12)\times100-5{,}000=10{,}000+2{,}800-5{,}000=7{,}800\)。`
  },
  "pe-f7": {
    stem: String.raw`\(Q^{D}=100-2P^{D}\) and \(Q^{S}=10+3P^{S}\); transaction fee \(f=5\), so \(P^{D}=P^{S}+5\).`,
    explain: String.raw`\(100-2(P^{S}+5)=10+3P^{S}\Rightarrow90-2P^{S}=10+3P^{S}\Rightarrow P^{S}=16\)，\(P^{D}=21\)，\(Q=58\)。买方份额 \(=\frac{3}{2+3}=60\%\)。`
  },
  "pe-f8": {
    explain: String.raw`\(V(10)=45\)，\(V(15)=105\)，\(\Delta=60\)；\(\frac{60}{45}=133.33\%\)。`
  },

  "rec-f1": {
    stem: String.raw`Four books: A=data science machine; B=data science statistics; C=machine learning algorithms; D=history politics society. \(N=4\). Use \(\mathrm{TF}=\frac{\text{count}}{|d|}\), \(\mathrm{IDF}=\log_{10}\frac{N}{\mathrm{DF}}\), and the full vocabulary.`,
    explain: String.raw`\(\mathrm{IDF}(\text{statistics})=\log_{10}(4/1)=0.6021\)。A、B 的 TF-IDF 点积 \(=0.02012\)，长度 \(0.1737\) 与 \(0.2458\)，余弦 \(=0.4714\)。`
  },
  "rec-f2": {
    stem: String.raw`Alex’s average rating is \(3.8\). Ben: \(\mathrm{sim}=0.8\), avg \(3.5\), rating \(5\). Chris: \(\mathrm{sim}=0.6\), avg \(4.0\), rating \(4\). Diana: \(\mathrm{sim}=-0.4\), avg \(3.0\), rating \(1\). Use \(\hat{r}(u,i)=\bar{r}(u)+\frac{\sum_v\mathrm{sim}(u,v)(r(v,i)-\bar{r}(v))}{\sum_v|\mathrm{sim}(u,v)|}\).`,
    explain: String.raw`分子 \(=0.8(1.5)+0.6(0)+(-0.4)(-2)=2.0\)；分母 \(=1.8\)；\(\hat{r}=3.8+\frac{2.0}{1.8}=4.91\)。`
  },
  "rec-f3": {
    stem: String.raw`Movie X has similarities \(0.8,0.6,0.3,-0.2\) with movies A, B, C, D. The user rated them \(5,4,2,1\). Use \(\hat{r}(u,i)=\frac{\sum_j\mathrm{sim}(i,j)r(u,j)}{\sum_j|\mathrm{sim}(i,j)|}\).`,
    explain: String.raw`全用 \(=\frac{0.8(5)+0.6(4)+0.3(2)-0.2(1)}{1.9}=\frac{6.8}{1.9}=3.58\)；只用 A、B \(=\frac{6.4}{1.4}=4.57\)。`
  },
  "rec-f4": {
    explain: String.raw`\(\mathrm{IDF}=\log_{10}(3/2)=0.1761\)；\(\mathrm{TF}=\frac{1}{3}\)；权重 \(=0.0587\)。`
  },
  "rec-f5": {
    stem: String.raw`Using raw term-frequency vectors (not TF-IDF), \(A=(1,1,1)\) and \(B=(1,1,0)\) over the same three terms.`,
    explain: String.raw`点积 \(=1\times1+1\times1+1\times0=2\)；\(|A|=\sqrt3\)，\(|B|=\sqrt2\)；\(\cos=\frac{2}{\sqrt3\sqrt2}=0.8165\)。`
  },
  "rec-f6": {
    explain: String.raw`分子 \(=0.6(0.5)+0.4(1)=0.7\)；分母 \(=1.0\)；\(\hat{r}=3.5+0.7=4.2\)。`
  },
  "rec-f7": {
    explain: String.raw`分子 \(=0.9(5)+0.5(3)+(-0.1)(1)=5.9\)；分母 \(=1.5\)；\(\hat{r}=3.93\)。`
  },
  "rec-f8": {
    explain: String.raw`\(\hat{r}=3.8-0.3+0.6=4.1\)。`
  },

  "wa-m10": {
    explain: String.raw`Bounce rate \(=\frac{\text{single-page-view visits}}{\text{total visits}}\times100\%\)。分母是 visits。`
  },
  "wa-m11": {
    explain: String.raw`Page exit ratio \(=\frac{\text{exits from page}}{\text{views of page}}\)。`
  },
  "pe-m9": {
    explain: String.raw`\(V(n)=\frac{n(n-1)}{2}\)；\(10\times9/2=45\)。`
  },
  "rec-m4": {
    explain: String.raw`Pearson \(=\) 中心化后的余弦：先减去每个用户自己的均值，再比较偏好模式。`
  },
  "rec-m9": {
    explain: String.raw`\(\hat{r}(u,i)=\bar{r}(u)+\frac{\sum_v\mathrm{sim}(u,v)(r(v,i)-\bar{r}(v))}{\sum_v|\mathrm{sim}(u,v)|}\)。`
  },
  "rec-m12": {
    explain: String.raw`矩阵分解：\(\hat{r}(u,i)=\mathbf{p}_u\cdot\mathbf{q}_i\)；隐因子是学出来的。`
  }
};

var FORMULA_EN = {
  "CTR（点击率）": "Click-through rate (CTR)",
  "Conversion rate（转化率）": "Conversion rate (CVR)",
  "合并率（pooled rate）": "Pooled rate",
  "Average page views per visit": "Average page views per visit",
  "Bounce rate（弹跳率）": "Bounce rate",
  "相对提升（relative improvement）": "Relative lift",
  "A/B 增量购买": "Incremental purchases (A/B test)",
  "漏斗 step-to-step": "Funnel step-to-step rate",
  "Page exit ratio / Link CTR": "Page exit ratio / Link click-through rate",
  "Metcalfe 网络价值": "Metcalfe's law",
  "新增网络价值与增幅": "Incremental network value & growth",
  "正常市场均衡（基准）": "Normal market equilibrium (benchmark)",
  "两侧参与（联立）": "Two-sided participation (simultaneous equations)",
  "交易费均衡": "Transaction-fee equilibrium",
  "交易费利润": "Transaction-fee profit",
  "Access fee 利润": "Access-fee profit",
  "费用归属（线性供需）": "Fee incidence (linear supply & demand)",
  "基线偏差": "Baseline with user/item bias",
  "TF-IDF": "Term frequency–inverse document frequency",
  "余弦相似度": "Cosine similarity",
  "Pearson 相关": "Pearson correlation",
  "User-based CF 预测": "User-based collaborative filtering",
  "Item-based CF 预测": "Item-based collaborative filtering",
  "显著性加权": "Significance weighting",
  "矩阵分解": "Matrix factorization"
};

var CONCEPT_EN = {
  "Web Analytics": "Web analytics",
  "Server-based tracking": "Server-based tracking (server logs)",
  "Page tagging": "Page tagging (cookie-based)",
  "First-party vs third-party cookie": "First-party vs third-party cookies",
  "Cookie 的识别边界": "Cookie identity boundary (browser, not person)",
  "User-ID / Google Signals": "User-ID / Google Signals",
  "第三方 Cookie 的现状": "Third-party cookie phase-out",
  "第三方 Cookie 的替代": "Alternatives to third-party cookies",
  "Objective / Goal / KPI": "Objective / Goal / KPI",
  "CTR": "Click-through rate (CTR)",
  "Conversion rate": "Conversion rate (CVR)",
  "Session / Visit": "Session / visit",
  "Traffic KPIs": "Traffic KPIs",
  "Bounce rate": "Bounce rate",
  "Entry / Landing / Exit page": "Entry / landing / exit page",
  "Page exit ratio": "Page exit ratio",
  "Clickthrough rate (link)": "Link click-through rate",
  "Funnel / Micro-conversion": "Funnel / micro-conversion",
  "Click density vs attention density": "Click density vs attention density",
  "Segmentation": "Segmentation",
  "A/B vs Multivariate": "A/B vs multivariate testing",
  "GA4 报告": "GA4 reports",

  "Platform 的三个条件": "Three conditions of a platform",
  "Pipeline vs Platform": "Pipeline vs platform",
  "平台不拥有生产资料": "Platforms own little of the means of production",
  "Digital transformation": "Digital transformation (pipeline to platform)",
  "Normal market equilibrium": "Normal market equilibrium",
  "Stand-alone vs Network effect value": "Stand-alone vs network-effect value",
  "网络价值的三个来源": "Three sources of network value",
  "Metcalfe's Law": "Metcalfe's law",
  "Same-side vs Cross-side": "Same-side vs cross-side network effects",
  "Negative network effect": "Negative network effect (externality)",
  "Platform governance": "Platform governance",
  "Chicken-and-egg": "Chicken-and-egg problem",
  "Big-bang": "Big-bang",
  "Piggyback": "Piggyback",
  "Seeding": "Seeding",
  "Subsidy side vs Money side": "Subsidy side vs money side",
  "Transaction fee": "Transaction fee",
  "Access fee": "Access fee",
  "Fee incidence": "Fee incidence",
  "Winner-takes-all": "Winner-takes-all",
  "Homing costs": "Homing / switching costs",
  "Platform envelopment": "Platform envelopment",
  "应对 envelopment": "Responses to envelopment",
  "平台福利与反垄断": "Platform welfare & antitrust",
  "Marquee users": "Marquee users",

  "Rating prediction vs Top-N": "Rating prediction vs Top-N",
  "Popularity baseline": "Popularity baseline",
  "Mean / Bias baseline": "Mean / bias baseline",
  "Content-based filtering": "Content-based filtering",
  "TF-IDF": "TF-IDF",
  "Cosine similarity": "Cosine similarity",
  "User profile": "User profile",
  "Content-based 的强弱": "Content-based: strengths & limits",
  "Collaborative filtering": "Collaborative filtering",
  "Explicit vs Implicit feedback": "Explicit vs implicit feedback",
  "User-based CF": "User-based collaborative filtering",
  "Pearson correlation": "Pearson correlation",
  "Item-based CF": "Item-based collaborative filtering",
  "Choosing k": "Choosing the number of neighbors k",
  "Significance weighting": "Significance weighting",
  "Matrix factorization": "Matrix factorization",
  "Hybrid": "Hybrid recommender",
  "CF 的三大局限": "CF limits: cold start, sparsity, popularity bias"
};

var TERM_EN = [
  ["合并率", "Pooled rate"],
  ["弹跳率", "Bounce rate"],
  ["相对提升", "Relative lift"],
  ["服务器日志", "Server logs"],
  ["页面埋点", "Page tagging"],
  ["两侧参与", "Two-sided participation"],
  ["交易费", "Transaction fee"],
  ["接入费", "Access fee"],
  ["赢家通吃", "Winner-takes-all"],
  ["冷启动", "Cold start"],
  ["包抄", "Platform envelopment"],
  ["漏斗", "Funnel"],
  ["显著性加权", "Significance weighting"],
  ["矩阵分解", "Matrix factorization"],
  ["余弦", "Cosine"],
  ["基线", "Baseline"]
];

function bilingualTerms(s) {
  let out = String(s || "");
  for (const [zh, en] of TERM_EN) {
    if (out.includes(zh) && !out.includes(zh + "（")) out = out.replace(zh, zh + "（" + en + "）");
  }
  return out;
}

var LATEX_CONCEPTS = {
  "CTR": { def: String.raw`\(\frac{\text{Clicks}}{\text{Impressions}}\times100\%\)。PPC 最常用的 KPI。` },
  "Conversion rate": { def: String.raw`\(\frac{\text{Conversions}}{\text{Visitors}}\times100\%\)；若题目说 among clicks，分母换成 Clicks。` },
  "Bounce rate": { def: String.raw`\(\frac{\text{Single-page-view visits}}{\text{Visits}}\times100\%\)。` },
  "Metcalfe's Law": { def: String.raw`\(n\) 个用户有 \(\frac{n(n-1)}{2}\) 对可能连接；网络价值大致与 \(n^2\) 成正比。` },
  "Mean / Bias baseline": { def: String.raw`\(\hat{r}(u,i)=\mu+b_u+b_i\)；\(b_u\) 是用户均值减全局均值，\(b_i\) 是物品均值减全局均值。` },
  "TF-IDF": { def: String.raw`\(\mathrm{TF}(t,d)=\frac{\text{count}(t,d)}{|d|}\)，\(\mathrm{IDF}(t)=\log_{10}\frac{N}{\mathrm{DF}(t)}\)，权重为两者相乘。` },
  "Cosine similarity": { def: String.raw`\(\cos(x,y)=\frac{\sum x_ky_k}{\sqrt{\sum x_k^2}\sqrt{\sum y_k^2}}\)；只看方向，不看长度。` },
  "User-based CF": { def: String.raw`\(\hat{r}(u,i)=\bar{r}(u)+\frac{\sum_v\mathrm{sim}(u,v)(r(v,i)-\bar{r}(v))}{\sum_v|\mathrm{sim}(u,v)|}\)。` },
  "Item-based CF": { def: String.raw`\(\hat{r}(u,i)=\frac{\sum_j\mathrm{sim}(i,j)r(u,j)}{\sum_j|\mathrm{sim}(i,j)|}\)。` },
  "Matrix factorization": { def: String.raw`\(\hat{r}(u,i)=\mathbf{p}_u\cdot\mathbf{q}_i\)；隐因子是学出来的，不可命名。` },
  "Transaction fee": { def: String.raw`\(P^D=P^S+f\)；平台利润 \(\pi=(f-F)Q\)。` },
  "Access fee": { def: String.raw`\(\pi=(p^D-c^D)Q^D+(p^S-c^S)Q^S-F\)。` }
};
