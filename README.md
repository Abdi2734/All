# BuildingHub - Tenant Portal & Admin Dashboard

A modern, clean tenant portal and real-time admin dashboard for building management. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

### Admin Dashboard
- **Real-time monitoring** - Dashboard updates every 5 seconds to show latest stats
- **Comprehensive analytics** - View total tenants, revenue, occupancy rates, and payment status
- **Payment tracking** - Monitor all payments, pending amounts, and overdue notices
- **Tenant management** - View all tenant information, lease details, and contact info
- **Interactive tables** - Sortable, filterable tables for tenants and payments
- **Visual alerts** - Immediate notifications for overdue payments

### Tenant Portal
- **Clean, modern interface** - User-friendly design focused on tenant experience
- **Payment history** - View all past and upcoming payments
- **Lease information** - Access lease details, dates, and unit information
- **Personal dashboard** - Quick overview of rent, payment status, and important dates
- **Document access** - View and download lease agreements and building documents
- **Stripe integration ready** - Prepared for easy Stripe payment integration

### Authentication
- **Login page** - Toggle between Admin and Tenant login
- **Demo mode** - Easy demo access with any credentials
- **Role-based routing** - Automatic redirect based on user type

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date handling**: date-fns
- **UI Components**: Custom components built with Tailwind

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd All
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── admin/          # Admin dashboard page
│   ├── tenant/         # Tenant portal page
│   ├── login/          # Authentication page
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Landing page
│   └── globals.css     # Global styles
├── components/
│   ├── ui/             # Reusable UI components
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Button.tsx
│   └── dashboard/      # Dashboard-specific components
│       ├── StatsCard.tsx
│       ├── PaymentsTable.tsx
│       └── TenantsTable.tsx
├── lib/
│   └── data.ts         # Mock data and utilities
├── types/
│   └── index.ts        # TypeScript type definitions
└── public/             # Static assets
```

## Available Pages

- `/` - Landing page with feature overview
- `/login` - Authentication page (toggle between admin/tenant)
- `/admin` - Admin dashboard with real-time monitoring
- `/tenant` - Tenant portal with personal information

## Mock Data

The application uses mock data for demonstration:
- 6 sample tenants
- 8 sample payment records
- Real-time dashboard stats calculations

## Stripe Integration (Coming Soon)

The payment buttons are ready for Stripe integration. To integrate:

1. Install Stripe SDK
```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

2. Add Stripe publishable key to environment variables
3. Implement payment processing in the tenant portal
4. Add webhook handlers for payment confirmations

## Customization

### Colors
Edit `tailwind.config.ts` to customize the primary color scheme:
```typescript
primary: {
  50: '#f0f9ff',
  // ... other shades
  900: '#0c4a6e',
}
```

### Mock Data
Edit `lib/data.ts` to customize sample tenants and payments.

## Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Other Platforms
```bash
npm run build
npm start
```

## Real-time Features

The admin dashboard includes real-time monitoring:
- Dashboard stats update every 5 seconds
- Visual timestamp shows last update time
- Automatically refreshes payment and tenant data

## Future Enhancements

- [ ] Stripe payment integration
- [ ] Backend API with database
- [ ] User authentication with JWT
- [ ] Email notifications for overdue payments
- [ ] Maintenance request system
- [ ] Document upload/management
- [ ] Mobile app version
- [ ] Multi-building support

## License

MIT

## Support

For questions or issues, please open an issue on GitHub.
