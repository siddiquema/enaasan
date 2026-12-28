// Listen & Type content bank.
// Every passage is invented for practice: no real person, customer, client or company data.
// Two tracks: "desk" (service desk and support roles) and "student" (college and school learners).
// Each item has a level (1 easy, 2 medium, 3 hard) and a topic, so learners can filter.
// Typing text is plain ASCII on purpose: it has to be typeable on any keyboard.

window.CONTENT = {
  topics: {
    desk: ["Accounts & access", "Network & VPN", "Email & meetings", "Hardware & printers", "Software & apps", "Calls & tickets", "Chat & customer replies"],
    student: ["Study & exams", "Campus & admin", "Internships & jobs", "Science & subjects", "Projects & presentations", "Email & messages"]
  },

  // Level 1: type a passage as accurately and quickly as you can.
  typing: {
    desk: [
      // easy
      { id: "dt-e1", level: 1, topic: "Chat & customer replies", title: "Chat greeting", text: "Hello, thank you for contacting the IT help desk. My name is Anil. How can I help you today?" },
      { id: "dt-e2", level: 1, topic: "Calls & tickets", title: "Ticket closure", text: "The issue is now resolved and I have closed your ticket. Please contact us again if you need more help." },
      { id: "dt-e3", level: 1, topic: "Calls & tickets", title: "Callback note", text: "Called the user back at 3 pm. No answer, so I left a voicemail and will try again tomorrow morning." },
      { id: "dt-e4", level: 1, topic: "Network & VPN", title: "Wi-Fi tip", text: "Please turn Wi-Fi off, wait ten seconds and turn it on again. Then tell me if the problem is still there." },
      { id: "dt-e5", level: 1, topic: "Chat & customer replies", title: "Thanks for waiting", text: "Thank you for your patience. I am checking this now and will send you an update within one hour." },
      // medium
      { id: "dt1", level: 2, topic: "Accounts & access", title: "Password reset note", text: "User unable to log in to the VPN after a password change. Cleared cached credentials, confirmed the new password works on the portal, and asked the user to reconnect. Issue resolved." },
      { id: "dt3", level: 2, topic: "Email & meetings", title: "Email to customer", text: "Hi Emma, thank you for your patience. We have reset your mailbox permissions and you should now see the shared calendar. Please reply to this email if the issue returns." },
      { id: "dt4", level: 2, topic: "Software & apps", title: "Outlook crash ticket", text: "Outlook closes within 10 seconds of opening on Windows 11. Started Outlook in safe mode without issues, so a faulty add-in is likely. Disabled the PDF add-in and Outlook is now stable." },
      { id: "dt5", level: 2, topic: "Chat & customer replies", title: "Chat reply", text: "I understand how frustrating this is. Could you please tell me the exact error message you see and the time it first appeared? That will help me find the cause quickly." },
      { id: "dt-m1", level: 2, topic: "Software & apps", title: "Software request", text: "Please install the latest version of the PDF reader on my laptop. I need it to open the signed contracts that the legal team sent this morning." },
      { id: "dt-m2", level: 2, topic: "Hardware & printers", title: "Meeting room fix", text: "The projector in meeting room B does not detect the laptop. Replaced the HDMI cable and restarted the display. The projector now works and the meeting started on time." },
      // hard
      { id: "dt2", level: 3, topic: "Hardware & printers", title: "Printer escalation", text: "Floor 3 printer HP-LJ-304 shows error 49.4C02 and will not print. Power cycle did not help. Escalating to the onsite hardware team with priority P3." },
      { id: "dt6", level: 3, topic: "Hardware & printers", title: "Laptop handover", text: "New laptop SN 5CG1284XYZ assigned to Rahul Mehta. Installed Teams, Office 365, Zoom and the antivirus agent. Asset register updated and user signed the handover form." },
      { id: "dt-h1", level: 3, topic: "Calls & tickets", title: "Escalation summary", text: "Ticket INC-20457: users in the Pune office cannot reach the shared drive since 09:40. Checked DNS and the file server, both responding. Escalating to the network team with priority P2; next update at 11:30." },
      { id: "dt-h2", level: 3, topic: "Accounts & access", title: "Access request", text: "Please grant read and write access to the Reports folder on server FIN-SRV02 to Neha Iyer (employee ID 40817). Approved by her manager on 14 March. Access is needed until 30 June only." },
      { id: "dt-h3", level: 3, topic: "Email & meetings", title: "Maintenance notice", text: "Planned maintenance on Saturday 22 June from 22:00 to 02:00 IST. The email service may be unavailable for up to 15 minutes. No action is needed from users." }
    ],
    student: [
      // easy
      { id: "se1", level: 1, topic: "Science & subjects", title: "Class note", text: "Today we learned about the water cycle. Water rises as vapour, forms clouds and falls as rain." },
      { id: "se2", level: 1, topic: "Email & messages", title: "Leave request", text: "I will be absent tomorrow because of a family function. Please mark me as on leave." },
      { id: "se3", level: 1, topic: "Campus & admin", title: "Library reminder", text: "Please return all library books before the end of the month to avoid a late fee." },
      { id: "se4", level: 1, topic: "Email & messages", title: "Thanks for feedback", text: "Thank you for the feedback on my report. I will make the changes and send it again by Monday." },
      { id: "se5", level: 1, topic: "Projects & presentations", title: "Group chat", text: "Hi everyone, our project meeting is at four o'clock in the lab. Please bring your laptops." },
      // medium
      { id: "st1", level: 2, topic: "Science & subjects", title: "Study note", text: "Photosynthesis converts light energy into chemical energy. Plants take in carbon dioxide and water, and with the help of sunlight they produce glucose and release oxygen." },
      { id: "st2", level: 2, topic: "Email & messages", title: "Email to a professor", text: "Dear Professor Rao, I was unable to attend Monday's lecture due to a medical appointment. Could you please share the slides, and let me know if the assignment deadline is still Friday?" },
      { id: "st3", level: 2, topic: "Internships & jobs", title: "Internship application", text: "I am a second-year computer science student with a strong interest in data analysis. I have completed projects in Python and SQL and would welcome the chance to learn from your team." },
      { id: "st4", level: 2, topic: "Science & subjects", title: "History summary", text: "The Indian Constitution came into effect on 26 January 1950. It is the longest written constitution in the world and guarantees fundamental rights to every citizen." },
      { id: "sm1", level: 2, topic: "Internships & jobs", title: "Resume line", text: "Led a team of four students to build a website for the college fest. Handled the design and testing, and the site was used by students and parents throughout the event." },
      // hard
      { id: "st5", level: 3, topic: "Science & subjects", title: "Lab report line", text: "The solution was heated to 80 degrees Celsius for 15 minutes, then cooled to room temperature. The final mass of the crystals was 4.2 grams, giving a yield of 84 percent." },
      { id: "sh1", level: 3, topic: "Campus & admin", title: "Scholarship form", text: "To apply for the merit scholarship, upload your mark sheet, income certificate and a passport photo by 30 April. Late applications will not be accepted." },
      { id: "sh2", level: 3, topic: "Internships & jobs", title: "Statement of purpose", text: "I am applying to the master's programme in data science because I enjoy turning messy data into clear decisions. My final-year project on traffic patterns taught me how to clean, analyse and explain results." },
      { id: "sh3", level: 3, topic: "Science & subjects", title: "Lab safety", text: "Always wear goggles and a lab coat in the laboratory. Never taste chemicals, and report every spill, even a small one, to the instructor at once. Tie back long hair and keep your bag away from the bench." },
      { id: "sh4", level: 3, topic: "Email & messages", title: "Interview confirmation", text: "Dear Ms Thomas, thank you for the invitation. I confirm that I will attend the interview on Tuesday, 12 March, at 10:30 a.m. and will bring my original documents." }
    ]
  },

  // Level 2: hear one sentence, type exactly what you heard.
  dictation: {
    desk: [
      // easy
      { id: "dd1", level: 1, topic: "Network & VPN", text: "My laptop keeps disconnecting from the Wi-Fi every ten minutes." },
      { id: "dd3", level: 1, topic: "Network & VPN", text: "The shared drive is showing access denied since this morning." },
      { id: "dd5", level: 1, topic: "Email & meetings", text: "Teams won't let me share my screen during meetings anymore." },
      { id: "dd-e1", level: 1, topic: "Accounts & access", text: "I forgot my password and cannot sign in." },
      { id: "dd-e2", level: 1, topic: "Hardware & printers", text: "My keyboard has stopped working." },
      { id: "dd-e3", level: 1, topic: "Hardware & printers", text: "The printer on my floor is out of paper." },
      { id: "dd-e4", level: 1, topic: "Calls & tickets", text: "Please call me back after lunch." },
      // medium
      { id: "dd2", level: 2, topic: "Accounts & access", text: "I've been locked out of my account after three failed attempts." },
      { id: "dd4", level: 2, topic: "Accounts & access", text: "Can you reset my multi-factor authentication? I've changed my phone." },
      { id: "dd7", level: 2, topic: "Hardware & printers", text: "My second monitor is flickering and the display goes black randomly." },
      { id: "dd8", level: 2, topic: "Software & apps", text: "I need admin rights to install the new version of the accounting software." },
      { id: "dd-m1", level: 2, topic: "Email & meetings", text: "My mailbox is full and I cannot send or receive any new messages." },
      { id: "dd-m2", level: 2, topic: "Email & meetings", text: "The meeting link you sent says that the event has already ended." },
      { id: "dd-m3", level: 2, topic: "Software & apps", text: "I installed the update last night and now my laptop starts very slowly." },
      // hard
      { id: "dd6", level: 3, topic: "Software & apps", text: "The invoice system throws error four zero three when I try to approve." },
      { id: "dd-h1", level: 3, topic: "Calls & tickets", text: "My ticket number is four five two nine one, and I raised it on Monday." },
      { id: "dd-h2", level: 3, topic: "Calls & tickets", text: "Please call me on extension six one two zero, not on my mobile." },
      { id: "dd-h3", level: 3, topic: "Network & VPN", text: "The certificate for the internal portal has expired, so the browser shows a security warning." },
      { id: "dd-h4", level: 3, topic: "Software & apps", text: "I can open the file on my phone, but on my laptop it says the format is not supported." },
      { id: "dd-h5", level: 3, topic: "Network & VPN", text: "My remote desktop session freezes whenever someone starts a video call in the next room." },
      { id: "dd-h6", level: 3, topic: "Network & VPN", text: "The steps are: restart the router, wait one minute, and then reconnect to the network." }
    ],
    student: [
      // easy
      { id: "sd2", level: 1, topic: "Study & exams", text: "The mid-term examination will be held in hall number four." },
      { id: "sd3", level: 1, topic: "Science & subjects", text: "Mitochondria are known as the powerhouse of the cell." },
      { id: "sd5", level: 1, topic: "Campus & admin", text: "The library will remain closed on Saturday for maintenance work." },
      { id: "sd-e1", level: 1, topic: "Campus & admin", text: "Please switch off your phones before the lecture begins." },
      { id: "sd-e2", level: 1, topic: "Campus & admin", text: "The canteen opens at eight in the morning." },
      { id: "sd-e3", level: 1, topic: "Study & exams", text: "Today's class has been cancelled." },
      // medium
      { id: "sd1", level: 2, topic: "Study & exams", text: "Please submit your assignment on the portal before midnight on Friday." },
      { id: "sd4", level: 2, topic: "Study & exams", text: "Read chapters six and seven before next week's tutorial." },
      { id: "sd6", level: 2, topic: "Internships & jobs", text: "Interviews for the summer internship start on the fifteenth of March." },
      { id: "sd-m1", level: 2, topic: "Projects & presentations", text: "Your project proposal should include the aim, the method and a clear timeline." },
      { id: "sd-m2", level: 2, topic: "Internships & jobs", text: "The placement talk will be held in the main auditorium after the second lecture." },
      { id: "sd-m3", level: 2, topic: "Study & exams", text: "Please carry your hall ticket and a valid photo ID to every examination." },
      // hard
      { id: "sd-h1", level: 3, topic: "Science & subjects", text: "Photosynthesis takes place in the chloroplasts, which contain the green pigment called chlorophyll." },
      { id: "sd-h2", level: 3, topic: "Campus & admin", text: "The scholarship committee will announce the shortlisted candidates on the tenth of April." },
      { id: "sd-h3", level: 3, topic: "Campus & admin", text: "Submit the signed form to the department office between ten and four, Monday to Friday." },
      { id: "sd-h4", level: 3, topic: "Projects & presentations", text: "In the viva, you will be asked to explain your method and justify your results." },
      { id: "sd-h5", level: 3, topic: "Campus & admin", text: "The seminar is on machine learning and will be led by a visiting professor from another university." },
      { id: "sd-h6", level: 3, topic: "Projects & presentations", text: "Group B will present first, followed by Group C and then Group A." }
    ]
  },

  // Level 3: hear (or read) a longer message, then fill in the key facts.
  // Each fact lists accepted answers; a field scores if any accepted term appears (case-insensitive).
  capture: {
    desk: [
      // easy
      {
        id: "dc4", level: 1, topic: "Accounts & access", title: "New starter access",
        script: "Hi, I'm calling about a new joiner, Priya Nair, who starts on Monday in the HR team. She'll need a laptop, an email account, and access to the payroll system. Her manager is David Brown. Could you confirm everything will be ready by Monday at nine?",
        facts: [
          { label: "New joiner name", accept: ["priya", "nair"] },
          { label: "Start date", accept: ["monday"] },
          { label: "Team", accept: ["hr", "human resources"] },
          { label: "Items needed", accept: ["laptop", "email", "payroll"] },
          { label: "Manager", accept: ["david", "brown"] }
        ]
      },
      {
        id: "dc6", level: 1, topic: "Accounts & access", title: "Locked account",
        script: "Hello, this is Ravi from the sales team. I'm locked out of my account because I typed the wrong password three times. Could you unlock it for me, please? I have a client call at ten, so it's quite urgent.",
        facts: [
          { label: "Caller name", accept: ["ravi"] },
          { label: "Team", accept: ["sales"] },
          { label: "Problem", accept: ["locked", "lock"] },
          { label: "Wrong attempts", accept: ["3", "three"] },
          { label: "Urgency", accept: ["10", "ten", "client"] }
        ]
      },
      {
        id: "dc7", level: 1, topic: "Hardware & printers", title: "Keyboard fault",
        script: "Hi, it's Meena from accounts. The keyboard on my desk has stopped working. Only the number keys respond. I'm at desk twelve on the ground floor, near the exit.",
        facts: [
          { label: "Caller name", accept: ["meena"] },
          { label: "Team", accept: ["accounts"] },
          { label: "Device", accept: ["keyboard"] },
          { label: "What still works", accept: ["number keys", "numbers", "number"] },
          { label: "Location", accept: ["12", "twelve", "ground floor"] }
        ]
      },
      {
        id: "dc8", level: 1, topic: "Software & apps", title: "Software request",
        script: "Good afternoon, this is Arun from the design team. I need a PDF reader installed on my laptop before Thursday. My manager has already approved the request, and the ticket number is four four one eight.",
        facts: [
          { label: "Caller name", accept: ["arun"] },
          { label: "Team", accept: ["design"] },
          { label: "Software", accept: ["pdf"] },
          { label: "Deadline", accept: ["thursday"] },
          { label: "Approval", accept: ["manager"] },
          { label: "Ticket number", accept: ["4418", "four four one eight", "4 4 1 8"] }
        ]
      },
      // medium
      {
        id: "dc2", level: 2, topic: "Email & meetings", title: "Outlook calendar",
        script: "Hello there, it's Sarah Collins calling from the Melbourne office. Look, my Outlook calendar isn't syncing with my phone. Meetings I accept on the desktop just don't show up on my iPhone. It started after the update yesterday. I've removed and re-added the account on the phone but no luck.",
        facts: [
          { label: "Caller name", accept: ["sarah", "collins"] },
          { label: "Location", accept: ["melbourne"] },
          { label: "Application", accept: ["outlook", "calendar"] },
          { label: "Device", accept: ["iphone", "phone", "mobile"] },
          { label: "When it started", accept: ["update", "yesterday"] },
          { label: "Steps already tried", accept: ["removed", "re-added", "readded", "re added"] }
        ]
      },
      {
        id: "dc3", level: 2, topic: "Hardware & printers", title: "Printer jam",
        script: "Morning. This is Liam on the second floor, near the kitchen. The big colour printer, the one labelled P two zero five, keeps jamming on tray two. We've got a client presentation at eleven and need about forty copies. Can someone come up, or is there another printer we can use?",
        facts: [
          { label: "Caller name", accept: ["liam"] },
          { label: "Location", accept: ["second floor", "2nd floor", "floor 2", "kitchen"] },
          { label: "Printer ID", accept: ["p205", "p 205", "p-205", "p two zero five"] },
          { label: "Problem", accept: ["jam", "jamming", "jammed", "jams"] },
          { label: "Tray", accept: ["tray 2", "tray two", "tray2"] },
          { label: "Urgency", accept: ["11", "eleven", "client", "presentation", "40", "forty"] }
        ]
      },
      {
        id: "dc5", level: 2, topic: "Hardware & printers", title: "Slow system",
        script: "Hiya, it's Fiona. Everything's running really slow on my desktop since lunchtime, Excel takes ages to open and the browser keeps freezing. I've closed all my other programs. My asset tag is D F seven seven four two. I'm in the Dublin office if that helps.",
        facts: [
          { label: "Caller name", accept: ["fiona"] },
          { label: "Symptom", accept: ["slow", "freez"] },
          { label: "When it started", accept: ["lunch"] },
          { label: "Apps affected", accept: ["excel", "browser"] },
          { label: "Asset tag", accept: ["df7742", "df 7742", "df-7742", "d f seven seven four two"] },
          { label: "Location", accept: ["dublin"] }
        ]
      },
      // hard
      {
        id: "dc1", level: 3, topic: "Network & VPN", title: "VPN failure",
        script: "Hi, yeah, this is Mark from the finance team. So, since about nine this morning I can't connect to the VPN from home. It says error eight hundred and nine. I've already restarted the laptop twice and tried my phone hotspot as well, same thing. It's quite urgent because I've got the month-end report due by two o'clock today.",
        facts: [
          { label: "Caller name", accept: ["mark"] },
          { label: "Team / department", accept: ["finance"] },
          { label: "Issue", accept: ["vpn"] },
          { label: "Error code", accept: ["809", "eight hundred and nine", "eight zero nine"] },
          { label: "Steps already tried", accept: ["restart", "rebooted", "hotspot"] },
          { label: "Deadline / urgency", accept: ["2", "two", "14:00", "month-end", "month end"] }
        ]
      },
      {
        id: "dh1", level: 3, topic: "Email & meetings", title: "Meeting room problem",
        script: "Hello, Kavita here from the legal team. We booked meeting room four for a video call at three o'clock, no sorry, half past three, but the system shows the room as busy. There will be twelve people on the call, including two external guests. The conference phone is also showing error code E seven. It can't be moved because the client is joining from Singapore.",
        facts: [
          { label: "Caller name", accept: ["kavita"] },
          { label: "Team", accept: ["legal"] },
          { label: "Room", accept: ["room four", "room 4", "four", "4"] },
          { label: "Call time (corrected)", accept: ["3:30", "3.30", "half past three", "three thirty", "15:30", "half three"] },
          { label: "Number of people", accept: ["12", "twelve"] },
          { label: "Error code", accept: ["e7", "e 7", "e seven"] },
          { label: "Where the client is", accept: ["singapore"] }
        ]
      },
      {
        id: "dh2", level: 3, topic: "Hardware & printers", title: "Swollen laptop battery",
        script: "Hi, Imran from operations, in the Chennai office. My laptop battery looks swollen and the trackpad is lifting. I've unplugged it and I'm not using it, for safety. The asset number is A S three nine one eight. I need a replacement or a spare laptop by tomorrow morning, because I'm travelling on Friday.",
        facts: [
          { label: "Caller name", accept: ["imran"] },
          { label: "Location", accept: ["chennai"] },
          { label: "Problem", accept: ["swollen", "battery"] },
          { label: "Action already taken", accept: ["unplugged", "not using", "stopped using"] },
          { label: "Asset number", accept: ["as3918", "as 3918", "as-3918", "a s three nine one eight"] },
          { label: "What is needed", accept: ["replacement", "spare", "loan"] },
          { label: "Needed by", accept: ["tomorrow"] }
        ]
      },
      {
        id: "dh3", level: 3, topic: "Accounts & access", title: "Shared mailbox access",
        script: "Good morning, this is Joanna from HR. We need access to the shared jobs mailbox for two new recruiters, Sunil Das and Fatima Khan. They start on the first of next month, no, the eighth, because of the holiday. Their manager, Ritu, will approve the request by email today.",
        facts: [
          { label: "Caller name", accept: ["joanna"] },
          { label: "Team", accept: ["hr", "human resources"] },
          { label: "Access needed", accept: ["jobs", "mailbox", "shared mailbox"] },
          { label: "First recruiter", accept: ["sunil", "das"] },
          { label: "Second recruiter", accept: ["fatima", "khan"] },
          { label: "Start date (corrected)", accept: ["8", "eighth"] },
          { label: "Who approves", accept: ["ritu"] }
        ]
      }
    ],
    student: [
      // easy
      {
        id: "sc1", level: 1, topic: "Campus & admin", title: "Class announcement",
        script: "Good morning everyone. A quick announcement. The guest lecture on artificial intelligence has moved from Wednesday to Thursday, same time, three in the afternoon, but the venue is now the seminar hall on the first floor. Attendance is compulsory for third-year students, and please bring your ID cards.",
        facts: [
          { label: "Event", accept: ["guest lecture", "lecture", "artificial intelligence", "ai"] },
          { label: "New day", accept: ["thursday"] },
          { label: "Time", accept: ["3", "three", "15:00"] },
          { label: "Venue", accept: ["seminar hall", "seminar"] },
          { label: "Who must attend", accept: ["third", "3rd"] },
          { label: "What to bring", accept: ["id"] }
        ]
      },
      {
        id: "sc4", level: 1, topic: "Study & exams", title: "Exam timetable",
        script: "Attention, final-year students. The physics practical exam is on Monday at nine in the morning in lab two. Please bring your record book and a calculator, and arrive fifteen minutes early.",
        facts: [
          { label: "Subject", accept: ["physics"] },
          { label: "Day", accept: ["monday"] },
          { label: "Time", accept: ["9", "nine", "9:00", "9.00"] },
          { label: "Venue", accept: ["lab two", "lab 2", "lab"] },
          { label: "What to bring", accept: ["record book", "record", "calculator"] },
          { label: "Arrive early by", accept: ["15", "fifteen"] }
        ]
      },
      {
        id: "sc5", level: 1, topic: "Campus & admin", title: "Library notice",
        script: "Notice from the library. From next week, the library will stay open until eight in the evening on weekdays. Borrowed books must be returned by the last day of the month. A fine of five rupees per day will be charged for late returns.",
        facts: [
          { label: "Closing time", accept: ["8", "eight", "20:00"] },
          { label: "Days", accept: ["weekdays", "weekday"] },
          { label: "Return deadline", accept: ["last day", "end of the month", "end of month", "month end", "month-end"] },
          { label: "Late fine", accept: ["5", "five"] }
        ]
      },
      // medium
      {
        id: "sc2", level: 2, topic: "Internships & jobs", title: "Interview instructions",
        script: "Hello, this is Anna from the recruitment team. Thank you for applying for the graduate trainee role. Your online interview is scheduled for the twentieth of November at ten thirty in the morning. You'll receive a Teams link by email. Please keep your resume and a government ID ready, and test your camera beforehand.",
        facts: [
          { label: "Caller name", accept: ["anna"] },
          { label: "Role", accept: ["graduate trainee", "trainee"] },
          { label: "Date", accept: ["20", "twentieth", "november"] },
          { label: "Time", accept: ["10:30", "10.30", "ten thirty"] },
          { label: "Platform", accept: ["teams"] },
          { label: "What to keep ready", accept: ["resume", "id", "camera"] }
        ]
      },
      {
        id: "sc3", level: 2, topic: "Projects & presentations", title: "Project briefing",
        script: "Right, for your group project, each team of four will research one renewable energy source, solar, wind, or hydro. You'll submit a ten-page report and give a fifteen-minute presentation. The report is due on the fifth of December, and presentations will be the week after.",
        facts: [
          { label: "Team size", accept: ["4", "four"] },
          { label: "Topic", accept: ["renewable", "solar", "wind", "hydro"] },
          { label: "Report length", accept: ["10", "ten"] },
          { label: "Presentation length", accept: ["15", "fifteen"] },
          { label: "Due date", accept: ["5", "fifth", "december"] }
        ]
      },
      {
        id: "sc6", level: 2, topic: "Internships & jobs", title: "Internship call",
        script: "Hello, this is Rahul from the HR team. Thank you for your interest in the data analytics internship. It runs for eight weeks from the second of June, and the stipend is ten thousand rupees a month. The work location is Hyderabad, and you should report by nine thirty on the first day.",
        facts: [
          { label: "Caller name", accept: ["rahul"] },
          { label: "Role", accept: ["data analytics", "analytics"] },
          { label: "Length", accept: ["8", "eight"] },
          { label: "Start date", accept: ["2", "second", "june"] },
          { label: "Stipend", accept: ["10000", "10 000", "ten thousand", "10k"] },
          { label: "Location", accept: ["hyderabad"] },
          { label: "Report by", accept: ["9:30", "9.30", "nine thirty", "930"] }
        ]
      },
      {
        id: "sc7", level: 2, topic: "Campus & admin", title: "Seminar details",
        script: "Good morning. The department seminar on cyber security will be held on Friday in the main auditorium at two thirty in the afternoon. The speaker is Dr Menon from a visiting university. Registration is free, but you must register online before Wednesday noon.",
        facts: [
          { label: "Topic", accept: ["cyber security", "cybersecurity", "security"] },
          { label: "Day", accept: ["friday"] },
          { label: "Venue", accept: ["main auditorium", "auditorium"] },
          { label: "Time", accept: ["2:30", "2.30", "two thirty", "14:30"] },
          { label: "Speaker", accept: ["menon"] },
          { label: "Register before", accept: ["wednesday"] }
        ]
      },
      // hard
      {
        id: "sc8", level: 3, topic: "Internships & jobs", title: "Campus drive instructions",
        script: "Good evening everyone, placement cell here. The campus drive for the software company is on the twelfth of February, no, correction, the thirteenth. Registration closes on the tenth at five p.m. Eligible students need at least sixty percent in every semester and no pending backlogs. There will be an aptitude test first, then a technical interview. Report to the main block by eight thirty, in formal dress.",
        facts: [
          { label: "Drive date (corrected)", accept: ["13", "thirteenth"] },
          { label: "Registration closes", accept: ["10", "tenth"] },
          { label: "Minimum marks", accept: ["60", "sixty"] },
          { label: "Backlogs", accept: ["no backlog", "no pending", "backlog", "nil", "none"] },
          { label: "Selection rounds", accept: ["aptitude", "technical"] },
          { label: "Report by", accept: ["8:30", "8.30", "eight thirty", "830"] },
          { label: "Dress code", accept: ["formal"] }
        ]
      },
      {
        id: "sc9", level: 3, topic: "Projects & presentations", title: "Review schedule change",
        script: "Okay everyone, listen carefully, because the schedule has changed. The mini project review is now on Thursday, not Tuesday. Each team gets ten minutes to present. Slides must be sent to Professor Iyer by email before Wednesday evening, in PDF format only. Teams one to four will present in Lab three, and the rest will go to Lab five.",
        facts: [
          { label: "Review day (corrected)", accept: ["thursday"] },
          { label: "Time per team", accept: ["10", "ten"] },
          { label: "Send slides to", accept: ["iyer"] },
          { label: "Slide format", accept: ["pdf"] },
          { label: "Slides due before", accept: ["wednesday"] },
          { label: "Lab for teams 1 to 4", accept: ["lab three", "lab 3", "three", "3"] },
          { label: "Lab for the other teams", accept: ["lab five", "lab 5", "five", "5"] }
        ]
      }
    ]
  }
};

// Accent labels for speech voices, keyed by BCP-47 language tag.
window.ACCENTS = {
  "en-US": "American", "en-GB": "British", "en-AU": "Australian", "en-IE": "Irish",
  "en-NZ": "New Zealand", "en-CA": "Canadian", "en-ZA": "South African",
  "en-IN": "Indian", "en-PH": "Filipino", "en-SG": "Singaporean", "en-NG": "Nigerian",
  "en-KE": "Kenyan", "en-HK": "Hong Kong", "en-SCOTLAND": "Scottish"
};
