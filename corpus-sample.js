// ──────────────────────────────────────────────────────────────
// corpus.js — inject this BEFORE index.html's closing </body>
// Replace CASES_JSON_PLACEHOLDER in index.html with the object below,
// OR serve this file and include it before the main script.
//
// Field reference for each case:
//   name                              : string  — case citation
//   year                              : number  — year of judgment
//   court                             : string  — court name
//   applicant_type                    : string  — Wife / Child / Aged Parent / Other
//   respondent_monthly_income         : number  — ₹/month (declared)
//   applicant_monthly_income          : number  — ₹/month (0 if unemployed)
//   marriage_duration_yrs             : number  — years
//   children                          : number  — minor children
//   custody                           : string  — With Applicant / With Respondent / Shared / NA
//   standard_of_living                : string  — Lower Middle / Middle / Upper Middle / Affluent / HNW
//   career_sacrifice                  : string  — Yes / No
//   income_concealment                : string  — Yes / No
//   separation_duration               : string  — label
//   income_ratio                      : string  — e.g. "3:1"
//   interim_maintenance_monthly       : number  — ₹/month awarded
//   permanent_maintenance_monthly     : number  — ₹/month (null if not awarded)
//   maintenance_pct_of_respondent_income : number — percentage
// ──────────────────────────────────────────────────────────────

const SAMPLE_CORPUS = {
  "cases": [
    {
      "name": "Rajnesh v. Neha",
      "year": 2020,
      "court": "Supreme Court of India",
      "applicant_type": "Wife",
      "respondent_monthly_income": 120000,
      "applicant_monthly_income": 0,
      "marriage_duration_yrs": 10,
      "children": 2,
      "custody": "With Applicant",
      "standard_of_living": "Upper Middle",
      "career_sacrifice": "Yes",
      "income_concealment": "No",
      "separation_duration": "3–5 years",
      "income_ratio": "N/A",
      "interim_maintenance_monthly": 30000,
      "permanent_maintenance_monthly": 28000,
      "maintenance_pct_of_respondent_income": 25
    },
    {
      "name": "Bhushan Kumar v. Smt. Asha",
      "year": 2019,
      "court": "Delhi High Court",
      "applicant_type": "Wife",
      "respondent_monthly_income": 85000,
      "applicant_monthly_income": 0,
      "marriage_duration_yrs": 7,
      "children": 1,
      "custody": "With Applicant",
      "standard_of_living": "Middle",
      "career_sacrifice": "Yes",
      "income_concealment": "No",
      "separation_duration": "1–3 years",
      "income_ratio": "N/A",
      "interim_maintenance_monthly": 20000,
      "permanent_maintenance_monthly": 18000,
      "maintenance_pct_of_respondent_income": 23.5
    },
    {
      "name": "Susheela Devi v. Ramesh",
      "year": 2021,
      "court": "Rajasthan High Court",
      "applicant_type": "Wife",
      "respondent_monthly_income": 60000,
      "applicant_monthly_income": 8000,
      "marriage_duration_yrs": 5,
      "children": 0,
      "custody": "NA",
      "standard_of_living": "Middle",
      "career_sacrifice": "No",
      "income_concealment": "No",
      "separation_duration": "Under 1 year",
      "income_ratio": "7:1",
      "interim_maintenance_monthly": 12000,
      "permanent_maintenance_monthly": 10000,
      "maintenance_pct_of_respondent_income": 20
    },
    {
      "name": "Kavita Agarwal v. Deepak Agarwal",
      "year": 2022,
      "court": "Bombay High Court",
      "applicant_type": "Wife",
      "respondent_monthly_income": 200000,
      "applicant_monthly_income": 0,
      "marriage_duration_yrs": 15,
      "children": 2,
      "custody": "With Applicant",
      "standard_of_living": "Affluent",
      "career_sacrifice": "Yes",
      "income_concealment": "Yes",
      "separation_duration": "Over 5 years",
      "income_ratio": "N/A",
      "interim_maintenance_monthly": 60000,
      "permanent_maintenance_monthly": 55000,
      "maintenance_pct_of_respondent_income": 30
    },
    {
      "name": "Sunita v. Rakesh Kumar",
      "year": 2018,
      "court": "Punjab & Haryana High Court",
      "applicant_type": "Wife",
      "respondent_monthly_income": 45000,
      "applicant_monthly_income": 0,
      "marriage_duration_yrs": 3,
      "children": 1,
      "custody": "With Applicant",
      "standard_of_living": "Lower Middle",
      "career_sacrifice": "No",
      "income_concealment": "No",
      "separation_duration": "Under 1 year",
      "income_ratio": "N/A",
      "interim_maintenance_monthly": 9000,
      "permanent_maintenance_monthly": 8000,
      "maintenance_pct_of_respondent_income": 20
    },
    {
      "name": "Indira Bai v. Suresh Nair",
      "year": 2020,
      "court": "Kerala High Court",
      "applicant_type": "Wife",
      "respondent_monthly_income": 70000,
      "applicant_monthly_income": 5000,
      "marriage_duration_yrs": 12,
      "children": 2,
      "custody": "With Applicant",
      "standard_of_living": "Middle",
      "career_sacrifice": "Yes",
      "income_concealment": "No",
      "separation_duration": "3–5 years",
      "income_ratio": "14:1",
      "interim_maintenance_monthly": 18000,
      "permanent_maintenance_monthly": 16000,
      "maintenance_pct_of_respondent_income": 25.7
    },
    {
      "name": "Meena Devi v. Satish Kumar",
      "year": 2023,
      "court": "Allahabad High Court",
      "applicant_type": "Wife",
      "respondent_monthly_income": 90000,
      "applicant_monthly_income": 0,
      "marriage_duration_yrs": 8,
      "children": 1,
      "custody": "With Applicant",
      "standard_of_living": "Upper Middle",
      "career_sacrifice": "Yes",
      "income_concealment": "Yes",
      "separation_duration": "1–3 years",
      "income_ratio": "N/A",
      "interim_maintenance_monthly": 25000,
      "permanent_maintenance_monthly": 22000,
      "maintenance_pct_of_respondent_income": 27.8
    },
    {
      "name": "Rekha Singh v. Arun Singh",
      "year": 2017,
      "court": "Madhya Pradesh High Court",
      "applicant_type": "Wife",
      "respondent_monthly_income": 50000,
      "applicant_monthly_income": 12000,
      "marriage_duration_yrs": 6,
      "children": 1,
      "custody": "With Respondent",
      "standard_of_living": "Middle",
      "career_sacrifice": "No",
      "income_concealment": "No",
      "separation_duration": "1–3 years",
      "income_ratio": "4:1",
      "interim_maintenance_monthly": 8000,
      "permanent_maintenance_monthly": 7000,
      "maintenance_pct_of_respondent_income": 16
    },
    {
      "name": "Laxmi v. Gopal Das",
      "year": 2022,
      "court": "Rajasthan High Court",
      "applicant_type": "Aged Parent",
      "respondent_monthly_income": 80000,
      "applicant_monthly_income": 3000,
      "marriage_duration_yrs": null,
      "children": 0,
      "custody": "NA",
      "standard_of_living": "Middle",
      "career_sacrifice": "No",
      "income_concealment": "No",
      "separation_duration": "Not separated",
      "income_ratio": "27:1",
      "interim_maintenance_monthly": 10000,
      "permanent_maintenance_monthly": 9000,
      "maintenance_pct_of_respondent_income": 12.5
    },
    {
      "name": "Baby v. Jayesh Shah",
      "year": 2021,
      "court": "Gujarat High Court",
      "applicant_type": "Child",
      "respondent_monthly_income": 150000,
      "applicant_monthly_income": 0,
      "marriage_duration_yrs": null,
      "children": 1,
      "custody": "With Applicant",
      "standard_of_living": "Affluent",
      "career_sacrifice": "No",
      "income_concealment": "Yes",
      "separation_duration": "Over 5 years",
      "income_ratio": "N/A",
      "interim_maintenance_monthly": 25000,
      "permanent_maintenance_monthly": 22000,
      "maintenance_pct_of_respondent_income": 16.7
    }
  ]
};
