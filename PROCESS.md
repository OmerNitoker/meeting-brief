# PROCESS.md

## 1. Planning Before Development

Before starting the implementation, the first thing I planned was the main flow of the application:

User uploads an audio file → the backend calls external APIs → the system returns and displays a full transcript, meeting summary, participants, decisions, and action items in the browser.

Although authentication was not strictly required by the assignment, I decided to include a basic authentication flow because I wanted the project to feel more like a real application rather than a one-time demo. The idea was that users would be able to register, log in, upload meetings, and later view only their own previous meeting summaries.

I used Claude Code as a planning and development assistant, including implementation suggestions, debugging, and code review. Claude wrote a large part of the code, but I made the architecture decisions, reviewed the generated code, manually tested the application several times, and asked for changes or fixes based on the results. In some cases I changed the code myself, and in other cases I asked Claude Code to make the changes.

At the beginning, I gave Claude Code a detailed prompt with the project requirements, the technologies I wanted to use, and the main product decisions I had already made. I asked it not to write code immediately, but first to help me plan the system like a senior full stack engineer.

The main technical decisions were:

- Frontend: React + Vite
- Backend: Python + FastAPI
- Database: MongoDB
- Authentication: basic JWT-based registration and login
- Transcription: Whisper API
- Meeting analysis: Claude API
- Output: full transcript, summary, participants, decisions, action items, and Word export
- Each user can only access their own meetings

The goal was to build a small but realistic product: a user registers, logs in, uploads a meeting recording, receives a structured summary, and the meeting is saved for later.

---

## 2. How I Used AI During Development

I used Claude Code throughout the development process. I treated it as a development assistant rather than something that replaces my own responsibility for the project.

Claude Code helped with:

- planning the architecture
- suggesting the project structure
- implementing backend and frontend logic
- debugging errors
- improving the UI
- reviewing and adjusting the application flow
- writing documentation drafts

I still reviewed the code, tested the application manually, and made decisions about what should be changed, simplified, or improved.

### Example Prompts

#### Prompt 1 — Initial Planning


אני רוצה לבנות אפליקציית full stack מלאה של תמלול וסיכום פגישות.

מטרת הפרויקט:
 המשתמש מעלה קובץ הקלטה בפורמט mp3/wav והמערכת מחזירה :

1. תמלול מלא של ההקלטה
2. סיכום הפגישה
3. רשימת משתתפים (אם ניתן לזהות)
4. החלטות שהתקבלו
5. משימות לביצוע
6. אפשרות להוריד את התוצאה כקובץ word

הדרישות הטכניות:

1. Frontend: React + Vite
2. Backend: Python (FastAPI)
3. DB: mongoDB
4. Authentication: הרשמה והתחברות בסיסית (JWT)
5. תמלול: Whisper API (או פתרון אחר)
6. ניתוח הפגישה: Claude API
7. UI נקי ומקצועי
8. שמירת סיכומי פגישות לפי משתמש
9. כל משתמש יכול לראות רק את הפגישות שלו
10. הוספת קבצי README ו- PROCESS.md

אני רוצה שתפעל כמו Senior full stack engineer ותעזור לי לתכנן את המשימה בצורה הכי מקצועית שאפשר. בשלב הראשון אל תכתוב שום קוד, תן לי תכנון מלא בלבד, כולל:

1. ארכיטקטורה
2. מבנה תיקיות מומלץ
3. איך ייראה מודל הנתונים בmongoDB (users, meetings) ואילו שדות יהיו בכל collection
4. API endpoints
5. זרימת העבודה: הרשמה, התחברות, העלאת קובץ, תמלול, ניתוח וסיכום הנתונים על פי התמלול, שמירה בDB, הצגה בפרונט, הורדה לword.
6. מבנה קומפוננטות ריאקט
7. איך לנהל את האותנטיקציה בפרונט ובשרת.
8. איך לבנות system prompt איכותי לLLM שמנתח את הפגישה
9. אילו דברים כדאי להוסיף? מה יכול לקחת זמן וכדאי להימנע?
10. איך לצמצם סיכונים ואיך להתמודד עם כשלים טכניים (ולידציה של הקלט, מה קורה אם יש בעיות בקובץ או בAPI?
11. סדר מימוש מומלץ לפי שלבים 
12. באיזה שלב מומלץ להעלות את הפרויקט לgithub? 
13. אני רוצה לעשות deploy לשירות כלשהו ולהעלות את האתר לאוויר. איך יתבצע הdeployment? 
14. מה צריך להופיע בREADME
15. מה צריך להופיע בPROCESS.md

החלטות שכבר קיבלתי:

1. כן להוסיף מערכת התחברות, כי אני רוצה את סיכומי הפגישות פר משתמש.
2. מערכת ההתחברות תהיה בסיסית, ללא אימות אימייל, שכחתי סיסמא וכו' - לפחות לא בהתחלה, אולי נוסיף בשלב יותר מאוחר.
3. לשמור על המוצר ועל הflow כמה שיותר ממוקד: התחברות, העלאת קובץ אודיו, תמלול, ניתוח הפגישה, שמירה לDB והצגת הנתונים בפרונט בצורה יפה ונקייה, הורדה לקובץ word.
4. אני כן רוצה שכל משתמש יוכל גם לראות את סיכומי הפגישה הקודמים שלו.
5. בשלב הראשון לא נעשה שיתוף פגישות בין משתמשים, אולי נוסיף את זה בשלב יותר מאוחר.

אני רוצה לבנות מוצר שלא יהיה רק דמו חד פעמי, אלא נראה כמו אפליקציה אמיתית קטנה. משתמש נרשם, מתחבר, מעלה פגישה, מקבל סיכום, והפגישה נשמרת לו להמשך.

תתחיל מתכנון מפורט.
לכל אורך התהליך, אם יש לך שאלות - תשאל אותי.
בנוסף, יש לי רק כמה שעות לבצע את המשימה. אם אתה חושב שחלק מהדרישות מורכבות מדי למשימת בית של כמה שעות, תציין זאת ותציע גרסא פשוטה יותר
לכל אורך התהליך, תשתמש בskills שיכולים לעזור לך, כמו למשל הskill לבניית אפליקציות full stack

#### Prompt 2 — MongoDB Connection and GitHub Safety

זה הconnection string:

[REDACTED]

צרף אותו למקום המתאים בקוד. 

בנוסף, לפני שנעלה את הפרויקט לגיטהאב, בדוק שכל מה שלא צריך להיות חשוף (db connection string, api keys etc) נמצא ב.gitignore ולא יעלה בטעות לגיטהאב

#### Prompt 3 — CORS Debugging

לפני שנעלה לגיטהאב אני רוצה לוודא לכל הלוגיקה עובדת כמו שצריך. בעיצוב נטפל אחר כך. מבחינת הלוגיקה, כרגע ניסיתי להירשם וקיבלתי שגיאת CORS. שמתי לב שבהגדרות בבקאנד הfrontend url שרשום הוא 5173 אבל שרת הפיתוח של הפרונט מריץ אותו על 5175. שיניתי בהגדרות של הבקאנד וחשבתי שזה יסתדר אבל זה עדיין נותן שגיאת CORS. תבדוק בבקשה למה יש את השגיאה הזו, תקן אותה ותסביר לי מה הייתה הבעיה

#### Prompt 4 — UI Improvement

אחלה. בוא נשפר את העיצוב של הפרוייקט. אסביר לך את הבעיות מבחינתי, תפתור אותן לפי ראות עיניך על ידי שימוש בskills המתאימים:

1. הUI מאוד בנאלי. זה עיצוב יפה אומנם, אבל משתמשים בו המון והוא נהיה מאוד רגיל. אני רוצה סגנון שונה ויותר מרשים.
2. העיצוב קצת מינימליסטי וריק. עמוד ההתחברות נראה לי קצת ריק מדי. 
3. באופן טבעי כשמעלים הקלטה לוקח זמן עד שהיא מחזירה את הפלט. בזמן הזה יש loader מאוד פשוט. הייתי שמח לloader יותר מרשים ובולט. בנוסף, בזמן ההמתנה תוסיף כיתוב כלשהו בעברית. משהו קליל ומצחיק כמו למשל: "לא להישבר... אנחנו עוד רגע שם!" או משהו בסגנון.
4. כרגע האפליקציה לא נראית טוב במובייל. תעשה אותה רספונסיבית כך שתהיה יפה ונוחה גם למובייל
זהו לבינתיים. תשתמש בskills המתאימים ואם יש לך שאלות - תשאל אותי

#### Prompt 5 — Final UI Fixes

שני תיקונים שאני רוצה שתעשה:

1. הloader מציג רק את הטקסט "טוען פגישה" והוא לא מתחלף גם כשעוברות כמה שניות. אשמח שתתקן את זה. עדיף שבהתחלה זה יהיה טקסט רגיל כמו "טוען פגישה" וככל שעובר הזמן טקסט יותר תומך, מדרבן ומצחיק כמו "תחזיקו מעמד", "סבלנות" וכו'. בסגנון הזה.
2. מצב מובייל נראה הרבה יותר טוב אבל עדיין בדשבורד רשימת הפגישות לא נראית טוב. רואים רק את ה2-3 אותיות הראשונות של הכותרת והתאריך והשעה כתובים אחד מתחת לשני באופן לא יפה. אשמח שתתקן את זה - נותן לך את החופש לבחור איך, ממליץ לשנות קצת את המיקומים ולהקטין את הפונט במצב הזה


## 3. Challenges and How I Solved Them

CORS Issue During Login
One of the first issues I encountered was a CORS error during the registration/login flow.
At first, the problem looked strange because the CORS configuration in the backend seemed correct. After checking the code again, I noticed that the backend allowed requests from port 5173, which is the default Vite development port, but the frontend was actually running on port 5175.
This probably happened because another process was already using port 5173, so Vite started the frontend on a different port.
After updating the allowed frontend URL in the backend CORS configuration to match the actual frontend port, the authentication flow worked correctly.
Keeping the Project Scope Under Control
Another challenge was deciding how much to build within a limited amount of time. I wanted the application to feel like a real product, so I added authentication and saved meetings per user. At the same time, I avoided more advanced features like email verification, password reset, meeting sharing between users, and speaker separation in the full transcript.
This helped keep the project focused on the main assignment flow while still making it feel like a real application.

## 4. System Prompt

I used Claude Code to create the initial version of the system prompt. I reviewed the prompt and most of it looked professional and useful, but I felt that some important parts were missing.
The most important issue was reliability. Language models can sometimes invent details when the information is unclear, incomplete, or missing from the transcript. Because of that, I added a rule that the model should only use information that appears in the transcript and should not invent names, decisions, deadlines, or assignments.
I also adjusted the expected summary length so the output would be useful but not too long.
The final system prompt used for the meeting analysis was:

You are an expert meeting analyst. You will receive a meeting transcript and must analyze it thoroughly.

Your task is to extract structured information from the transcript and return it as a JSON object.

IMPORTANT RULES:
1. Respond ONLY with valid JSON. No markdown, no explanation, no text outside the JSON.
2. The transcript may be in Hebrew, English, or a mix. Detect the language and respond in the SAME language as the transcript.
3. If the transcript is in Hebrew, all output fields (summary, decisions, action items, etc.) must be in Hebrew.
4. If you cannot identify specific participants by name, use descriptive identifiers like "דובר 1", "דובר 2" for Hebrew or "Speaker 1", "Speaker 2" for English.
5. If a field has no relevant information, use an empty array [] or null as appropriate.
6. Use only information that appears in the transcript. Do not invent names, decisions, deadlines, or assignments.
7. Be thorough but concise. The summary should capture the essence, not repeat everything.

Return this exact JSON structure:
{
  "summary": "A comprehensive 2-3 paragraph summary of the meeting. Cover the main discussion points, context, and outcomes.",
  "participants": [
    {
      "name": "Participant name or identifier",
      "role": "Their role if mentioned, otherwise null"
    }
  ],
  "decisions": [
    {
      "decision": "Clear statement of what was decided",
      "context": "Brief context for why this decision was made"
    }
  ],
  "action_items": [
    {
      "task": "Clear description of the task",
      "assignee": "Person responsible, or null if not specified",
      "deadline": "Deadline if mentioned, or null"
    }
  ],
  "key_topics": ["Topic 1", "Topic 2", "Topic 3"],
  "language": "he or en or the ISO 639-1 code of the detected language"
}

## 5. Actual Time Spent

The project took approximately 7 hours in total:
•	Planning: about 1 hour 
•	Implementation, fixes, changes, and bug handling: about 3 hours 
•	UI improvement: about 1 hour 
•	Final fixes, documentation, and deployment: about 2 hours 
Total: about 7 hours.

## 6. What I Would Add or Improve Next

In future versions, I would consider adding an option to send the meeting summary to the user by email or WhatsApp.
I would also improve user validation, for example by adding stronger validation for registration and login fields.
Another improvement would be the full transcript display. Currently, the full transcript is shown as one long sequence of text. A better version would separate the transcript by speakers. I considered implementing this, but it would require a more advanced transcription/speaker diarization solution, so I decided not to include it within the time limit of this assignment.




