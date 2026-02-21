/**
 * Sample data - ported from CLI version.
 */

import type { NoteConfig, SectionConfig } from "./types";

export const AVAILABLE_SECTIONS: Omit<SectionConfig, "enabled">[] = [
  {
    key: "chief_complaint",
    label: "Chief Complaint",
    format: "prose",
    verbosity: "brief",
    description: "The primary reason the patient is seeking medical attention.",
  },
  {
    key: "hpi",
    label: "History of Present Illness",
    format: "prose",
    verbosity: "detailed",
    description:
      "Chronological narrative: onset, duration, severity, associated symptoms.",
  },
  {
    key: "ros",
    label: "Review of Systems",
    format: "bullets",
    verbosity: "standard",
    description:
      "Systematic review of body systems. Pertinent positives and negatives.",
  },
  {
    key: "past_medical_history",
    label: "Past Medical History",
    format: "bullets",
    verbosity: "standard",
    description:
      "Past diagnoses, surgeries, hospitalizations, chronic conditions.",
  },
  {
    key: "medications",
    label: "Current Medications",
    format: "bullets",
    verbosity: "standard",
    description: "All current medications with dosages and frequency.",
  },
  {
    key: "allergies",
    label: "Allergies",
    format: "bullets",
    verbosity: "brief",
    description: "Known drug allergies and reactions.",
  },
  {
    key: "physical_exam",
    label: "Physical Examination",
    format: "bullets",
    verbosity: "detailed",
    description:
      "Objective findings from the physical exam, by body system.",
  },
  {
    key: "assessment",
    label: "Assessment",
    format: "numbered",
    verbosity: "standard",
    description:
      "Diagnoses or differential diagnoses, numbered by priority.",
  },
  {
    key: "plan",
    label: "Plan",
    format: "numbered",
    verbosity: "detailed",
    description:
      "Treatment plan: medications, tests, referrals, follow-up, patient education.",
  },
  {
    key: "social_history",
    label: "Social History",
    format: "prose",
    verbosity: "brief",
    description: "Occupation, substance use, living situation.",
  },
  {
    key: "family_history",
    label: "Family History",
    format: "bullets",
    verbosity: "brief",
    description:
      "Relevant family medical history, especially hereditary conditions.",
  },
];

export const PRESETS: Record<string, NoteConfig> = {
  soap: {
    name: "SOAP Note",
    sectionOrder: [
      "chief_complaint",
      "hpi",
      "ros",
      "physical_exam",
      "assessment",
      "plan",
    ],
    sections: {
      chief_complaint: {
        key: "chief_complaint",
        label: "Subjective - Chief Complaint",
        format: "prose",
        verbosity: "brief",
        enabled: true,
        description: "The patient's main complaint in their own words.",
      },
      hpi: {
        key: "hpi",
        label: "Subjective - HPI",
        format: "prose",
        verbosity: "detailed",
        enabled: true,
        description:
          "Detailed narrative of the present illness (OLDCARTS).",
      },
      ros: {
        key: "ros",
        label: "Subjective - Review of Systems",
        format: "bullets",
        verbosity: "standard",
        enabled: true,
        description: "Pertinent positives and negatives by system.",
      },
      physical_exam: {
        key: "physical_exam",
        label: "Objective - Physical Exam",
        format: "bullets",
        verbosity: "detailed",
        enabled: true,
        description: "All objective findings, organized by system.",
      },
      assessment: {
        key: "assessment",
        label: "Assessment",
        format: "numbered",
        verbosity: "standard",
        enabled: true,
        description: "Numbered diagnoses with clinical reasoning.",
      },
      plan: {
        key: "plan",
        label: "Plan",
        format: "numbered",
        verbosity: "detailed",
        enabled: true,
        description:
          "Numbered treatment plan. Meds, tests, referrals, follow-up.",
      },
    },
    globalPreferences: {
      useAbbreviations: true,
      includeTimestamps: false,
      separatorStyle: "headers",
    },
  },

  problem_oriented: {
    name: "Problem-Oriented Note",
    sectionOrder: ["chief_complaint", "assessment", "plan", "medications"],
    sections: {
      chief_complaint: {
        key: "chief_complaint",
        label: "Presenting Problem",
        format: "prose",
        verbosity: "brief",
        enabled: true,
        description: "Brief statement of why the patient is being seen.",
      },
      assessment: {
        key: "assessment",
        label: "Problem List",
        format: "numbered",
        verbosity: "detailed",
        enabled: true,
        description:
          "Each problem numbered with mini-SOAP per problem.",
      },
      plan: {
        key: "plan",
        label: "Overall Plan",
        format: "numbered",
        verbosity: "standard",
        enabled: true,
        description:
          "High-level plan items: follow-up, general instructions.",
      },
      medications: {
        key: "medications",
        label: "Medication Changes",
        format: "bullets",
        verbosity: "standard",
        enabled: true,
        description:
          "New prescriptions, dose changes, discontinuations.",
      },
    },
    globalPreferences: {
      useAbbreviations: false,
      includeTimestamps: false,
      separatorStyle: "lines",
    },
  },

  brief_follow_up: {
    name: "Brief Follow-Up Note",
    sectionOrder: ["chief_complaint", "hpi", "assessment", "plan"],
    sections: {
      chief_complaint: {
        key: "chief_complaint",
        label: "Reason for Visit",
        format: "prose",
        verbosity: "brief",
        enabled: true,
        description: "One-line reason for the follow-up visit.",
      },
      hpi: {
        key: "hpi",
        label: "Interval History",
        format: "prose",
        verbosity: "standard",
        enabled: true,
        description:
          "What changed since last visit. Symptom progression, medication effects.",
      },
      assessment: {
        key: "assessment",
        label: "Assessment",
        format: "prose",
        verbosity: "brief",
        enabled: true,
        description:
          "Brief impression: improving, stable, or worsening?",
      },
      plan: {
        key: "plan",
        label: "Plan",
        format: "bullets",
        verbosity: "standard",
        enabled: true,
        description:
          "Action items: med adjustments, next appointment, tests.",
      },
    },
    globalPreferences: {
      useAbbreviations: true,
      includeTimestamps: true,
      separatorStyle: "minimal",
    },
  },
};

export const SAMPLE_TRANSCRIPTS = [
  {
    name: "New Patient - Chest Pain (Cardiology)",
    description:
      "58-year-old male with exertional chest pain, HTN, DM2, smoking history",
    text: `Doctor: Good morning, I'm Dr. Patel. What brings you in today?

Patient: Hi doctor. I've been having this chest pain for about two weeks now. It's been getting worse.

Doctor: Tell me more about the pain. Where exactly do you feel it?

Patient: It's right here in the center of my chest, sometimes it goes to my left arm. It feels like pressure, like someone's sitting on my chest.

Doctor: When does it happen? At rest or with activity?

Patient: Mostly when I'm walking up stairs or exercising. It goes away after I rest for a few minutes, maybe five to ten minutes.

Doctor: Any shortness of breath? Sweating? Nausea?

Patient: Yeah, I do get short of breath with it. No nausea though. Sometimes a little sweaty.

Doctor: Have you ever had anything like this before?

Patient: No, this is new.

Doctor: What medications are you currently taking?

Patient: I take lisinopril 10mg for blood pressure, and metformin 500mg twice a day for my diabetes. Oh, and a baby aspirin.

Doctor: Any allergies to medications?

Patient: Penicillin gives me hives.

Doctor: Family history of heart disease?

Patient: My dad had a heart attack at 55. My mom has high blood pressure too.

Doctor: Do you smoke?

Patient: I quit about two years ago. Smoked a pack a day for 20 years before that.

Doctor: Alright, let me examine you. Your blood pressure today is 145/92. Heart rate is 88, regular. Lungs are clear. Heart sounds - I'm hearing a normal S1 and S2, no murmurs. No peripheral edema. Your BMI is 31.

Doctor: Based on what you're telling me and the exam, I'm concerned about possible angina given your risk factors - the diabetes, hypertension, smoking history, family history, and the exertional nature of the pain. We need to rule out coronary artery disease.

Here's what I'd like to do: First, I'm ordering an EKG today and a stress test for next week. I'm also going to order a lipid panel and troponin levels. I want to increase your lisinopril to 20mg since your blood pressure is still elevated. And I'm adding atorvastatin 40mg at bedtime. Keep taking the aspirin. Please come back in two weeks after the stress test, or sooner if the pain gets worse or you have pain at rest. If you get severe chest pain, call 911 immediately.

Patient: Okay doctor, thank you.`,
  },
  {
    name: "Follow-Up - Diabetes Management (Primary Care)",
    description:
      "Maria, poorly controlled DM2 with A1C 9.2, early neuropathy, GLP-1 initiation",
    text: `Doctor: Hi Maria, good to see you again. How have you been since our last visit three months ago?

Patient: Hi Dr. Chen. Not great honestly. I've been feeling more tired than usual and my sugars have been all over the place.

Doctor: What have your blood sugars been running?

Patient: My fasting sugars are usually around 180 to 200. After meals they go up to like 280 sometimes. I've been checking pretty regularly.

Doctor: Are you still taking the metformin 1000mg twice a day?

Patient: Yes, but I'll be honest, I sometimes miss the evening dose because it upsets my stomach.

Doctor: That's important to know. Any other symptoms? Increased thirst? Urinating more frequently? Vision changes?

Patient: Now that you mention it, yes, I have been more thirsty and going to the bathroom a lot more. My vision seems the same though.

Doctor: How about your feet? Any numbness or tingling?

Patient: A little tingling in my toes actually, mostly at night.

Doctor: Let's check your feet today. Your A1C came back at 9.2, which is up from 7.8 three months ago. That tells me your average blood sugar has been significantly higher. Weight today is 198 pounds, up 4 pounds. Blood pressure is 132/84.

Doctor: Looking at your feet - pulses are intact, sensation to monofilament is slightly decreased in the toes bilaterally. No ulcers or skin breakdown, which is good.

Doctor: Maria, your diabetes is not well controlled right now and I'm seeing early signs of peripheral neuropathy with the tingling and decreased sensation. Here's my plan: I'd like to add a GLP-1 receptor agonist - semaglutide, you'd inject it once a week. It will help with blood sugar control and can also help with weight loss. For the metformin stomach issues, let's switch you to the extended-release version which is gentler. I'm also starting you on gabapentin 300mg at bedtime for the neuropathy symptoms. I want to see you back in 6 weeks to check how you're doing, and we'll repeat the A1C in 3 months. I'm also referring you to an ophthalmologist for a diabetic eye exam and to our diabetes educator.

Patient: The injection sounds scary but I'll try it if you think it'll help.

Doctor: It really can make a big difference. The nurse will show you how to use it before you leave today.`,
  },
  {
    name: "Urgent Visit - Pediatric Ear Infection",
    description:
      "18-month-old Jake with recurrent AOM, amoxicillin allergy, fussy and febrile",
    text: `Doctor: Hi, I'm Dr. Ramirez. So mom, tell me what's going on with little Jake today?

Parent: He's been pulling at his right ear since yesterday and he had a fever last night, 101.5. He's been really fussy and didn't sleep well at all. He's also not eating much.

Doctor: Has he had any cold symptoms? Runny nose, cough?

Parent: Yeah, he's had a runny nose for about a week now. Clear stuff, then it turned kind of greenish the last couple days.

Doctor: Any vomiting or diarrhea?

Parent: He threw up once yesterday but I think it was because he was crying so hard.

Doctor: Has he had ear infections before?

Parent: This would be his third one this year. He had one in January and one in March.

Doctor: Is he on any medications right now?

Parent: Just children's Tylenol for the fever. We've been giving him the right dose for his weight.

Doctor: Any drug allergies?

Parent: Amoxicillin gives him a rash. We found that out with the first ear infection.

Doctor: Okay, let me take a look at him. He's 18 months old, weight is 24 pounds, temp is 100.8 today. He's fussy but consolable. His right tympanic membrane is erythematous and bulging with decreased mobility. Left ear looks normal. Throat is a little red. Nose has mucopurulent discharge. Lungs are clear. No neck stiffness.

Doctor: He definitely has acute otitis media on the right side. Given his amoxicillin allergy and that this is his third infection this year, I'm going to prescribe cefdinir 14mg/kg/day divided into two doses for 10 days. Continue the Tylenol as needed for pain and fever, and you can alternate with ibuprofen every 3 hours if needed since he's over 6 months. I'd like to see him back in 2 to 3 weeks for a recheck. If he's not improving in 48 to 72 hours or the fever goes above 104, bring him back sooner. Given the recurrent infections, we should also talk about a referral to ENT if he gets another one in the next few months. They may want to discuss ear tubes.

Parent: Thank you doctor. Should I keep him home from daycare?

Doctor: Keep him home until the fever is gone for 24 hours and he's feeling better, usually about 2 to 3 days.`,
  },
];

export const SAMPLE_EXISTING_NOTES = [
  {
    name: "Dr. Thompson's Style (Terse, Systems-Based)",
    description:
      "Heavy abbreviations, structured by organ system, concise bullet points",
    text: `CC: Chest pain x 2 weeks, exertional

HPI: 58M w/ HTN, DM2, +FHx CAD, former smoker. Presents w/ 2-wk hx substernal CP, pressure-like, radiating to L arm. Occurs w/ exertion (stairs, exercise), resolves w/ rest in 5-10 min. Assoc w/ DOE, diaphoresis. No nausea/vomiting. New onset.

MEDS: Lisinopril 10mg daily, metformin 500mg BID, ASA 81mg daily
ALLERGIES: PCN → hives

ROS:
(+) CP, DOE, diaphoresis
(-) Palpitations, syncope, orthopnea, PND, LE edema, vision changes

EXAM:
VS: BP 145/92, HR 88 reg, BMI 31
CV: RRR, S1/S2 nl, no m/r/g
Pulm: CTA bilat
Ext: No edema, pulses 2+ throughout

A/P:
1. Exertional angina - high suspicion for CAD given RF profile
   - EKG today, stress test next week
   - Troponin, lipid panel
   - Continue ASA
   - Start atorvastatin 40mg qHS
2. HTN - uncontrolled
   - Increase lisinopril to 20mg daily
3. DM2 - continue current regimen
4. F/U 2 weeks post-stress test. ER precautions given.`,
  },
  {
    name: "Dr. Williams' Style (Narrative, Patient-Centered)",
    description:
      "Full prose, no abbreviations, detailed paragraphs, empathetic tone",
    text: `Visit Note - New Patient Evaluation

Reason for Visit:
The patient is a 58-year-old gentleman presenting with a two-week history of chest pain that has been progressively worsening.

History:
Mr. Johnson describes a pressure-like sensation in the center of his chest that radiates to his left arm. The pain is consistently brought on by physical exertion, particularly climbing stairs or during exercise, and reliably resolves with approximately five to ten minutes of rest. He reports associated shortness of breath and occasional diaphoresis during episodes. He denies nausea, vomiting, palpitations, or syncope.

His medical history is notable for hypertension managed with lisinopril 10mg daily and type 2 diabetes managed with metformin 500mg twice daily. He also takes a daily low-dose aspirin. He has a documented allergy to penicillin, which causes hives. He has a significant family history of premature coronary artery disease, with his father suffering a myocardial infarction at age 55. He is a former smoker with a 20 pack-year history, having quit two years ago.

Examination Findings:
Blood pressure is elevated at 145/92 mmHg. Heart rate is 88 beats per minute and regular. His body mass index is 31, placing him in the obese category. Cardiac examination reveals regular rate and rhythm with normal heart sounds and no murmurs, rubs, or gallops. Lungs are clear to auscultation. There is no peripheral edema.

My Assessment:
Given the constellation of exertional chest pain with classic characteristics, combined with his significant risk factor burden (hypertension, diabetes, smoking history, family history, and obesity), I am quite concerned about underlying coronary artery disease manifesting as stable angina.

Plan of Care:
I have ordered an electrocardiogram to be performed today and have scheduled a cardiac stress test for next week. Laboratory work including a lipid panel and troponin levels has been ordered. I am intensifying his blood pressure management by increasing lisinopril to 20mg daily, and I am initiating statin therapy with atorvastatin 40mg at bedtime for cardiovascular risk reduction. He will continue his aspirin. I have counseled the patient on warning signs requiring emergency evaluation and have scheduled a two-week follow-up appointment to review his stress test results.`,
  },
  {
    name: "Dr. Kim's Style (Structured Hybrid - Bullets with Context)",
    description:
      "Organized bullets with contextual headings, mixed abbreviation use",
    text: `PATIENT ENCOUNTER NOTE

- Chief Concern: New-onset chest pain, 2 weeks, worsening

- Background:
  - 58-year-old male
  - PMH: Hypertension, Type 2 Diabetes
  - Medications: Lisinopril 10mg daily | Metformin 500mg BID | ASA 81mg
  - Allergy: Penicillin (hives)
  - Social: Former smoker (quit 2y ago, 20 pack-year), no alcohol
  - Family: Father - MI at 55, Mother - HTN

- Symptom Profile:
  - Location: Substernal, radiates to left arm
  - Quality: Pressure-like, "someone sitting on my chest"
  - Timing: Exertional (stairs, exercise)
  - Duration: Resolves with 5-10 min rest
  - Associated: Dyspnea on exertion, intermittent diaphoresis
  - Absent: Nausea, vomiting, rest pain, palpitations, syncope

- Objective Findings:
  - BP 145/92 | HR 88 regular | BMI 31
  - Heart: Regular rhythm, normal S1/S2, no murmurs
  - Lungs: Clear bilaterally
  - Extremities: No edema, intact pulses

- Clinical Thinking:
  Presentation is consistent with stable angina. Risk stratification places this patient in a high-risk category given multiple modifiable and non-modifiable risk factors converging.

- Action Items:
  - TODAY: EKG, draw troponin + lipid panel
  - NEXT WEEK: Stress test
  - NEW Rx: Atorvastatin 40mg at bedtime
  - CHANGE: Lisinopril 10mg → 20mg daily
  - CONTINUE: ASA 81mg, Metformin 500mg BID
  - FOLLOW-UP: 2 weeks (post-stress test review)
  - SAFETY NET: Call 911 if pain at rest or severe pain`,
  },
];
