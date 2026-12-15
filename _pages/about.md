---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

Welcome to my homepage! I am currently a Postdoctoral Researcher in the Hyperscale Systems and Cloud Architecture Lab at Nanyang Technological University, working with <span style="text-decoration: underline;">[Prof. Dmitrii Ustiugov](https://ustiugov.github.io/)</span>. Previously, I was a Postdoc in the [Cloud and Distributed Systems (CDS) Lab](https://cds-macau.github.io/) at the University of Macau, supervised by <span style="text-decoration: underline;">[Prof. Chengzhong Xu (须成忠)](https://www.fst.um.edu.mo/personal/czxu/)</span>,  <span style="text-decoration: underline;">[Prof. Huanle Xu (徐欢乐)](https://www.fst.um.edu.mo/personal/huanlexu/)</span> and <span style="text-decoration: underline;">[Prof. Kejiang Ye (叶可江)](https://people.ucas.edu.cn/~kejiang?language=en)</span>. <a href='https://scholar.google.com/citations?user=0rd91dYAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>

Here is my <a href="pdfs/CV_eng_lucz.pdf">CV</a>. Feel free to email me if you are interested.

<!-- My research interest includes neural machine translation and computer vision. I have published more than 100 papers at the top international AI conferences with total <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'>google scholar citations <strong><span id='total_cit'>260000+</span></strong></a> (You can also use google scholar badge <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>). -->

# ✨ Research Interests

I build systems for efficient and reliable AI inference.

- **LLM agent serving.** As agents call tools and accumulate context, their sessions compete for KV cache space. I study how this contention can keep a system overloaded after a traffic surge ends and how to restore performance through admission control and cache management.
- **GPU sharing.** I design runtime mechanisms that let workloads share a GPU while keeping latency predictable. My focus is on adjusting resource allocations as demand changes, even while GPU kernels are running.

# 🔥 News
- *2026.10*: &nbsp;🎉🎉 Aries is accepted by SoCC 2026 (Vision Track).
- *2026.09*: &nbsp;🎉🎉 TokenScale is accepted by SoCC 2026.
- *2026.07*: &nbsp;🎉🎉 ReliefServe is accepted by ICPP 2026.

# 📝 Publications 

<!-- <div class='paper-box'><div class='paper-box-image'><div><div class="badge">EuroSys 2025</div><img src='images/mudi.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Multiplexing Dynamic Deep Learning Workloads with SLO-awareness in GPU Clusters](https://openaccess.thecvf.com/content_cvpr_2016/papers/He_Deep_Residual_Learning_CVPR_2016_paper.pdf)

**Wenyan Chen**, Chengzhi Lu, Huanle Xu, Kejiang Ye, Chengzhong Xu.

[**Project**](https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=DhtAFkwAAAAJ&citation_for_view=DhtAFkwAAAAJ:ALROH1vI_8AC) <strong><span class='show_paper_citations' data='DhtAFkwAAAAJ:ALROH1vI_8AC'></span></strong>
- Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. 
</div>
</div> -->
- <span class="conf_title_badge">arXiv 2026 (Preprint)</span> [Contexture: Runtime Context Eviction for High-Throughput Agent Serving](https://arxiv.org/abs/2611.26980), Colin Hong, Bryan Shan, Wei Siong Pang, **Chengzhi Lu**, Xu Guo, Nitin Shivaraman, Tao Luo, Esha Choukse, Kisson Lin, Dmitrii Ustiugov.

- <span class="conf_title_badge">arXiv 2026 (Preprint)</span> [When Cache Pressure Becomes a Trap: Metastability in Agent Serving](https://arxiv.org/abs/2611.02543), **Chengzhi Lu**, Boxi Zhou, Yanying Lin, Dmitrii Ustiugov.

- <span class="conf_title_badge">ICPP 2026</span> [ReliefServe: Relieving GPU Pressure in Multi-Model Serving via Selective CPU Escape](https://doi.org/10.1145/3832810.3832827), Shijie Peng, Yanying Lin, **Chengzhi Lu**, Shuaipeng Wu, Chengzhong Xu, Kejiang Ye. <span class='show_paper_citations' data='0rd91dYAAAAJ:Zph67rFs4hoC'></span>

- <span class="conf_title_badge">SoCC 2026 (Vision)</span> [Rethinking AI Cloud Infrastructure for Agentic Serving Systems with the Aries Experimentation Framework](https://arxiv.org/abs/2607.29069), JooYoung Park, Leonid Kondrashov, Boxi Zhou, Hongrui Liu, Zonghao Liu, **Chengzhi Lu**, Riccardo Mancini, Esha Choukse, Haris Javaid, German Sviridov, Tao Peng, Chen Zhao, Marios Kogias, Luo Mai, Anastasia Avdeeva, Aleksei Gusev, Dmitrii Ustiugov. <span class='show_paper_citations' data='0rd91dYAAAAJ:KlAtU1dfN6UC'></span>

- <span class="conf_title_badge">SoCC 2026</span> [TokenScale: Timely and Accurate Autoscaling for Disaggregated LLM Serving with Token Velocity](https://arxiv.org/abs/2512.03416), Ruiqi Lai, **Chengzhi Lu**, Hongrui Liu, Siyu Cao, Li Leqi, Zonghao Liu, Siyang Shao, Yixin Zhang, Luo Mai, Dmitrii Ustiugov. <span class='show_paper_citations' data='0rd91dYAAAAJ:0EnyYjriUFMC'></span>

- <span class="conf_title_badge">EuroSys 2026</span> [High Throughput and Low Latency LLM Serving via Adaptive KV Caching](https://doi.org/10.1145/3767295.3803570), Wenyan Chen, **Chengzhi Lu**, Huanle Xu, Kejiang Ye, Chengzhong Xu. <span class='show_paper_citations' data='0rd91dYAAAAJ:kNdYIx-mwKoC'></span>

- <span class="conf_title_badge">EuroSys 2026</span> <a href="pdfs/flexpipe.pdf">FlexPipe: Adapting Dynamic LLM Serving Through Inflight Pipeline Refactoring in Fragmented Serverless Clusters</a>, Yanying Lin, Shijie Peng, **Chengzhi Lu**, Chengzhong Xu, Kejiang Ye. <span class='show_paper_citations' data='0rd91dYAAAAJ:_FxGoFyzp5QC'>

- <span class="conf_title_badge">arXiv 2026 (Preprint)</span> [FASER: Fine-Grained Phase Management for Speculative Decoding in Dynamic LLM Serving](https://arxiv.org/abs/2604.20503), Wenyan Chen, **Chengzhi Lu**, Yanying Lin, Dmitrii Ustiugov. <span class='show_paper_citations' data='0rd91dYAAAAJ:3fE2CSJIrl8C'></span>

- <span class="conf_title_badge">TSC 2025</span> [Serving LLM in Distributed GPU Cluster With Fine-Grain Pipeline Constraints](https://ieeexplore.ieee.org/abstract/document/11143904), Yanying Lin, Shijie Peng, Shuaipeng Wu, Yanbo Li, **Chengzhi Lu**, Chengzhong Xu, Kejiang Ye. <span class='show_paper_citations' data='0rd91dYAAAAJ:ufrVoPGSRksC'></span>

- <span class="conf_title_badge">EuroSys 2025</span> <a href="pdfs/mudi.pdf">Multiplexing Dynamic Deep Learning Workloads with SLO-awareness in GPU Clusters</a>, Wenyan Chen, **Chengzhi Lu**, Huanle Xu, Kejiang Ye, Chengzhong Xu. <a href="pdfs/EuroSys25-slides.pdf">[Slides]</a> <span class='show_paper_citations' data='0rd91dYAAAAJ:eQOLeE2rZwMC'>

- <span class="conf_title_badge">SC 2024</span> <a href="pdfs/smiless.pdf"> SMIless: Serving DAG-based Inference with Dynamic Invocations under Serverless Computing</a>, **Chengzhi Lu**, Huanle Xu, Yudan Li, Wenyan Chen, Kejiang Ye, Chengzhong Xu.<a href="pdfs/SC24-slides.pdf">[Slides]</a> <span class='show_paper_citations' data='WKFOF1cAAAAJ:ufrVoPGSRksC'></span>

- <span class="conf_title_badge">ICWS 2024</span> [Planck: Optimizing LLM Inference Performance in Pipeline Parallelism with Fine-Grained SLO Constraint](https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10707384), Yanying Lin, Shijie Peng, Shuaipeng Wu, Yanbo Li, **Chengzhi Lu**, Chengzhong Xu, Kejiang Ye. <span class='show_paper_citations' data='XRi4i9kAAAAJ:HDshCWvjkbEC'></span>

- <span class="conf_title_badge">EuroSys 2023</span> [Understanding and Optimizing Workloads for Unified Resource Management in Large Cloud Platforms](https://dl.acm.org/doi/pdf/10.1145/3552326.3587437), **Chengzhi Lu**, Huanle Xu, Kejiang Ye, Guoyao Xu, Liping Zhang, Guodong Yang, Chengzhong Xu. <span class='show_paper_citations' data='XRi4i9kAAAAJ:Se3iqnhoufwC'></span>

- <span class="conf_title_badge">TPDS 2022</span> [An in-depth study of microservice call graph and runtime performance](https://ieeexplore.ieee.org/abstract/document/9774016), Shutian Luo, Huanle Xu, **Chengzhi Lu**, Kejiang Ye, Guoyao Xu, Liping Zhang, Jian He, Chengzhong Xu. <span class='show_paper_citations' data='XRi4i9kAAAAJ:W7OEmFMy1HYC'></span>

- <span class="conf_title_badge">SoCC 2021</span> [Characterizing Microservice Dependency and Performance: Alibaba Trace Analysis](https://dl.acm.org/doi/10.1145/3472883.3487003), Shutian Luo, Huanle Xu, **Chengzhi Lu**, Kejiang Ye, Guoyao Xu, Liping Zhang, Yu Ding, Jian He, Chengzhong Xu. <span class="best_paper_badge">Best Paper Award</span> <span class='show_paper_citations' data='XRi4i9kAAAAJ:LkGwnXOMwfcC'></span>

- <span class="conf_title_badge">CLUSTER 2021</span> [RPTCN: Resource prediction for high-dynamic workloads in clouds based on deep learning](https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=9556034), Wenyan Chen, **Chengzhi Lu**, Kejiang Ye, Yang Wang, Chengzhong Xu. <span class='show_paper_citations' data='WKFOF1cAAAAJ:Tyk-4Ss8FVUC'></span> 

- <span class="conf_title_badge">HPBD&IS 2020</span> [Understanding the workload characteristics in alibaba: A view from directed acyclic graph analysis](https://ieeexplore.ieee.org/abstract/document/9130578/), **Chengzhi Lu**, Wenyan Chen, Kejiang Ye, Cheng-Zhong Xu. <span class='show_paper_citations' data='XRi4i9kAAAAJ:Y0pCki6q_DkC'></span> 

- <span class="conf_title_badge">JCST 2020</span> [Interference analysis of co-located container workloads: a perspective from hardware performance counters](https://link.springer.com/article/10.1007/s11390-020-9707-y), Wenyan Chen, Kejiang Ye, **Chengzhi Lu**, Dongdai Zhou, Chengzhong Xu. <span class='show_paper_citations' data='XRi4i9kAAAAJ:YsMSGLbcyi4C'></span> 

- <span class="conf_title_badge">ICPADS 2019</span> [ADGS: anomaly detection and localization based on graph similarity in container-based clouds](https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=8975844), **Chengzhi Lu**, Kejiang Ye, Wenyan Chen, Chengzhong Xu. <span class='show_paper_citations' data='WKFOF1cAAAAJ:d1gkVwhDpl0C'></span> 

- <span class="conf_title_badge">ICPADS 2018</span> [Modeling application performance in docker containers using machine learning techniques](https://ieeexplore.ieee.org/abstract/document/8644581/), Kejiang Ye, Yanmin Kou, **Chengzhi Lu**, Yang Wang, Chengzhong Xu. <span class='show_paper_citations' data='XRi4i9kAAAAJ:_FxGoFyzp5QC'></span> 

- <span class="conf_title_badge">BigData 2017</span> [Imbalance in the cloud: An analysis on alibaba cluster trace](https://ieeexplore.ieee.org/abstract/document/8258257/), **Chengzhi Lu**, Kejiang Ye, Guoyao Xu, Cheng-Zhong Xu, Tongxin Bai. 
<!-- <a href='https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=XRi4i9kAAAAJ&citation_for_view=XRi4i9kAAAAJ:WF5omc3nYNoC'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>  -->
<!-- <strong><span class='show_paper_citations' data='XRi4i9kAAAAJ:WF5omc3nYNoC'></span></strong> -->

# 🎖 Honors and Awards
- *2021-2024*, Dean’s award for academic performance, SIAT, CAS
- *2022.01*, Outstanding student, UCAS
- *2019.02*, Outstanding student, SIAT, CAS
- *2018.07*, Outstanding graduates, ZJU

# 📖 Educations
- *2019.09 - 2025.01*, Ph.D., Computer Science, University of Chinese Academy of Sciences.
- *2016.09 - 2018.09*, Master, Software Engineering, Zhejiang University.
- *2012.09 - 2016.06*, B.S., Computer Science, Wuhan University. 

# 💬 Talks
- *2024.12*, ChinaSys 2024 Fall，SMIless: Serving DAG-based Inference with Dynamic Invocations under Serverless Computing. *Tianjin, China*  
- *2024.11*, ShanCheng Conference 2024，SMIless: Serving DAG-based Inference with Dynamic Invocations under Serverless Computing. *Chongqing, China*
- *2024.11*, SC 2024，SMIless: Serving DAG-based Inference with Dynamic Invocations under Serverless Computing. *Atlanta, USA*
- *2023.07*, ChinaSys 2023 Summer, Understanding and Optimizing Workloads for Unified Resource Management in Large Cloud Platforms. *Wuhan, China*

# 🧑‍🎨 Teaching
- *2021 Winter*, Teaching Assistant. Computer Network, SIAT.

# 💻 Internships
- *2022.02-2024.12*, University of Macau, Reseach Assistant.
- *2020.01-2021.02*, Alibaba Group, Reseach Intern.

# 💼 Service
- *EuroDW '26* PC Member.
- *TSC* Reviewer.
- *FAISys 2025* PC Member.
- *ICWS 2025* PC Member.