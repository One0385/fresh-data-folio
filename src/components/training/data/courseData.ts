// COMPLETED COURSES ONLY (for pie chart)
export const allCourses = [
  { category: "Data Analytics", count: 8 }, // Data Analyst in Python Track, Hypothesis Testing, Sampling, Data Manipulation with pandas, Exploratory Data Analysis, Introduction to Data Visualization with Seaborn, Introduction to Statistics, Joining Data with pandas
  { category: "Database", count: 8 }, // SQL Advanced, SQL Intermediate, Data Manipulation in SQL, Introduction to SQL, Intermediate SQL, Joining Data in SQL, MySQL Data Analysis, SQL Basic
  { category: "Business Intelligence", count: 3 }, // Microsoft Power BI Data Analyst, Power Query Power Pivot & DAX, Microsoft Certified Power BI Data Analyst Associate
  { category: "Programming", count: 2 }, // Introduction to Python, Intermediate Python
  { category: "Data Science", count: 2 }, // Data Manipulation in KNIME, Introduction to KNIME
  { category: "Soft Skill", count: 2 }, // Practical Leadership Skills, Master Confident Presentations
  { category: "Artificial Intelligence", count: 1 }, // BERSAMA MALAYSIA: Microsoft AI For All
  { category: "Cloud Computing", count: 1 } // AWS Cloud Practitioner Essentials
];

// COMPLETED COURSES ONLY (for line chart) - Based on actual issued dates
export const timelineData = [
  { 
    month: 'Aug 2024', 
    total: 1,
    'Business Intelligence': 1, // Microsoft Power BI Data Analyst
    'Data Analytics': 0,
    'Database': 0,
    'Programming': 0,
    'Data Science': 0,
    'Soft Skill': 0,
    'Artificial Intelligence': 0,
    'Cloud Computing': 0
  },
  { 
    month: 'Oct 2024', 
    total: 2,
    'Business Intelligence': 0,
    'Data Analytics': 0,
    'Database': 0,
    'Programming': 0,
    'Data Science': 0,
    'Soft Skill': 2, // Practical Leadership Skills + Master Confident Presentations
    'Artificial Intelligence': 0,
    'Cloud Computing': 0
  },
  { 
    month: 'Jan 2025', 
    total: 2,
    'Business Intelligence': 0,
    'Data Analytics': 0,
    'Database': 0,
    'Programming': 0,
    'Data Science': 2, // Data Manipulation in KNIME + Introduction to KNIME
    'Soft Skill': 0,
    'Artificial Intelligence': 0,
    'Cloud Computing': 0
  },
  { 
    month: 'Feb 2025', 
    total: 1,
    'Business Intelligence': 0,
    'Data Analytics': 0,
    'Database': 0,
    'Programming': 0,
    'Data Science': 0,
    'Soft Skill': 0,
    'Artificial Intelligence': 1, // BERSAMA MALAYSIA: Microsoft AI For All
    'Cloud Computing': 0
  },
  { 
    month: 'Apr 2025', 
    total: 2,
    'Business Intelligence': 1, // Power Query, Power Pivot & DAX
    'Data Analytics': 0,
    'Database': 1, // SQL (Basic)
    'Programming': 0,
    'Data Science': 0,
    'Soft Skill': 0,
    'Artificial Intelligence': 0,
    'Cloud Computing': 0
  },
  { 
    month: 'May 2025', 
    total: 8,
    'Business Intelligence': 0,
    'Data Analytics': 5, // Data Manipulation with pandas, Exploratory Data Analysis in Python, Introduction to Data Visualization with Seaborn, Introduction to Statistics in Python, Joining Data with pandas
    'Database': 1, // MySQL Data Analysis
    'Programming': 2, // Introduction to Python + Intermediate Python
    'Data Science': 0,
    'Soft Skill': 0,
    'Artificial Intelligence': 0,
    'Cloud Computing': 0
  },
  { 
    month: 'Jun 2025', 
    total: 6,
    'Business Intelligence': 0,
    'Data Analytics': 3, // Data Analyst in Python Skill Track, Hypothesis Testing in Python, Sampling in Python
    'Database': 3, // Introduction to SQL, Intermediate SQL, Joining Data in SQL
    'Programming': 0,
    'Data Science': 0,
    'Soft Skill': 0,
    'Artificial Intelligence': 0,
    'Cloud Computing': 0
  },
  { 
    month: 'Jul 2025', 
    total: 3,
    'Business Intelligence': 0,
    'Data Analytics': 0,
    'Database': 3, // SQL (Advanced), SQL (Intermediate), Data Manipulation in SQL
    'Programming': 0,
    'Data Science': 0,
    'Soft Skill': 0,
    'Artificial Intelligence': 0,
    'Cloud Computing': 0
  },
  { 
    month: 'Sep 2025', 
    total: 1,
    'Business Intelligence': 1, // Microsoft Certified Power BI Data Analyst Associate
    'Data Analytics': 0,
    'Database': 0,
    'Programming': 0,
    'Data Science': 0,
    'Soft Skill': 0,
    'Artificial Intelligence': 0,
    'Cloud Computing': 0
  },
  { 
    month: 'Dec 2025', 
    total: 1,
    'Business Intelligence': 0,
    'Data Analytics': 0,
    'Database': 0,
    'Programming': 0,
    'Data Science': 0,
    'Soft Skill': 0,
    'Artificial Intelligence': 0,
    'Cloud Computing': 1 // AWS Cloud Practitioner Essentials
  }
];

export const categoryColors = {
  "Programming": "#6366f1",
  "Business Intelligence": "#ef4444",
  "Data Analytics": "#14b8a6",
  "Data Science": "#ec4899",
  "Cloud Computing": "#f59e0b",
  "Database": "#f97316",
  "Artificial Intelligence": "#f43f5e",
  "Soft Skill": "#3b82f6"
};