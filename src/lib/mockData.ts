// Mock data for Lucy MVP — will be replaced with Supabase later

export type TaskStatus = "open" | "done" | "skipped" | "not_applicable";
export type TimeHorizon = "right_now" | "this_week" | "this_month" | "later";

export interface Task {
  id: string;
  title: string;
  summary: string;
  timeHorizon: TimeHorizon;
  status: TaskStatus;
  whyItMatters: string;
  whatYouNeed: string[];
  whatToDo: string[];
  commonConfusion: string;
  getHelpIf: string;
  notes: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  description: string;
  gathered: boolean;
  notes: string;
}

export interface IntakeData {
  relationship: string;
  responsibility: string;
  timing: string;
  funeralHandled: string;
  hasWill: string;
  isExecutor: string;
  state: string;
}

export const defaultIntake: IntakeData = {
  relationship: "",
  responsibility: "",
  timing: "",
  funeralHandled: "",
  hasWill: "",
  isExecutor: "",
  state: "",
};

export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Order death certificates",
    summary: "You'll need certified copies for banks, insurance, and government agencies.",
    timeHorizon: "right_now",
    status: "open",
    whyItMatters:
      "Almost every institution—banks, insurance companies, Social Security, the DMV—will require a certified copy of the death certificate. You'll need more than you think.",
    whatYouNeed: [
      "Funeral home contact information",
      "Deceased's full legal name",
      "Your mailing address",
      "Payment method (usually $10–25 per copy)",
    ],
    whatToDo: [
      "Call or visit the funeral home and ask how to order certified copies.",
      "Order at least 10–15 copies. You'll use them faster than you expect.",
      "Keep them in a safe, accessible place—you'll be pulling them out constantly.",
    ],
    commonConfusion:
      "Photocopies and printouts do not work. Institutions require certified copies with a raised seal or security features.",
    getHelpIf:
      "You're getting conflicting information from agencies, or the funeral home is unresponsive about ordering copies.",
    notes: "",
  },
  {
    id: "2",
    title: "Notify employer and HR",
    summary: "Contact their workplace to handle final pay, benefits, and life insurance.",
    timeHorizon: "right_now",
    status: "open",
    whyItMatters:
      "The employer may owe final wages, unused PTO, or have life insurance, retirement benefits, or stock options that need to be claimed.",
    whatYouNeed: [
      "Employer name and HR phone number",
      "Employee ID (if known)",
      "Death certificate (they'll likely ask for one)",
    ],
    whatToDo: [
      "Call the employer's HR department and let them know.",
      "Ask about final paycheck, unused vacation or PTO payout.",
      "Ask about employer-provided life insurance, pension, or 401(k) beneficiary process.",
      "Ask if there's a group benefits coordinator who can help you file claims.",
    ],
    commonConfusion:
      "Many people don't realize the employer may have life insurance the deceased never mentioned. Always ask.",
    getHelpIf: "The employer is unresponsive, or there's a dispute about owed wages or benefits.",
    notes: "",
  },
  {
    id: "3",
    title: "Find the will",
    summary: "Locate the will to understand their wishes and who's responsible for what.",
    timeHorizon: "right_now",
    status: "open",
    whyItMatters:
      "The will names the executor, outlines how assets should be distributed, and may include specific funeral or burial wishes. Without it, the state decides.",
    whatYouNeed: [
      "Access to their home, safe, or filing cabinet",
      "Contact info for their attorney (if they had one)",
    ],
    whatToDo: [
      "Check their home: desk, filing cabinet, safe, bedroom closet.",
      "Contact their attorney—many people leave the original with their lawyer.",
      "Check for a safe deposit box at their bank (you may need legal access).",
      "If you can't find one, don't panic—there's a legal process for that.",
    ],
    commonConfusion:
      "A will doesn't avoid probate. It guides it. If there's no will, the estate goes through intestacy laws, which vary by state.",
    getHelpIf:
      "You can't find the will, there are multiple versions, or family members disagree about its validity.",
    notes: "",
  },
  {
    id: "4",
    title: "Handle funeral or memorial logistics",
    summary: "Make or confirm arrangements if this hasn't been handled yet.",
    timeHorizon: "right_now",
    status: "open",
    whyItMatters:
      "This is often the first major decision and it's time-sensitive. Whether it's a formal service, cremation, or something personal, there are practical steps to take.",
    whatYouNeed: [
      "Deceased's wishes (if known)",
      "Family input on type of service",
      "Budget range",
      "Funeral home contact",
    ],
    whatToDo: [
      "If pre-planned, contact the funeral home on file.",
      "If not, research local funeral homes and compare pricing.",
      "Decide on burial vs. cremation vs. other arrangements.",
      "Coordinate with family on date, location, and any religious or cultural requirements.",
    ],
    commonConfusion:
      "Funeral homes are required by law to give you an itemized price list. You don't have to accept a package deal.",
    getHelpIf: "Family members disagree about arrangements, or costs are exceeding what's available.",
    notes: "",
  },
  {
    id: "5",
    title: "Notify Social Security",
    summary: "Report the death and find out about survivor benefits.",
    timeHorizon: "this_week",
    status: "open",
    whyItMatters:
      "Social Security needs to be notified to stop benefit payments and to process any survivor benefits (spouse, dependents, or lump-sum death benefit).",
    whatYouNeed: [
      "Deceased's Social Security number",
      "Death certificate",
      "Your relationship to the deceased",
    ],
    whatToDo: [
      "Call Social Security at 1-800-772-1213 (TTY 1-800-325-0778).",
      "The funeral home may report the death for you—confirm whether they did.",
      "Ask about the $255 lump-sum death benefit for eligible spouses or children.",
      "Ask about ongoing survivor benefits if applicable.",
    ],
    commonConfusion:
      "You cannot report a death to Social Security online. It must be done by phone or in person.",
    getHelpIf:
      "You're unsure whether the deceased was receiving benefits, or you think you may qualify for survivor benefits.",
    notes: "",
  },
  {
    id: "6",
    title: "Notify insurance companies",
    summary: "File life insurance claims and update policies where the deceased was covered.",
    timeHorizon: "this_week",
    status: "open",
    whyItMatters:
      "Life insurance payouts can take weeks to process, so filing early matters. You also need to update any policies where the deceased was the policyholder (auto, home, health).",
    whatYouNeed: [
      "Policy numbers (check mail, email, filing cabinets)",
      "Death certificate",
      "Beneficiary identification",
    ],
    whatToDo: [
      "Locate all insurance policies: life, auto, home, health, umbrella.",
      "Call each company and ask about the claims process.",
      "File life insurance claims as soon as possible.",
      "Update or cancel policies where the deceased was the named insured.",
    ],
    commonConfusion:
      "Check for policies you might not know about—employer-provided life insurance, credit card insurance, mortgage protection.",
    getHelpIf: "A claim is denied, or you can't locate policy information.",
    notes: "",
  },
  {
    id: "7",
    title: "Contact the bank",
    summary: "Notify their bank and figure out account access.",
    timeHorizon: "this_week",
    status: "open",
    whyItMatters:
      "Banks may freeze accounts once they learn of a death. Acting early helps ensure bills get paid and you understand what's in the accounts.",
    whatYouNeed: [
      "Bank name and branch",
      "Account numbers (if known)",
      "Death certificate",
      "Proof of your authority (executor letters or joint account documentation)",
    ],
    whatToDo: [
      "Visit the bank in person with a death certificate.",
      "Ask about all accounts: checking, savings, CDs, safe deposit boxes.",
      "If you're the executor, bring your letters testamentary.",
      "Ask about automatic payments coming out of the accounts.",
    ],
    commonConfusion:
      "Joint accounts work differently than individual accounts. Joint accounts typically pass to the surviving owner automatically.",
    getHelpIf: "The bank won't give you access and you believe you're entitled to it.",
    notes: "",
  },
  {
    id: "8",
    title: "Cancel subscriptions and memberships",
    summary: "Stop recurring charges on their accounts.",
    timeHorizon: "this_month",
    status: "open",
    whyItMatters:
      "Recurring charges will keep hitting their accounts or credit cards. Catching these early saves money and headaches.",
    whatYouNeed: [
      "Access to their email (look for subscription receipts)",
      "Access to their bank/credit card statements",
      "List of known subscriptions",
    ],
    whatToDo: [
      "Review bank and credit card statements for recurring charges.",
      "Check their email for subscription confirmations.",
      "Cancel streaming services, gym memberships, magazines, software, etc.",
      "Some services may issue partial refunds—always ask.",
    ],
    commonConfusion:
      "Don't close their email account too early—you'll need it to find and cancel subscriptions, and some services send confirmation emails.",
    getHelpIf: "A company won't cancel without the account holder present, or charges keep appearing after cancellation.",
    notes: "",
  },
  {
    id: "9",
    title: "Handle utilities and housing",
    summary: "Transfer, cancel, or update utility accounts and address housing.",
    timeHorizon: "this_month",
    status: "open",
    whyItMatters:
      "Utilities need to stay on if someone else is living there, or be cancelled if the home will be vacated. Either way, the account holder information needs updating.",
    whatYouNeed: [
      "Utility company contact info (electric, gas, water, internet, phone)",
      "Account numbers",
      "Death certificate",
    ],
    whatToDo: [
      "Call each utility provider to notify them.",
      "Transfer accounts to a surviving household member if applicable.",
      "If vacating, schedule disconnection dates.",
      "Forward their mail through USPS.",
    ],
    commonConfusion:
      "Don't rush to cancel everything—if the home needs to be maintained for sale or estate settlement, keep essential utilities on.",
    getHelpIf: "There's a lease in the deceased's name, or you're unsure about mortgage obligations.",
    notes: "",
  },
  {
    id: "10",
    title: "Handle digital accounts and passwords",
    summary: "Secure and manage their online presence.",
    timeHorizon: "later",
    status: "open",
    whyItMatters:
      "Digital accounts can be vulnerable to fraud and identity theft. Some platforms also have legacy or memorialization options.",
    whatYouNeed: [
      "Access to their devices or password manager",
      "Death certificate for some platforms",
      "List of known online accounts",
    ],
    whatToDo: [
      "Check for a password manager on their phone or computer.",
      "Secure important accounts: email, banking, social media.",
      "Memorialize or delete social media profiles (Facebook, Instagram, etc.).",
      "Cancel or transfer domain names, cloud storage, and digital purchases.",
    ],
    commonConfusion:
      "Most digital content (ebooks, music, etc.) is licensed, not owned. It typically can't be transferred.",
    getHelpIf: "You can't access critical accounts and need legal help obtaining access.",
    notes: "",
  },
  {
    id: "11",
    title: "Understand probate basics",
    summary: "Learn whether probate applies and what it means for you.",
    timeHorizon: "later",
    status: "open",
    whyItMatters:
      "Probate is the legal process of settling the estate. Not all assets go through probate, and the process varies significantly by state.",
    whatYouNeed: [
      "The will (if one exists)",
      "List of assets and debts",
      "State-specific probate information",
    ],
    whatToDo: [
      "Determine if the estate needs formal probate (this depends on size and state law).",
      "If needed, file the will with the local probate court.",
      "Consider consulting a probate attorney for estates with real property, debts, or disputes.",
      "Understand that probate can take months to over a year.",
    ],
    commonConfusion:
      "Probate doesn't mean someone did something wrong. It's a normal legal process. Many small estates can use simplified procedures.",
    getHelpIf: "The estate is large, there are disputes among heirs, or there's no will.",
    notes: "",
  },
];

export const mockDocuments: DocumentItem[] = [
  {
    id: "d1",
    name: "Death certificates (certified copies)",
    description: "You'll need 10–15 certified copies for banks, insurance, government agencies, and more.",
    gathered: false,
    notes: "",
  },
  {
    id: "d2",
    name: "Photo ID of the deceased",
    description: "Driver's license, passport, or state ID.",
    gathered: false,
    notes: "",
  },
  {
    id: "d3",
    name: "Will or trust documents",
    description: "The original will, any amendments, or trust documents.",
    gathered: false,
    notes: "",
  },
  {
    id: "d4",
    name: "Social Security number",
    description: "Needed for government notifications and benefits claims.",
    gathered: false,
    notes: "",
  },
  {
    id: "d5",
    name: "Insurance policies",
    description: "Life, auto, home, health—any policies in their name.",
    gathered: false,
    notes: "",
  },
  {
    id: "d6",
    name: "Bank and financial account info",
    description: "Account numbers, bank names, investment accounts, retirement accounts.",
    gathered: false,
    notes: "",
  },
  {
    id: "d7",
    name: "Property deeds or mortgage documents",
    description: "For any real estate they owned.",
    gathered: false,
    notes: "",
  },
  {
    id: "d8",
    name: "Recent tax returns",
    description: "Last 2–3 years of federal and state returns.",
    gathered: false,
    notes: "",
  },
  {
    id: "d9",
    name: "Vehicle titles and registration",
    description: "For any cars, boats, or vehicles in their name.",
    gathered: false,
    notes: "",
  },
  {
    id: "d10",
    name: "Login credentials or password manager access",
    description: "Email, banking, social media, subscriptions.",
    gathered: false,
    notes: "",
  },
];

export const timeHorizonLabels: Record<TimeHorizon, string> = {
  right_now: "Right now",
  this_week: "This week",
  this_month: "This month",
  later: "Later",
};
