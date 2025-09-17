🧠 Cognitive Skills & Student Performance Dashboard

📌 Project Overview

This project analyzes synthetic student data to explore correlations between cognitive skills (comprehension, attention, focus, retention, engagement time) and academic performance (assessment score).
It includes:
	•	Exploratory Data Analysis (EDA)
	•	ML Model to predict assessment scores
	•	Clustering to identify student learning personas
	•	Interactive Dashboard built with Next.js + Nivo/MUI

⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻

📂 Repository Structure

igebra_assignment/
│
├── data/                # Generated synthetic datasets & processed outputs
│   ├── students.csv
│   ├── radar_profiles.json
│   ├── personas.csv
│   ├── cluster_centroids.csv
│   ├── predictions_test.csv
│   └── personas_meta.json
│
├── models/              # Saved ML models & scalers
│   ├── best_model.joblib
│   ├── scaler.joblib
│   └── cluster_scaler.joblib
│
├── notebooks/           # Jupyter notebooks (analysis, ML, clustering)
│   ├── 01_generate_dataset.ipynb
│   ├── 02_analysis_and_model.ipynb
│   └── 03_clustering_and_insights.ipynb
│
├── dashboard/           # Next.js dashboard (frontend)
│   ├── app/             # Next.js App Router (pages, layout, theme)
│   ├── components/      # Chart & table components
│   ├── public/          # Static files (favicon, etc.)
│   ├── package.json
│   └── README.md
│
└── README.md            # (this file)

⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻

⚙️ Setup Instructions

1️⃣ Run Notebooks (Python environment)
# Create virtual environment
conda create -n student_dashboard python=3.10 -y
conda activate student_dashboard

# Install dependencies
pip install -r requirements.txt

Typical requirements.txt should include:
pandas
numpy
scikit-learn
matplotlib
seaborn
joblib

Run Jupyter Lab:
jupyter lab

Then open and execute in order:
	1.	01_generate_dataset.ipynb
	2.	02_analysis_and_model.ipynb
	3.	03_clustering_and_insights.ipynb


2️⃣ Run Dashboard (Frontend with Next.js)

cd dashboard
npm install
npm run dev

App will be available at: http://localhost:3000

3️⃣ Deploy to Vercel
cd dashboard
vercel


Follow the prompts (requires Vercel CLI).
After deployment, you’ll get a public link.

⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻

📊 Dashboard Features
	•	KPI Cards → Avg Score, Focused Achievers, Engaged Learners, Support Needed
	•	Bar Chart → Skill vs Avg Score
	•	Scatter Plot → Attention vs Performance
	•	Radar Chart → Student profile (selectable from dropdown)
	•	Student Table → Searchable, sortable table of student data
	•	Insights Section → Clusters & learning personas summary

⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻

🔍 Key Findings
	•	Correlation: Attention & comprehension show strongest correlation with performance.
	•	ML Model: Regression model achieved good accuracy (see 02_analysis_and_model.ipynb).
	•	Personas (clusters):
	•	Focused Achievers – high attention, strong scores
	•	Engaged Learners – active but variable performance
	•	Support-Needed – low cognitive scores, require interventions

⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻

🚀 Deliverables
	•	✅ Synthetic dataset (data/students.csv)
	•	✅ Notebooks (/notebooks)
	•	✅ Trained model (/models)
	•	✅ Dashboard (/dashboard)
	•	✅ GitHub repo (with this README)
	•	✅ Vercel deployed link

⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻

✍️ Author: Mahammad Razi
📅 Date: September 2025

⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻⸻