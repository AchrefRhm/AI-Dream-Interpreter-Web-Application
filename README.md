# Dream Interpreter

A beautiful, AI-powered web application that helps you unlock the mysteries of your subconscious mind by analyzing and interpreting your dreams.

![Dream Interpreter](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![React](https://img.shields.io/badge/React-18.3.1-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178c6)
![Supabase](https://img.shields.io/badge/Supabase-Latest-3ecf8e)

## Features

### Core Functionality
- **Dream Recording**: Capture your dreams with detailed descriptions, dates, and intensity levels
- **AI Symbol Extraction**: Automatically identifies meaningful symbols from your dream descriptions
- **Psychological Interpretation**: Generates comprehensive interpretations based on psychological theories
- **Emotion Detection**: Analyzes and identifies emotions present in your dreams
- **Pattern Recognition**: Discovers recurring themes and symbols across multiple dreams

### Visualizations
- **Dream Timeline**: View all your dreams in a beautiful chronological timeline
- **Mood Visualization**: Track your emotional patterns over time with dynamic charts
- **Symbol Mapping**: Interactive visual representation of dream symbols with categories
- **Pattern Analysis**: Insights into recurring symbols and psychological themes

### User Experience
- **Beautiful UI**: Calm, artistic design with smooth animations and transitions
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Secure Authentication**: Email/password authentication powered by Supabase
- **Real-time Updates**: Instant synchronization across all devices
- **Dark Theme**: Easy on the eyes with a stunning gradient background

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works great)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dream-interpreter
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run database migrations:

The database schema will be automatically set up when you first run the application. The schema includes:
- `dreams`: Stores dream entries
- `dream_symbols`: Extracted symbols from dreams
- `dream_interpretations`: AI-generated interpretations
- `dream_patterns`: Recurring patterns and themes

5. Start the development server:
```bash
npm run dev
```

6. Open your browser and navigate to `http://localhost:5173`

## Usage

### Recording a Dream

1. Sign up or log in to your account
2. Navigate to the "New Dream" tab
3. Optionally add a title for your dream
4. Select the date when you had the dream
5. Write a detailed description of your dream
6. Set the intensity level (1-10)
7. Click "Interpret Dream"

The AI will automatically:
- Extract significant symbols
- Identify emotions
- Generate a psychological interpretation
- Provide personalized suggestions

### Viewing Your Dreams

- **Timeline Tab**: Browse all your dreams in chronological order
- Click "View Interpretation" to see the full analysis
- Expand dream cards to see symbols, themes, and suggestions

### Analyzing Patterns

- **Analysis Tab**: View mood trends and pattern statistics
- Track your average mood over time
- See your most frequent dream symbols
- Identify psychological themes

### Exploring Symbols

- **Symbols Tab**: Interactive visualization of all your dream symbols
- Filter by category (nature, animals, people, objects, etc.)
- See symbol frequency and significance
- Hover for detailed information

## Architecture

### Project Structure

```
dream-interpreter/
├── src/
│   ├── components/         # React components
│   │   ├── Auth.tsx       # Authentication UI
│   │   ├── Dashboard.tsx  # Main dashboard
│   │   ├── DreamInput.tsx # Dream entry form
│   │   ├── DreamCard.tsx  # Dream display card
│   │   ├── DreamTimeline.tsx # Timeline view
│   │   ├── MoodVisualization.tsx # Mood charts
│   │   ├── PatternAnalysis.tsx # Pattern insights
│   │   └── SymbolMapping.tsx # Symbol visualization
│   ├── contexts/          # React contexts
│   │   └── AuthContext.tsx # Authentication state
│   ├── lib/              # Utilities
│   │   └── supabase.ts   # Supabase client
│   ├── services/         # Business logic
│   │   └── dreamInterpreter.ts # AI interpretation engine
│   ├── types/            # TypeScript types
│   │   └── database.ts   # Database types
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── .env                  # Environment variables
├── package.json          # Dependencies
└── README.md            # This file
```

### Database Schema

#### Dreams Table
- Stores dream entries with descriptions, dates, mood scores, and intensity
- Each dream belongs to a user (foreign key to auth.users)

#### Dream Symbols Table
- Extracted symbols from dreams
- Categories: nature, animal, person, object, action, transformation, etc.
- Significance rating (1-10)

#### Dream Interpretations Table
- AI-generated interpretations
- Psychological themes array
- Detected emotions array
- Personalized suggestions

#### Dream Patterns Table
- Recurring patterns across multiple dreams
- Frequency tracking
- Related symbols

### AI Interpretation Engine

The dream interpreter uses a sophisticated algorithm that:

1. **Symbol Extraction**: Scans dream descriptions for 30+ predefined symbols
2. **Emotion Detection**: Identifies 8 core emotions using keyword matching
3. **Theme Identification**: Maps symbols to 8 psychological themes
4. **Mood Calculation**: Computes mood score based on emotional content
5. **Interpretation Generation**: Creates human-readable interpretations
6. **Suggestion System**: Provides actionable recommendations

## Security

- **Row Level Security (RLS)**: All database tables have RLS policies enabled
- Users can only access their own data
- Authentication required for all operations
- Secure password hashing via Supabase Auth
- Environment variables for sensitive data

## Performance

- **Lazy Loading**: Components load on demand
- **Optimized Queries**: Efficient database queries with proper indexing
- **Caching**: Browser caching for static assets
- **Responsive Images**: Optimized image loading
- **Code Splitting**: Vite automatically splits code for faster loading

## Customization

### Adding New Symbols

Edit `src/services/dreamInterpreter.ts` and add to the `symbolDatabase`:

```typescript
newSymbol: {
  category: 'your_category',
  meaning: 'Symbol interpretation',
  significance: 7
}
```

### Changing Colors

The color scheme uses Tailwind CSS. Modify `tailwind.config.js` or use Tailwind's color utilities in components.

### Adding New Features

1. Create new components in `src/components/`
2. Add database tables if needed via Supabase migrations
3. Update types in `src/types/database.ts`
4. Implement business logic in `src/services/`

## Deployment

### Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Netlify

1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables
5. Deploy

### Other Platforms

Build the project:
```bash
npm run build
```

The `dist` folder contains the production build ready to be deployed to any static hosting service.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

This means you are free to:
- Use the software for any purpose
- Modify the software
- Distribute the software
- Use the software privately
- Use the software commercially

## Credits

**Created by Achref Rhouma**

Special thanks to:
- The React team for an amazing framework
- Supabase for the excellent backend platform
- Tailwind CSS for the beautiful utility classes
- The Lucide team for the icon library

## Support

If you find this project helpful, please give it a star on GitHub!

For issues, questions, or suggestions, please open an issue on GitHub.

## Roadmap

Future enhancements planned:
- [ ] Dream sharing with friends
- [ ] Export dreams to PDF
- [ ] Voice recording for dreams
- [ ] Advanced AI using OpenAI GPT
- [ ] Dream journal prompts
- [ ] Community dream dictionary
- [ ] Mobile app (React Native)
- [ ] Dream categories and tags
- [ ] Search and filter functionality
- [ ] Data export and import

## Acknowledgments

This project draws inspiration from:
- Carl Jung's analytical psychology
- Sigmund Freud's dream interpretation theories
- Modern cognitive neuroscience research
- The collective wisdom of dream analysts worldwide

---

Made with by Achref Rhouma
