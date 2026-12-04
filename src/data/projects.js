export const projects = [
  {
    id: '02',
    title: 'Sleep Health Classifier',
    tagline: 'ML-Powered Health Prediction',
    description:
      'A machine learning web application that predicts sleep health status using lifestyle, physiological, and behavioral inputs. Features a complete ML pipeline from preprocessing to deployment — covering feature engineering, model training, and a live Streamlit UI for real-time predictions.',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'Streamlit'],
    link: 'https://github.com/Poorvi-M/Sleep-Health-Classifier',
    category: 'Machine Learning',
    year: '',
  },
  {
    id: '03',
    title: 'Exam Score Predictor',
    tagline: 'Student Performance Analytics',
    description:
      'An end-to-end machine learning project analyzing student performance data to predict exam outcomes. Built with a full preprocessing pipeline, exploratory data analysis, and a trained regression model with rich visualizations of feature correlations.',
    tags: ['Python', 'Pandas', 'Jupyter', 'Regression'],
    link: 'https://github.com/Poorvi-M/Exam-Score-Predictor',
    category: 'Machine Learning',
    year: '',
  },
  {
    id: '04',
    title: 'AlveloaAI',
    tagline: 'Pulmonary Health Intelligence',
    description:
      'A collaborative AI project focused on pulmonary health analysis. Leverages deep learning techniques on medical imaging data to support diagnosis and health monitoring for alveolar conditions.',
    tags: ['Deep Learning', 'Medical AI', 'Python', 'Jupyter'],
    link: 'https://github.com/Poorvi-M/AlveloaAI',
    category: 'Healthcare AI',
    year: '',
  },
  {
    id: '05',
    title: 'Sentinel AI',
    tagline: 'Intelligent Security System',
    description:
      'A collaborative TypeScript-based AI security project. Sentinel AI is designed as an intelligent monitoring and detection system, combining modern frontend tooling with AI-driven logic for threat awareness.',
    tags: ['TypeScript', 'AI Security', 'Node.js'],
    link: 'https://github.com/Poorvi-M/Sentinel-AI',
    category: 'AI / Security',
    year: '',
  },
  {
    id: '06',
    title: 'Portfolio Website',
    tagline: 'Professional Portfolio & Showcase',
    description:
      'A modern, sleek portfolio website built with React and Vite. Features a dark-themed design with smooth animations powered by GSAP and ScrollTrigger. Showcases ML engineering expertise, projects, and skills with an interactive, responsive user interface.',
    tags: ['React', 'Vite', 'TailwindCSS', 'GSAP'],
    link: 'https://github.com/Poorvi-M/Portfolio',
    category: 'Web Development',
    year: '',
  },
  {
    id: '07',
    title: 'ParkinSense-AI',
    tagline: 'Voice-based Parkinson’s Detection & Clinical Support',
    description:
      'Built a clinical decision support system for early Parkinson’s disease detection using deep learning on voice recordings. Fine-tuned a ResNet18 CNN on mel spectrograms from the Italian Parkinson’s Voice and Speech dataset (65 subjects, 495 recordings), achieving 83% accuracy and 85% PD recall. The pipeline converts raw .wav audio into spectrograms for transfer learning from ImageNet to acoustic disease patterns, with Grad-CAM visualizations highlighting low-frequency vocal tremor regions. Includes severity scoring, longitudinal progression tracking, dietary recommendations, and downloadable patient reports for clinical deployment.',
    tags: ['Python', 'Deep Learning', 'Healthcare AI', 'Audio Analysis'],
    link: 'https://github.com/Poorvi-M/ParkinSense-AI',
    category: 'Healthcare AI',
    year: '',
  },
  {
    id: '08',
    title: 'StressTheBot',
    tagline: 'Clinical AI Safety Stress Testing',
    description:
      'A research-oriented platform for evaluating how large language models respond to synthetic clinical scenarios. Compares model responses against sourced clinical safety rules, highlights potential risks, and supports human review of evaluation findings.',
    tags: ['Python', 'FastAPI', 'React', 'LLM Safety'],
    link: 'https://github.com/Poorvi-M/StressTheBot',
    category: 'Healthcare AI',
    year: '',
  },
  {
    id: '09',
    title: 'VisionQuest',
    tagline: 'Retinal Vessel Segmentation',
    description:
      'A retinal fundus image segmentation project comparing classical image processing with a U-Net model. Includes an interface for uploading images, comparing vessel masks, and evaluating results against DRIVE dataset annotations.',
    tags: ['Python', 'PyTorch', 'U-Net', 'OpenCV'],
    link: 'https://github.com/Poorvi-M/VisionQuests',
    category: 'Computer Vision',
    year: '',
  },
]

export const skills = [
  { category: 'Languages', items: ['Python', 'TypeScript', 'SQL', 'C', 'C++'] },
  { category: 'ML / AI', items: ['scikit-learn', 'XGBoost', 'TensorFlow', 'PyTorch', 'LLM Auditing'] },
  { category: 'Data', items: ['Pandas', 'NumPy', 'Databricks', 'Spark'] },
  { category: 'Tools', items: ['Streamlit', 'Jupyter', 'Git', 'VS Code'] },
]
