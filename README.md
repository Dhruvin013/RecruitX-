# RecruitX - Automated Recruitment Platform

> **Founded by Dhruvin Patel, Alin Prajapati, Vishva Patel, and Akshat Ghiwala**

RecruitX is a comprehensive recruitment SaaS platform that automates candidate filtering through technical assessments and intelligent algorithms, transforming 120+ applicants into the perfect top 3 hires.

## 🚀 Features

### For Students (Interns)
- **Dashboard**: Complete profile tracking with circular progress indicator
- **Skills Heatmap**: Visual representation of technical proficiency across multiple domains
- **Active Challenges**: Browse and participate in coding assessments
- **Code Editor**: Real-time code editor with syntax highlighting and test case execution
- **Progress Tracking**: Notifications for shortlist status and mock interview invites

### For Interviewers (HR)
- **Campaign Management**: Create and manage technical challenges
- **Automated Filtering**: Logic-gate system that auto-disqualifies below-threshold candidates
- **Shortlist View**: Ranking system based on proficiency scores and time-taken metrics
- **Candidate Review**: Detailed code review interface with scoring breakdowns

### For Admins
- **System Analytics**: High-level KPIs (total students, active assessments, conversion rates)
- **User Management**: Verify university cohorts and interviewer credentials
- **Audit Logs**: Complete trail of all assessment scores and system activities
- **Insights Dashboard**: Real-time platform usage and performance metrics

## 🎯 The "120-to-3" Funnel

RecruitX implements a specialized sorting algorithm:

1. **Input**: Large student pool (120+ candidates)
2. **Step 1**: Automated coding task evaluation
3. **Step 2**: Algorithmic scoring:
   - **50%** Code Correctness (Proficiency)
   - **30%** Time/Space Complexity (Efficiency)
   - **20%** Submission Speed
4. **Step 3**: Auto-trigger mock interview invites for **Top 10%**
5. **Output**: Final **Top 3** candidates highlighted for hiring

## 🎨 Design System

### SaaS Lite Theme
- **Background**: `#F8FAFC` - Clean & Lite
- **Primary Action**: `#3B82F6` - Electric Blue
- **Secondary Text**: `#64748B` - Decent Grey
- **Success State**: `#10B981` - Trustworthy Green

### UI Principles
- **High-density information** with generous whitespace
- **Card-based layouts** for dashboard metrics
- **Minimalist aesthetic** with vibrant accents
- **Responsive design** across all devices

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Inter (Google Fonts)
- **State**: React Context API

## 📦 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Access the Platform

- **Landing Page**: http://localhost:3000
- **Student Dashboard**: http://localhost:3000/student
- **Interviewer Dashboard**: http://localhost:3000/interviewer
- **Admin Console**: http://localhost:3000/admin

## 📊 Scalability

The platform is architected to handle:
- **1000+** simultaneous code submissions
- **Real-time** scoring and ranking updates
- **Automated** notification systems
- **Concurrent** multi-campaign management

## 🔒 Security & Compliance

- Role-based access control (RBAC)
- Audit logging for all critical actions
- University verification system
- Secure code execution sandbox

## 📝 Project Structure

```
RecruitX/
├── app/
│   ├── student/          # Student portal
│   ├── interviewer/      # Interviewer dashboard
│   ├── admin/            # Admin console
│   └── layout.tsx        # Root layout
├── components/
│   ├── student/          # Student components
│   ├── interviewer/      # Interviewer components
│   ├── admin/            # Admin components
│   ├── CodeEditor.tsx    # Code editor
│   └── Footer.tsx        # Footer with credits
├── lib/
│   ├── algorithms/       # Scoring algorithms
│   │   └── scoringEngine.ts
│   └── utils.ts          # Helper functions
└── tailwind.config.ts    # Theme configuration
```

## 🎯 Core Algorithm

The scoring engine (`lib/algorithms/scoringEngine.ts`) implements:

```typescript
// Weighted scoring formula
TotalScore = (Proficiency × 0.5) + (Efficiency × 0.3) + (Time × 0.2)

// Auto-shortlisting logic
if (rank <= 3) status = "top3"
else if (rank <= top10%) status = "top10" → trigger interview
else if (totalScore < 60%) status = "disqualified"
```

## 🚀 Future Enhancements

- Real backend integration (PostgreSQL + Prisma)
- Third-party code compilation APIs (Judge0/Piston)
- Video interview scheduling
- AI-powered code review
- Analytics dashboards with charts
- Mobile applications

## 📄 License

ISC License

---

**Built with ❤️ by Dhruvin Patel, Alin Prajapati, Vishva Patel, and Akshat Ghiwala**
