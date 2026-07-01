# PolicyPilot AI - Enterprise Knowledge Platform

A premium, enterprise-grade frontend for an AI-powered knowledge management platform built with Next.js 15, TypeScript, and modern UI technologies.

## 🚀 Features

- **Modern Landing Page** - Animated hero section with gradient backgrounds, feature showcases, and pricing cards
- **Authentication** - Professional login and registration pages with password strength indicators
- **Dashboard** - Comprehensive dashboard with metrics, quick actions, and recent activity
- **Chat Interface** - AI-powered chat with conversation history, streaming responses, and source citations
- **Document Management** - Drag-and-drop upload, grid/list views, and document status tracking
- **Analytics** - Interactive charts using Recharts for query metrics, document types, and latency analysis
- **AI Agents** - Agent cards for search, summarization, comparison, and report generation
- **Settings** - Profile management, security settings, API keys, appearance, and notifications

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **State Management**: Zustand
- **Charts**: Recharts
- **Theming**: next-themes
- **Notifications**: Sonner
- **File Upload**: React Dropzone

## 📦 Installation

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

## 🎨 Design System

### Color Palette

- **Primary**: #2563EB (Blue)
- **Secondary**: #3B82F6 (Light Blue)
- **Accent**: #06B6D4 (Cyan)
- **Background**: #09090B (Dark) / #FFFFFF (Light)
- **Card**: #18181B (Dark) / #FFFFFF (Light)
- **Border**: #27272A (Dark) / #E4E4E7 (Light)
- **Text Primary**: #FAFAFA (Dark) / #09090B (Light)
- **Text Secondary**: #A1A1AA (Dark) / #71717A (Light)

### Typography

- **Font**: Inter
- **Headings**: Bold, large sizes
- **Body**: Regular, readable sizes
- **Spacing**: 8px grid system

### Components

- **Rounded Corners**: 12px-18px
- **Shadows**: Soft, subtle
- **Glass Effects**: Backdrop blur, transparency
- **Animations**: Smooth transitions, micro-interactions

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── agents/
│   │   │   ├── analytics/
│   │   │   ├── chat/
│   │   │   ├── documents/
│   │   │   ├── settings/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── login/
│   │   ├── register/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── navbar.tsx
│   │   │   └── sidebar.tsx
│   │   ├── theme-provider.tsx
│   │   ├── theme-toggle.tsx
│   │   └── ui/
│   └── lib/
│       └── utils.ts
├── public/
└── package.json
```

## 🌟 Key Features

### Landing Page
- Animated gradient background with floating blobs
- Feature cards with hover effects
- Pricing tiers with popular plan highlight
- Responsive design for all screen sizes

### Dashboard
- Collapsible sidebar with smooth animations
- Real-time search functionality
- Notification system with dropdown
- Theme toggle (dark/light mode)

### Chat Interface
- Conversation history sidebar
- Typing indicators
- Suggested prompts
- File attachment support
- Source citations with document references

### Document Management
- Drag-and-drop file upload
- Grid and list view toggles
- Document status badges (Indexed, Processing, Failed)
- File type icons (PDF, DOCX, XLSX, PPTX)

### Analytics
- Daily query trends chart
- Document type distribution pie chart
- Response latency breakdown
- Top documents by queries

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root of the project:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://qeavnzzkwstfxahshnfc.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# API
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**Important:** 
- Get your Supabase credentials from the Supabase dashboard → Project Settings → API
- Never commit the `SUPABASE_SERVICE_ROLE_KEY` to version control
- The anon key is safe to use in client-side code with Row Level Security enabled

### Tailwind Configuration

The project uses a custom design system defined in `globals.css` with CSS variables for theming.

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Accessibility

- Keyboard navigation support
- ARIA labels on interactive elements
- Focus states for all interactive components
- Screen reader friendly structure
- High contrast ratios (WCAG AA compliant)

## 🚀 Deployment

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## 📧 Contact

For questions or support, please contact the development team.
