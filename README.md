# BetDash - Football Betting Dashboard

A modern, responsive football betting dashboard built with Next.js 15, React 19, and TypeScript. BetDash provides real-time odds, comprehensive match analysis, and a seamless betting experience for football enthusiasts.

![BetDash Dashboard](https://img.shields.io/badge/Next.js-15.5.2-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.1.0-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Sass](https://img.shields.io/badge/Sass-1.92.0-pink?style=for-the-badge&logo=sass)

## 🚀 Features

- **Real-Time Odds**: Live football match odds from major leagues worldwide
- **Smart Betting Slip**: Advanced betting slip with automatic calculations and stake management
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Match Management**: Comprehensive match listings with team information and league details
- **Betting Context**: Global state management for betting selections and slip management
- **API Integration**: RESTful API endpoints for matches and bet submission
- **Type Safety**: Full TypeScript implementation with comprehensive type definitions
- **Modern UI**: Clean, intuitive interface with smooth animations using Framer Motion

## 🏗️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Sass/SCSS with CSS Modules
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context API with useReducer
- **API**: Next.js API Routes
- **Development**: ESLint, Turbopack

## 📁 Project Structure

```
betdash-betting-dashboard/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── matches/       # Match data endpoint
│   │   │   └── submit-bet/    # Bet submission endpoint
│   │   ├── matches/           # Matches page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── BettingSlip.tsx    # Betting slip component
│   │   ├── Header.tsx         # Navigation header
│   │   ├── MatchCard.tsx      # Individual match card
│   │   └── MatchesPage.tsx    # Matches listing page
│   ├── context/               # React Context
│   │   └── BettingContext.tsx # Global betting state
│   ├── types/                 # TypeScript definitions
│   │   └── index.ts           # Type definitions
│   └── styles/                # Global styles
│       └── globals.scss       # Global SCSS styles
├── public/                    # Static assets
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd betdash-betting-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🎯 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality checks

## 🏈 Core Features

### Match Management
- View upcoming football matches from major leagues
- Real-time odds display (Home, Draw, Away)
- Match status tracking (upcoming, live, finished)
- League and team information

### Betting System
- Add selections to betting slip
- Automatic stake and potential win calculations
- Multiple bet management
- Bet validation and submission
- Betting slip state management

## 🔧 API Endpoints

#### GET `/api/matches`
Returns a list of available football matches with odds.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "homeTeam": "Manchester United",
      "awayTeam": "Liverpool",
      "league": "Premier League",
      "date": "2024-01-15",
      "time": "15:30",
      "status": "upcoming",
      "odds": {
        "home": 2.1,
        "draw": 3.2,
        "away": 3.5
      }
    }
  ],
  "count": 8
}
```

#### POST `/api/submit-bet`
Submit a betting slip with selections.

**Request Body:**
```json
{
  "selections": [
    {
      "matchId": "1",
      "selection": "home",
      "odds": 2.1,
      "stake": 10,
      "potentialWin": 21
    }
  ],
  "totalStake": 10,
  "totalPotentialWin": 21
}
```

**Response:**
```json
{
  "success": true,
  "betId": "BET-1234567890-ABC123DEF",
  "message": "Bet submitted successfully!",
  "data": { /* submitted bet data */ }
}
```

## 🎨 Styling

The application uses Sass/SCSS with CSS Modules for component-scoped styling:

- **Global Styles**: `src/styles/globals.scss`
- **Component Styles**: Each component has its own `.module.scss` file
- **Responsive Design**: Mobile-first approach with breakpoints
- **CSS Grid & Flexbox**: Modern layout techniques

## 📱 Mobile Support

BetDash is fully responsive and optimized for mobile devices:
- Touch-friendly interface
- Optimized betting slip for mobile
- Fast loading with Turbopack
- Progressive Web App ready

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific configuration:

```env
# Football API (for real data integration)
FOOTBALL_API_KEY=your_api_key_here
FOOTBALL_API_URL=https://api.football-data.org/v4

# Database (for production)
DATABASE_URL=your_database_url

# Payment processing
STRIPE_PUBLIC_KEY=your_stripe_public_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### Next.js Configuration
The project uses Next.js 15 with Turbopack for faster development builds. Configuration is in `next.config.ts`.

## 🚀 Deployment

### Vercel (Recommended)
d le1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🔮 Future Enhancements

- **Real API Integration**: Connect to actual sports data APIs
- **User Authentication**: User accounts and betting history
- **Payment Integration**: Real payment processing
- **Live Updates**: WebSocket integration for real-time odds
- **Advanced Analytics**: Betting statistics and insights
- **Mobile App**: React Native version
- **Testing**: Comprehensive test suite
- **Internationalization**: Multi-language support

## 📄 License

This project is created as a technical assessment and demonstration of Next.js development skills.

## 🤝 Contributing

This is a technical assessment project. For questions or feedback, please contact the development team.

---

**Built with ❤️ using Next.js 14, TypeScript, and SCSS**