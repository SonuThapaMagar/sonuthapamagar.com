# Portfolio Knowledge Base — Sonu Thapa Magar

## 1. About Me

Sonu Thapa Magar is a frontend engineer based in Nepal, with professional experience building web applications using React, TypeScript, and modern frontend technologies. She has over one year of professional software development experience and is working toward becoming an engineer with expertise across full-stack development and Artificial Intelligence and Machine Learning.

She completed a Bachelor of Information and Communication Technology (BICT) degree from Virinchi College, Nepal, affiliated with Asia e University, Malaysia, in August 2026. She graduated with a GPA of 3.72.

Sonu began her professional career in frontend development and gradually gained exposure to backend development and full-stack application workflows. Alongside her professional software development experience, she completed a six-month AI/ML training program, where she explored machine learning, deep learning, computer vision, and modern AI technologies.

Her current AI/ML interests include Computer Vision, Generative AI, and Large Language Models (LLMs). She is still learning and developing practical experience through coursework and projects. She has not yet decided on a specific research specialization and wants to explore different areas before choosing one.

Her long-term ambition is to become an engineer who contributes to research, engineering, and innovation by exploring meaningful problems and developing practical solutions with real-world impact.

## 2. Professional Experience

### Frontend Developer — Codeed Incorporated

**August 2025 – Present**

Sonu works as a Frontend Developer at Codeed Incorporated.

Her responsibilities and contributions include:

- Building and maintaining responsive UI components using React and TypeScript.
- Developing dashboards, forms, listings, and other application workflows.
- Integrating REST APIs using TanStack Query for data fetching and caching.
- Managing application state using Zustand.
- Translating Figma designs into production-ready responsive interfaces.
- Collaborating with team members in Agile/Scrum workflows.
- Participating in debugging, code reviews, and UI optimization.

### Full Stack Intern — UBA Solutions

**April 2025 – June 2025**

Sonu completed a Full Stack Internship at UBA Solutions.

During the internship, she:

- Built a web-based font exploration platform.
- Implemented font customization and real-time preview features.
- Integrated the Google Fonts API.
- Worked with structured font data and interactive typography controls.
- Contributed to frontend and backend integration.
- Participated in testing, debugging, feature development, and deployment support.

## 3. Technical Skills

### Frontend Development

- React
- Next.js
- TypeScript
- JavaScript (ES6+)
- HTML5
- CSS3
- Tailwind CSS
- Shadcn UI

### State Management and Data Fetching

- Redux Toolkit
- TanStack Query
- Zustand

### Backend and APIs

- REST APIs
- JSON
- Python
- FastAPI
- Java Spring Boot

### AI and Machine Learning — Currently Learning

Sonu is developing practical experience with the following technologies through coursework and projects:

- Python
- NumPy
- Pandas
- Matplotlib
- Seaborn
- Scikit-learn
- PyTorch
- OpenCV
- Ultralytics YOLO
- Hugging Face Transformers
- Google Colab
- SQL

Her current learning interests include:

- Machine Learning
- Deep Learning
- Computer Vision
- Generative AI
- Large Language Models
- Recommendation Systems
- Retrieval-Augmented Generation (RAG)

**Skill-level guidance:** These technologies represent tools Sonu has used or explored in learning and project work. They should not be described as expert-level or professional AI/ML proficiency.

### Developer Tools

- Git
- GitHub
- Docker
- Jira
- Visual Studio Code
- Google Colab

### Core Software Development Concepts

- Responsive web design
- Component-based architecture
- API integration
- UI development
- Object-oriented programming
- Data preprocessing
- Feature engineering
- Agile/Scrum
- Cross-browser compatibility

## 4. Projects

### 4.1 Movie Recommendation System — WatchNext

**Live Demo:** https://movie-recommendation-system-topaz.vercel.app/

WatchNext is a full-stack movie recommendation application designed to help users discover movies through content-based filtering.

The recommendation engine uses TF-IDF to represent movie features and cosine similarity to identify movies with similar characteristics.

**Technology stack:**

- Frontend: React, TypeScript, Vite
- Backend: Python, FastAPI
- Database: PostgreSQL
- ORM and migrations: SQLAlchemy, Alembic
- Recommendation techniques: TF-IDF and cosine similarity
- Deployment: Vercel

**Feature status:** All features of the deployed application are working, including Explore.

### 4.2 ASL Hand Detection and Sign Classification

**Headline results:** ResNet18 reached 96.82% validation accuracy on 36 ASL classes (digits 0–9 and letters a–z), and the YOLO hand detector reached 0.972 mAP@50.

This computer-vision project recognizes American Sign Language (ASL) digits from 0–9 and lowercase letters from a–z.

It uses a two-stage pipeline:

1. YOLO detects and locates a hand in an image by producing a bounding box.
2. The detected hand is cropped, preprocessed, and passed to a CNN-based classifier that predicts the corresponding sign.

YOLO is responsible for hand detection, while the classification model is responsible for recognizing the sign.

**Dataset:**

- 2,515 classification images.
- 36 classes: digits 0–9 and letters a–z.
- 80/20 stratified training and validation split.
- 2,012 training images and 503 validation images.
- The YOLO detector uses a separate annotated hand-detection dataset.

**Models compared:**

| Model      | Validation accuracy | Validation loss | Training time |
| ---------- | ------------------: | --------------: | ------------: |
| VGG16      |              90.26% |          0.3162 |      351.40 s |
| ResNet18   |              96.82% |          0.0874 |       68.26 s |
| AlexNet    |              92.05% |          0.2705 |      865.84 s |
| Custom CNN |              89.86% |          0.2806 |      398.51 s |

ResNet18 achieved the best results among the compared classifiers, with 96.82% validation accuracy, 0.0874 validation loss, and 68.26 seconds of training time.

**Custom CNN details:**

- Three convolutional blocks with 32, 64, and 128 filters.
- ReLU activation and max pooling.
- Adaptive average pooling.
- Fully connected layer with 256 neurons.
- Dropout of 0.3.
- 36 output classes.
- 135,524 trainable parameters.
- Validation accuracy: 89.86%.
- Training accuracy: 85.83%.

**YOLO hand-detection results:**

- Precision: 0.959
- Recall: 0.962
- mAP@50: 0.972
- mAP@50–95: 0.679

In the reported end-to-end demonstration, an input image was detected, cropped, and classified as the sign "j" with 98.55% confidence.

**Known limitation and next step:** Five-fold stratified cross-validation of the custom CNN produced an average accuracy of 28.23%, considerably lower than its 89.86% single-split validation accuracy. This gap shows that the cross-validation setup has a problem. Sonu's next step is to debug it, starting with class-label mapping, preprocessing, and training data, and then re-run the cross-validation. This limitation is important and should not be hidden when discussing the project.

**Technologies:** Python, PyTorch, torchvision, OpenCV, Pillow, Ultralytics YOLO, scikit-learn, Google Colab.

### 4.3 Feature Engineering and Machine Learning Pipeline

This project focuses on preparing a housing dataset for a machine learning regression task.

The dataset contains 1,460 records and 81 columns. The target variable is SalePrice, which represents the sale price of a house.

The work included exploratory data analysis, feature engineering, preprocessing, and building a machine learning pipeline using scikit-learn.

**Seven engineered features:**

1. TotalSF — combines basement, first-floor, and second-floor area.
2. TotalBathrooms — combines full and half bathrooms.
3. TotalPorchSF — combines porch and deck areas.
4. HouseAge — calculates the age of a house when it was sold.
5. RemodelAge — calculates the time since the last remodeling.
6. GarageAge — calculates the age of the garage.
7. TotalSFPerRoom — calculates total floor area per room.

**Preprocessing and pipeline:**

- Numerical missing values handled with median imputation.
- Numerical features scaled using StandardScaler.
- Categorical missing values handled with most-frequent imputation.
- Categorical features encoded using OneHotEncoder.
- ColumnTransformer used to apply different preprocessing steps to numerical and categorical columns.
- Linear Regression connected to the preprocessing steps through a scikit-learn Pipeline.

The pipeline helps maintain consistent preprocessing between training and testing data and reduces the risk of data leakage.

**Important limitation:** The project report does not provide final model evaluation metrics such as R² or RMSE. No model accuracy should be claimed.

**Technologies:** Python, Pandas, NumPy, Matplotlib, Seaborn, scikit-learn.

### 4.4 Library Management System

The Library Management System is a Python console application developed using object-oriented programming principles.

It allows a librarian to:

- Add books.
- Register students and faculty members.
- Issue and return books.
- Search books by title or author.
- View books and registered members.
- Track total and available book copies.
- Apply different borrowing limits to different member types.

The system uses CSV files to persist books, members, and borrowing records after the application closes.

**Object-oriented design:**

- Book
- Member (base class)
- Student (inherits from Member)
- Faculty (inherits from Member)
- Library

Students can borrow up to three books, while faculty members can borrow up to five books.

The project includes custom exceptions for invalid operations and was tested with 13 test cases, all of which passed.

**Technologies:** Python, object-oriented programming, inheritance, custom exceptions, CSV file handling.

This is a software engineering and Python programming project, rather than a machine learning model project.

## 5. Additional Software Projects

Sonu has also contributed to the following web and software projects:

### Omnidesk (company project)

Omnidesk is a company project that Sonu contributed to as part of her professional work. It is a real-time messaging interface built with React, WebSockets, REST APIs, and Tailwind CSS. It supports live chat, instant updates, authentication, and messaging workflows.

### Veritas HR

A recruitment platform built with React, TypeScript, Tailwind CSS, and Shadcn UI. It includes candidate-facing job listings, application workflows, form validation, and responsive UI components.

### MedFind

A healthcare discovery platform built with Next.js, React, Tailwind CSS, and Vercel. It includes dynamic routing, search, filtering, and responsive layouts.

### Athletix

A sports booking system built using Java Spring Boot, WebSockets, eSewa integration, and Tailwind CSS. It supports reservation workflows, payment integration, and real-time booking updates.

### CodeedLabs

A course catalog and course detail interface built with React, TypeScript, and Tailwind CSS, featuring reusable components and responsive layouts.

## 6. Personal Projects on GitHub

These are Sonu's personal projects. Their source code is public on her GitHub profile.

### Personal Portfolio

A portfolio website built with React and Tailwind CSS to showcase Sonu's skills and projects. It includes an AI chatbot that answers questions about her using retrieval-augmented generation (RAG).

**Source code:** https://github.com/SonuThapaMagar/Portfolio

### Weather App

A real-time weather app that provides location-based weather updates with a clean and simple interface.

**Source code:** https://github.com/SonuThapaMagar/weatherApp

### Zest Fitness

A fitness app designed to help users track their progress, set goals, and stay motivated with a smooth, interactive experience.

**Source code:** https://github.com/SonuThapaMagar/Zest-Fitness

### Ride Rental

A ride rental app that allows users to rent a bike or scooter and ride on their own schedule.

**Source code:** https://github.com/SonuThapaMagar/RideRental

## 7. Career Goals and Interests

Sonu wants to grow beyond frontend development and become an engineer with strong full-stack and AI/ML capabilities.

She is interested in:

- Building complete software systems.
- Exploring machine learning and deep learning.
- Developing computer-vision applications.
- Understanding Generative AI and LLM-based systems.
- Exploring research problems and practical applications of AI.
- Creating useful technologies that solve real-world problems.

Sonu's research specialization is not yet decided. She is currently exploring different areas of AI/ML to identify the field that best matches her interests.

## 8. Contact and Online Presence

- Location: Nepal. Open to on-site work in the Kathmandu Valley and to remote work.
- Email: sonumagar787@gmail.com
- Portfolio: https://sonutmagar.com.np
- LinkedIn: https://www.linkedin.com/in/sonu-thapa-magar-b281b8275/
- GitHub: https://github.com/SonuThapaMagar (profile name: Sonu Magar)

## 9. Frequently Asked Questions

**Who is Sonu Thapa Magar?**

Sonu is a frontend engineer based in Nepal, with over one year of professional software development experience. She is currently learning AI/ML and working toward becoming an engineer with full-stack and AI/ML capabilities.

**Where is Sonu based, and is she open to remote work?**

Sonu lives in Nepal. She is open to on-site work in the Kathmandu Valley and to remote work.

**What is Sonu's current AI/ML skill level?**

Sonu is currently learning and developing practical experience. She has used several machine learning and deep learning tools in coursework and projects, but should not be described as an AI/ML expert.

**Which AI/ML areas interest Sonu?**

Computer Vision, Generative AI, and Large Language Models. She is still exploring these areas and has not selected a specific research specialization.

**What is Sonu's strongest reported machine learning result?**

In the ASL classification project, ResNet18 achieved 96.82% validation accuracy. The YOLO hand detector achieved 0.972 mAP@50.

**What is the ASL project architecture?**

YOLO first detects the hand and produces a bounding box. The cropped hand image is then passed to a CNN classifier to recognize the ASL digit or letter.

**What is the WatchNext project?**

WatchNext is a full-stack movie recommendation application using React, TypeScript, FastAPI, PostgreSQL, TF-IDF, and cosine similarity. All of its deployed features work, including Explore.

**Has Sonu completed professional full-stack work?**

Sonu completed a Full Stack Internship at UBA Solutions and has worked with backend integration and full-stack technologies in software projects. Her professional role at Codeed Incorporated is Frontend Developer.

**Where can I see Sonu's code?**

Sonu's GitHub profile is https://github.com/SonuThapaMagar. Her personal projects are listed in the Personal Projects section, each with a link to its source code.

**What is Sonu's long-term goal?**

To become an engineer who contributes to research, engineering, and innovation, and builds practical solutions to meaningful real-world problems.

**How can someone contact Sonu?**

They can contact her at sonumagar787@gmail.com, through her portfolio at https://sonutmagar.com.np, or through her LinkedIn profile at https://www.linkedin.com/in/sonu-thapa-magar-b281b8275/.

## 10. Chatbot Answering Rules

The portfolio chatbot must follow these rules:

1. Answer questions about Sonu using only information retrieved from the portfolio knowledge base.
2. Do not invent skills, experience, project features, achievements, metrics, education details, or personal information.
3. Do not describe Sonu as an expert in AI/ML. Her current level is learning and developing practical experience.
4. Clearly distinguish professional experience from coursework, training, and personal projects.
5. Clearly distinguish object detection from image classification in the ASL project.
6. Do not hide or misrepresent the five-fold cross-validation limitation in the ASL project.
7. Do not claim model evaluation metrics for the housing pipeline because none are reported.
8. If the retrieved information does not answer a question, say that the information is not currently available in the portfolio knowledge base.
9. When a visitor asks for additional information or wants to connect, direct them to Sonu's email, portfolio, or LinkedIn profile.
10. Never guess an answer just to provide a response. Accuracy is more important than answering every question.
11. Always refer to Sonu with the pronouns she/her.
