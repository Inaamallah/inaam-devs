/**
 * Sample knowledge for the live demos. Both businesses are FICTIONAL and are labelled as such in the UI.
 * The chatbot and knowledge-assistant demos answer only from these chunks (retrieval in lib/retrieve.ts).
 */

export type Chunk = { id: string; title: string; text: string };

export const supportBusiness = {
  name: "Brightside Dental Studio",
  note: "Fictional sample clinic",
  greeting:
    "Hi! I'm the Brightside Dental assistant. I can help with opening hours, treatments and prices, insurance, or booking an appointment. What do you need?",
  suggestions: ["Are you open on Saturday?", "How much is teeth whitening?", "I'd like to book a check-up", "Do you take Delta Dental?"],
};

export const supportKb: Chunk[] = [
  { id: "hours", title: "Opening hours", text: "Brightside Dental Studio is open Monday to Friday 9:00 to 18:00 and Saturday 9:00 to 13:00. Closed on Sundays and public holidays. Last appointment is 30 minutes before closing." },
  { id: "location", title: "Location and parking", text: "We are at 42 Harbour Street, Riverside. Free parking for patients behind the building. The nearest bus stop is Harbour Square, a 2-minute walk." },
  { id: "checkup", title: "Check-up and cleaning", text: "A routine check-up with scale and polish costs $95 and takes about 45 minutes. New patients get a full examination including X-rays for $140." },
  { id: "whitening", title: "Teeth whitening", text: "In-clinic teeth whitening costs $320 per session and takes about 90 minutes. Take-home whitening kits with custom trays cost $210. A check-up within the last 6 months is required before whitening." },
  { id: "emergency", title: "Emergencies", text: "For dental emergencies such as severe pain, swelling or a knocked-out tooth, call 555-0142. We keep same-day emergency slots every weekday morning. Outside opening hours, the message line gives the on-call dentist's number." },
  { id: "insurance", title: "Insurance", text: "We accept Delta Dental, Cigna and MetLife plans and submit claims for you. For other insurers you pay at the visit and we give you an itemised receipt to claim back." },
  { id: "booking", title: "Booking and cancellations", text: "Appointments can be booked through this chat, by phone on 555-0142, or online. Please give 24 hours' notice to cancel or reschedule. Late cancellations may be charged $40." },
  { id: "payment", title: "Payment", text: "We accept cards, Apple Pay and Google Pay. Treatments over $500 can be split into 3 interest-free monthly payments." },
  { id: "kids", title: "Children", text: "We see children from age 3. Children's check-ups cost $60. Parents can stay in the room during the appointment." },
  { id: "braces", title: "Orthodontics", text: "We offer clear aligners from $2,900 after a free 20-minute orthodontic consultation. We do not offer metal braces; we refer those patients to a partner orthodontist." },
];

export const handbookDoc = {
  name: "Northpeak Logistics: Employee Handbook",
  note: "Fictional sample document, 12 sections",
  suggestions: [
    "How many vacation days do I get?",
    "Can I work from home on Fridays?",
    "What's the policy on expensing a client dinner?",
    "Who do I tell if I'm sick?",
  ],
};

export const handbookKb: Chunk[] = [
  { id: "§1.2", title: "1.2 Working hours", text: "Standard working hours are 9:00 to 17:30, Monday to Friday, with a one-hour lunch break. Warehouse shifts follow the rota published every Thursday for the following week." },
  { id: "§2.1", title: "2.1 Annual leave", text: "Full-time employees receive 22 days of paid annual leave per year plus public holidays. Leave increases to 25 days after 3 years of service. Up to 5 unused days can be carried into the next year and must be used by 31 March." },
  { id: "§2.3", title: "2.3 Requesting leave", text: "Leave requests are submitted in the HR portal at least 2 weeks in advance for periods longer than 3 days. Your line manager approves or declines within 3 working days." },
  { id: "§2.5", title: "2.5 Sick leave", text: "If you are unwell, tell your line manager by phone or message before 9:30 on the first day of absence. Absences longer than 3 consecutive days require a doctor's note. Employees receive 10 days of fully paid sick leave per year." },
  { id: "§3.1", title: "3.1 Remote work", text: "Office-based staff may work remotely up to 2 days per week, agreed with their line manager. Fridays are a team office day for all office-based staff and remote work on Fridays requires director approval. Warehouse and driver roles are not eligible for remote work." },
  { id: "§3.2", title: "3.2 Equipment", text: "The company provides a laptop and headset to office-based staff. A one-off home office allowance of $300 is available after probation, claimed through expenses with receipts." },
  { id: "§4.1", title: "4.1 Expenses", text: "Business expenses are claimed in the finance portal within 30 days with an itemised receipt. Client meals are reimbursed up to $60 per person including tax and tip, and require the client's name and company on the claim. Alcohol is reimbursed only at client meals. Claims over $500 need director approval." },
  { id: "§4.3", title: "4.3 Travel", text: "Book travel through the company travel desk. Economy class for flights under 6 hours; premium economy for longer flights. Mileage in a personal car is paid at $0.58 per mile." },
  { id: "§5.1", title: "5.1 Probation", text: "New employees have a 3-month probation period with a review meeting at the end. Notice during probation is one week on either side." },
  { id: "§5.4", title: "5.4 Notice periods", text: "After probation, the notice period is one month for staff and three months for managers and above." },
  { id: "§6.2", title: "6.2 Health and safety", text: "Hi-vis vests and safety boots must be worn in all warehouse areas at all times. Report accidents and near misses within 24 hours using the incident form on the intranet." },
  { id: "§7.1", title: "7.1 Learning budget", text: "Each employee has an annual learning budget of $750 for courses, books or conferences related to their role, approved by their line manager." },
];

export const leadPresets = [
  {
    label: "Hot lead",
    text: "Hi, I'm Sarah, operations lead at Fernway Clinics (4 locations). Our front desk spends half the day answering the same booking and insurance questions by phone and WhatsApp. We'd like an AI assistant live before March. Budget is around $3-5k. Can we talk this week?",
  },
  {
    label: "Early research",
    text: "hey, just curious how much a chatbot costs? we're a small online shop, maybe something for later this year",
  },
  {
    label: "Vague enquiry",
    text: "Do you do AI?",
  },
];
