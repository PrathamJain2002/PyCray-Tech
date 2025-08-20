# Event Manager

A modern event management application built with Next.js, TypeScript, and TailwindCSS, featuring a monorepo structure powered by Turborepo.

## 🚀 Features

- **Event Management**: Add, view, and delete events
- **Persistent Storage**: Events are saved to localStorage automatically
- **Search Functionality**: Filter events by name in real-time
- **Responsive Design**: Mobile-friendly interface with TailwindCSS
- **Type Safety**: Full TypeScript support
- **Modern Architecture**: Built with Next.js 15 and App Router

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Package Manager**: pnpm
- **Monorepo**: Turborepo
- **State Management**: React useState
- **Form Handling**: Controlled inputs
- **Data Persistence**: localStorage

## 📁 Project Structure

```
pycray-event-manager/
├── apps/
│   ├── web/                    # Main Next.js application
│   │   └── app/
│   │       ├── page.tsx        # Home page with navigation
│   │       ├── events/
│   │       │   └── page.tsx    # Events management page
│   │       ├── layout.tsx      # App layout
│   │       └── globals.css     # Global styles
│   └── docs/                   # Documentation app
├── packages/                    # Shared packages
│   ├── eslint-config/          # ESLint configuration
│   ├── typescript-config/      # TypeScript configuration
│   └── ui/                     # Shared UI components
├── pnpm-workspace.yaml         # Workspace configuration
├── turbo.json                  # Turborepo configuration
└── pnpm-lock.yaml             # Package lock file
```

## 🚀 How to Run

### Prerequisites

- Node.js 18 or higher
- pnpm 9.0.0 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pycray-event-manager
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📍 Page Paths

- **Home Page**: `/` - Welcome page with navigation to events
- **Events Page**: `/events` - Full event management functionality

## 🎯 Functionality

### Home Page (`/`)
- Welcome message
- Navigation button to events page
- Feature overview

### Events Page (`/events`)
- **Add Events**: Form with Event Name and Date fields
- **View Events**: List of all events with delete functionality
- **Search Events**: Real-time search by event name
- **Persistent Storage**: Events saved to localStorage automatically

## 📱 Features

### Event Management
- ✅ Add new events (Name + Date)
- ✅ View all events in a clean list
- ✅ Delete events individually
- ✅ Date formatting in DD-MM-YYYY format

### Search & Filter
- ✅ Real-time search by event name
- ✅ Case-insensitive search
- ✅ Search result count display
- ✅ Clear search functionality

### Data Persistence
- ✅ Automatic localStorage saving
- ✅ Data survives page refreshes
- ✅ Data persists across browser sessions
- ✅ Error handling for corrupted data

## 🎨 UI/UX Features

- **Responsive Design**: Works on all screen sizes
- **Modern Interface**: Clean, professional appearance
- **Interactive Elements**: Hover effects and smooth transitions
- **Accessibility**: Proper labels and semantic HTML
- **Mobile-Friendly**: Optimized for mobile devices

## 🔧 Development

### Available Scripts

```bash
# Development
pnpm dev          # Start development server

# Build
pnpm build        # Build all apps and packages

# Linting
pnpm lint         # Lint all apps and packages

# Type checking
pnpm check-types  # Check TypeScript types
```

### Monorepo Commands

```bash
# Run commands across all workspaces
pnpm run dev      # Start all apps in development mode
pnpm run build    # Build all apps and packages
pnpm run lint     # Lint all workspaces
```

## 📝 Notes & Assumptions

### Technical Assumptions
- **Browser Support**: Modern browsers with localStorage support
- **Data Format**: Events stored as JSON in localStorage
- **State Management**: Local component state (useState) for simplicity
- **Form Validation**: Basic HTML5 validation (required fields)
- **Error Handling**: Graceful fallbacks for localStorage issues

### User Experience Assumptions
- **Event Names**: Text input for event names
- **Date Format**: HTML date input (YYYY-MM-DD) with display formatting (DD-MM-YYYY)
- **Search**: Real-time filtering as user types
- **Persistence**: Users expect data to be saved automatically

### Development Assumptions
- **Development Environment**: Local development with hot reload
- **Package Manager**: pnpm for workspace management
- **Code Quality**: ESLint and TypeScript for code quality
- **Styling**: TailwindCSS for utility-first styling approach

## 🚀 Deployment

### Build for Production
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:
1. Check the existing issues
2. Create a new issue with detailed information
3. Include steps to reproduce the problem

---

**Built with ❤️ using Next.js, TypeScript, and TailwindCSS**
