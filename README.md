# Tranquen - Workflow Automation Platform

A modern, visual workflow automation platform similar to n8n, built with Next.js, React Flow, and PostgreSQL.

## Features

- 🎨 **Visual Workflow Builder**: Drag-and-drop interface for creating workflows
- 🔧 **Node Types**: HTTP requests, delays, conditions, triggers, and more
- 🚀 **Real-time Execution**: Run workflows and monitor execution in real-time
- 🔐 **Authentication**: JWT-based user authentication
- 💾 **Data Persistence**: PostgreSQL database with Drizzle ORM
- 🎯 **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Workflow Engine**: React Flow
- **Backend**: Next.js API routes
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT with bcryptjs

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tranquen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Update the `.env.local` file with your configuration:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/tranquen"
   JWT_SECRET="your-super-secret-jwt-key-here"
   NEXTAUTH_SECRET="your-nextauth-secret"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   # Generate database migrations
   npm run db:generate
   
   # Run migrations
   npm run db:migrate
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
tranquen/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── layout/           # Layout components
│   ├── ui/               # shadcn/ui components
│   └── workflow/         # Workflow-specific components
├── lib/                  # Utility libraries
│   ├── db/               # Database configuration
│   ├── workflow/         # Workflow engine
│   ├── auth.ts           # Authentication utilities
│   ├── api.ts            # API utilities
│   └── utils.ts          # General utilities
├── types/                # TypeScript type definitions
└── drizzle/              # Database migrations
```

## Available Node Types

### 1. Trigger Node
- **Manual Trigger**: Start workflow manually
- **Webhook Trigger**: Receive HTTP requests
- **Schedule Trigger**: Run on a schedule (cron)

### 2. HTTP Node
- **Methods**: GET, POST, PUT, DELETE
- **Headers**: Custom HTTP headers
- **Body**: JSON request body
- **URL**: Endpoint URL with variable substitution

### 3. Delay Node
- **Duration**: Configurable delay time
- **Units**: Seconds, minutes, hours

### 4. Condition Node
- **Logic**: If/else branching
- **Variables**: Access workflow data
- **Outputs**: True/false paths

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Workflows
- `GET /api/workflows` - List user workflows
- `POST /api/workflows` - Create new workflow
- `GET /api/workflows/[id]` - Get workflow details
- `PUT /api/workflows/[id]` - Update workflow
- `DELETE /api/workflows/[id]` - Delete workflow
- `POST /api/workflows/[id]/execute` - Execute workflow

## Development

### Database Commands
```bash
# Generate migrations after schema changes
npm run db:generate

# Apply migrations
npm run db:migrate

# Open database studio
npm run db:studio
```

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by [n8n](https://n8n.io/) workflow automation platform
- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Workflow visualization with [React Flow](https://reactflow.dev/)
- Database management with [Drizzle ORM](https://orm.drizzle.team/)
