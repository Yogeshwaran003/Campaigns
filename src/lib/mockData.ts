export interface Campaign {
  id: string;
  name: string;
  subject: string;
  status: "draft" | "scheduled" | "sending" | "sent" | "paused";
  recipients: number;
  sentAt?: string;
  scheduledAt?: string;
  openRate?: number;
  clickRate?: number;
  template: string;
}

export interface Contact {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  status: "subscribed" | "unsubscribed" | "bounced";
  tags: string[];
  joinedAt: string;
  lastEngagement?: string;
}

export interface Template {
  id: string;
  name: string;
  thumbnail: string;
  category: "newsletter" | "promotional" | "welcome" | "abandoned-cart";
  createdAt: string;
  isDefault: boolean;
}

export const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "Summer Sale Newsletter",
    subject: "🌞 Summer Sale - Up to 50% Off!",
    status: "sent",
    recipients: 12500,
    sentAt: "2024-01-15T10:00:00Z",
    openRate: 24.5,
    clickRate: 3.2,
    template: "Summer Sale Template"
  },
  {
    id: "2", 
    name: "Welcome Series - Part 1",
    subject: "Welcome to our community! 🎉",
    status: "scheduled",
    recipients: 1200,
    scheduledAt: "2024-01-20T09:00:00Z",
    template: "Welcome Template"
  },
  {
    id: "3",
    name: "Product Announcement",
    subject: "Introducing our latest innovation",
    status: "draft",
    recipients: 8900,
    template: "Product Announcement"
  },
  {
    id: "4",
    name: "Weekly Newsletter #47",
    subject: "This week in tech: AI breakthroughs",
    status: "sending",
    recipients: 15600,
    template: "Newsletter Template"
  }
];

export const mockContacts: Contact[] = [
  {
    id: "1",
    email: "john.doe@example.com",
    firstName: "John",
    lastName: "Doe",
    status: "subscribed",
    tags: ["VIP", "Newsletter"],
    joinedAt: "2024-01-01T00:00:00Z",
    lastEngagement: "2024-01-15T14:30:00Z"
  },
  {
    id: "2",
    email: "jane.smith@example.com", 
    firstName: "Jane",
    lastName: "Smith",
    status: "subscribed",
    tags: ["Newsletter", "Promotions"],
    joinedAt: "2024-01-03T00:00:00Z",
    lastEngagement: "2024-01-16T09:15:00Z"
  },
  {
    id: "3",
    email: "mike.wilson@example.com",
    firstName: "Mike", 
    lastName: "Wilson",
    status: "unsubscribed",
    tags: ["Newsletter"],
    joinedAt: "2023-12-15T00:00:00Z",
    lastEngagement: "2024-01-10T16:45:00Z"
  }
];

export const mockTemplates: Template[] = [
  {
    id: "1",
    name: "Modern Newsletter",
    thumbnail: "/api/placeholder/300/200",
    category: "newsletter",
    createdAt: "2024-01-01T00:00:00Z",
    isDefault: true
  },
  {
    id: "2",
    name: "Welcome Series",
    thumbnail: "/api/placeholder/300/200", 
    category: "welcome",
    createdAt: "2024-01-01T00:00:00Z",
    isDefault: true
  },
  {
    id: "3",
    name: "Sales Promotion",
    thumbnail: "/api/placeholder/300/200",
    category: "promotional", 
    createdAt: "2024-01-01T00:00:00Z",
    isDefault: false
  }
];

export const mockAnalytics = {
  overview: {
    totalCampaigns: 156,
    totalContacts: 25340,
    avgOpenRate: 22.8,
    avgClickRate: 3.4
  },
  campaignPerformance: [
    { name: "Jan", sent: 12400, opened: 2800, clicked: 420 },
    { name: "Feb", sent: 13900, opened: 3200, clicked: 480 },
    { name: "Mar", sent: 15200, opened: 3500, clicked: 520 },
    { name: "Apr", sent: 14800, opened: 3300, clicked: 490 },
    { name: "May", sent: 16100, opened: 3700, clicked: 580 },
    { name: "Jun", sent: 17200, opened: 4100, clicked: 630 }
  ],
  topCampaigns: [
    { name: "Summer Sale", openRate: 45.2, clickRate: 8.1 },
    { name: "Product Launch", openRate: 38.7, clickRate: 6.4 },
    { name: "Weekly Newsletter", openRate: 32.1, clickRate: 4.2 },
    { name: "Welcome Series", openRate: 28.9, clickRate: 3.8 }
  ]
};