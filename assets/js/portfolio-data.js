/* Shared project data for the home page and /projects archive. Source: existing portfolio project list. */
window.PORTFOLIO_PROJECTS = [
  {
    displayName: "Fraud Detection GNN",
    fullName: "Fraud Detection GNN",
    desc: "Graph neural network for fraud detection, reporting 85% validation accuracy and deployed through Flask on Hugging Face Spaces.",
    category: "GNN / Deep Learning",
    groups: ["AI & ML"],
    tech: ["PyTorch Geometric", "Flask", "Hugging Face"],
    url: "https://github.com/jarif87/fraudnet-real-time-detection-with-gnns"
  },
  {
    displayName: "BN-EN Fake News Scanner",
    fullName: "BN-EN Fake News Scanner",
    desc: "CLIP-based Bangla–English multimodal fake-news detector; ONNX quantization reduced the model footprint from 660 MB to 330 MB.",
    category: "Multimodal / NLP",
    groups: ["AI & ML", "NLP & LLMs", "Computer Vision"],
    tech: ["CLIP", "ONNX", "Python"],
    url: "https://github.com/jarif87/multimodal-bn-en-fake-news-scanner"
  },
  {
    displayName: "Brain Tumor Classifier",
    fullName: "Brain Tumor Classifier",
    desc: "CNN-based brain-tumor classification system reporting 96% detection accuracy, with treatment guidance and a Streamlit deployment.",
    category: "Deep Learning / CNN",
    groups: ["AI & ML", "Computer Vision"],
    tech: ["TensorFlow", "CNN", "Streamlit"],
    url: "https://github.com/jarif87/brain-tumor-diagnosis-tool"
  },
  {
    displayName: "Ethical AI Bias Auditor",
    fullName: "Ethical AI Bias Auditor",
    desc: "Fine-tuned ELECTRA model that detects gender, racial, and cultural bias across five categories, with 89% reported accuracy.",
    category: "NLP / Transformers",
    groups: ["AI & ML", "NLP & LLMs"],
    tech: ["ELECTRA", "Hugging Face", "Python"],
    url: "https://github.com/jarif87/ethical-ai-bias-auditor-for-llms"
  },
  {
    displayName: "Supply Chain Optimizer",
    fullName: "Supply Chain Optimizer",
    desc: "PPO reinforcement-learning agent in a custom Gym environment, reporting 94% reward optimization and a Streamlit deployment.",
    category: "Reinforcement Learning",
    groups: ["AI & ML"],
    tech: ["PPO", "OpenAI Gym", "Streamlit"],
    url: "https://github.com/jarif87/autonomous-supply-chain-optimizer-with-rl"
  },
  {
    displayName: "Multimodal Health Companion",
    fullName: "Multimodal Mental Health Companion",
    desc: "Multimodal assistant combining RoBERTa, ResNet18, and a Groq API chatbot for real-time mental-health support workflows.",
    category: "LLMs / Multimodal",
    groups: ["AI & ML", "NLP & LLMs", "Computer Vision"],
    tech: ["RoBERTa", "ResNet18", "Groq API"],
    url: "https://github.com/jarif87/multimodal-ai-mental-health-companion"
  },
  {
    displayName: "Brain Tumor Treatment Advisor",
    fullName: "Brain Tumor Classifier and Treatment Advisor",
    desc: "Uses generative-AI and large-language-model components for brain-tumor classification and personalized treatment recommendations.",
    category: "LLMs / Generative AI",
    groups: ["AI & ML", "NLP & LLMs"],
    tech: ["LLM", "Generative AI", "Python"],
    url: "https://github.com/jarif87/Brain-Tumor-Classifier-and-Treatment-Advisor"
  },
  {
    displayName: "ECG Analysis",
    fullName: "Electrocardiogram Analysis",
    desc: "Accepts ECG images and uses large-language-model and generative-AI components to produce patient context and diagnostic insights.",
    category: "LLMs / Vision",
    groups: ["AI & ML", "NLP & LLMs", "Computer Vision"],
    tech: ["LLM", "Computer Vision", "Streamlit"],
    url: "https://github.com/jarif87/Electrocardiogram-Analysis-Insights-into-Heart-Health"
  },
  {
    displayName: "HealthPredict Forecasting",
    fullName: "HealthPredict AI-Powered Disease Forecasting",
    desc: "Symptom-based disease forecasting tool that returns predicted conditions and diagnostic suggestions through LLM workflows.",
    category: "LLMs / NLP",
    groups: ["AI & ML", "NLP & LLMs"],
    tech: ["LLM", "NLP", "Streamlit"],
    url: "https://github.com/jarif87/Symptoms-to-Disease-Prediction-and-Analysis-System"
  },
  {
    displayName: "Geospatial Semantic Search",
    fullName: "Geospatial Semantic Search Tool",
    desc: "Semantic-search application with interactive map visualization, deployed as a public Hugging Face Spaces project.",
    category: "Semantic Search",
    groups: ["AI & ML", "NLP & LLMs"],
    tech: ["Transformers", "Hugging Face", "Maps API"],
    url: "https://github.com/jarif87/Geospatial-Semantic-Search-and-Interactive-Map-Display-Tool"
  },
  {
    displayName: "Crop Disease Identification",
    fullName: "Crop Disease Identification",
    desc: "Fastai-based image-classification project that identifies crop diseases for agricultural image-analysis use cases.",
    category: "Fastai / Vision",
    groups: ["AI & ML", "Computer Vision"],
    tech: ["Fastai", "CNN", "Python"],
    url: "https://github.com/jarif87/Crop-Disease-Identification_codeclause"
  },
  {
    displayName: "Text Summarization",
    fullName: "Text Summarization",
    desc: "Fine-tuned DistilBART and BART models for abstractive text summarization, with deployment through Hugging Face.",
    category: "NLP / Transformers",
    groups: ["AI & ML", "NLP & LLMs"],
    tech: ["BLURR", "Transformers", "Fastai"],
    url: "https://github.com/jarif87/Text-Summarizer"
  },
  {
    displayName: "Movie & TV Genre Classifier",
    fullName: "Movie & TV Show Genre Classification",
    desc: "Scraped movie and television metadata with Selenium, then trained a multi-label genre classifier using BLURR and Hugging Face.",
    category: "NLP / Classification",
    groups: ["AI & ML", "NLP & LLMs"],
    tech: ["Selenium", "BLURR", "Fastai"],
    url: "https://github.com/jarif87/Movie_Tvshow_Genre_Classification"
  },
  {
    displayName: "Fruit Recognizer",
    fullName: "Fruit Recognizer",
    desc: "Computer-vision classifier using Fastai and ResNet-50 to recognize fruit categories from image-based classification inputs.",
    category: "Fastai / Vision",
    groups: ["AI & ML", "Computer Vision"],
    tech: ["Fastai", "ResNet-50", "CNN"],
    url: "https://github.com/jarif87/Fruit-Recognizer"
  },
  {
    displayName: "Bangla-English Fake News",
    fullName: "Bangla & English Fake News Detection",
    desc: "Compares LSTM, GRU, Bi-LSTM, and DistilBERT approaches for fake-news detection across Bangla and English text.",
    category: "Deep Learning / NLP",
    groups: ["AI & ML", "NLP & LLMs"],
    tech: ["LSTM", "DistilBERT", "NLP"],
    url: "https://github.com/jarif87/Bangla_English-Fake-News-Detection"
  },
  {
    displayName: "Street-View Number Recognition",
    fullName: "Urban Address Numeral Recognition",
    desc: "CNN model that predicts house-number digits from street-view imagery, developed and documented as a Kaggle notebook.",
    category: "CNN / Vision",
    groups: ["AI & ML", "Computer Vision"],
    tech: ["CNN", "Computer Vision", "Kaggle"],
    url: "https://www.kaggle.com/code/evilspirit05/streetview-house-number-digit-detector"
  },
  {
    displayName: "Alzheimer's Stage Classifier",
    fullName: "Alzheimer's Stage Classifier",
    desc: "EfficientNetB6 image classifier that assigns Alzheimer's disease imagery across five progressive disease categories.",
    category: "Deep Learning / CNN",
    groups: ["AI & ML", "Computer Vision"],
    tech: ["EfficientNetB6", "Transfer Learning", "Kaggle"],
    url: "https://www.kaggle.com/code/evilspirit05/alzheimer-s-stage-classifier-efficientnetb6"
  },
  {
    displayName: "Intrusion Detection System",
    fullName: "Custom Intrusion Detection System",
    desc: "Python-based intrusion detection system that flags port scans and SSH brute-force activity using Scapy, with Wireshark validation.",
    category: "Network Security",
    groups: ["Cybersecurity"],
    tech: ["Python", "Scapy", "Wireshark", "IDS"],
    url: "https://github.com/jarif87/custom-intrusion-detection-system-ids"
  },
  {
    displayName: "VAPT Lab Assessment",
    fullName: "Vulnerability Assessment & Penetration Testing",
    desc: "Security assessment of a Metasploitable lab identifying an FTP backdoor and SQL injection, with hardening recommendations.",
    category: "Penetration Testing",
    groups: ["Cybersecurity"],
    tech: ["Kali Linux", "Metasploit", "Nmap", "SQL Injection"],
    url: "https://github.com/jarif87/vulnerability-assessment-penetration-test-report"
  },
  {
    displayName: "Malware Reverse Engineering",
    fullName: "Malware Analysis & Reverse Engineering",
    desc: "Static and dynamic malware analysis workflow with Python automation, network-capture parsing, and YARA indicators of compromise.",
    category: "Malware Analysis",
    groups: ["Cybersecurity"],
    tech: ["Python", "YARA", "Procmon", "tcpdump"],
    url: "https://github.com/jarif87/malware-analysis-and-reverse-engineering"
  },
  {
    displayName: "Web Security Audit",
    fullName: "Web Application Security Audit",
    desc: "OWASP Juice Shop assessment covering XSS, broken access control, and sensitive-data exposure, with remediation recommendations.",
    category: "Web Security",
    groups: ["Cybersecurity"],
    tech: ["OWASP", "Burp Suite", "XSS", "Access Control"],
    url: "https://github.com/jarif87/web-application-security-audit"
  },
  {
    displayName: "LogSentinel Threat Analyzer",
    fullName: "LogSentinel: Advanced Threat Log Analyzer",
    desc: "Cross-platform log analyzer for Linux and Windows that detects brute-force activity and reconstructs incident timelines.",
    category: "Incident Response",
    groups: ["Cybersecurity"],
    tech: ["Python", "SIEM", "Log Analysis", "Metasploitable"],
    url: "https://github.com/jarif87/logsentinel-advanced-threat-log-analyzer"
  }
];
