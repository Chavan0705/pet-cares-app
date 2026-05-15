# PetCare - Pet Health & Vaccination Manager

A comprehensive web application for managing your pet's health, vaccinations, appointments, and medical records with AI-powered insights.

## Features

### Core Features
- **Pet Profile Management**: Create and manage detailed pet profiles with breed, age, weight, allergies, and notes
- **Vaccination Tracking**: Track vaccination schedules with due date alerts and history
- **Appointment Scheduler**: Schedule and manage veterinary appointments with reminders
- **Health Records**: Store and organize medical documents, test results, and health notes
- **Dashboard**: Overview of your pets, upcoming appointments, and vaccination status

### AI-Powered Features
- **Health Insights**: Get personalized health recommendations based on your pet's profile using AI
- **Symptom Analyzer**: Chat with AI about your pet's symptoms for informational guidance
- **Smart Recommendations**: Age, breed, and health-specific care suggestions

## Tech Stack

- **Frontend**: Next.js 16, React, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Node.js
- **Storage**: Browser localStorage (no backend database needed)
- **AI**: Vercel AI SDK with OpenAI models
- **UI Components**: shadcn/ui with custom theming

## Getting Started

### Installation

1. Clone the repository or download the code
2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
# or
pnpm build
pnpm start
```

## Usage

### Adding Your First Pet

1. Click "Add Pet" on the Pets page
2. Fill in pet details (name, type, breed, age, weight, etc.)
3. Add any known allergies
4. Save and view your pet profile

### Managing Vaccinations

1. Go to the Vaccinations page
2. Click "Add Vaccination"
3. Select your pet and enter vaccination details
4. Set the next due date to get reminders

### Scheduling Appointments

1. Navigate to Appointments
2. Click "Schedule Appointment"
3. Select appointment type (checkup, vaccination, dental, etc.)
4. Set date, time, and add notes
5. Save and track the appointment

### Recording Health Information

1. Go to Health Records
2. Click "Add Record"
3. Document test results, diagnoses, or treatments
4. Include veterinarian and clinic information
5. Add any notes for future reference

### Getting AI Health Insights

1. Visit the AI Insights page
2. Select your pet
3. View quick health tips specific to your pet
4. Click "Generate General Health Assessment" or ask custom questions

### Using the Symptom Analyzer

1. Go to Symptom Analyzer
2. Select your pet
3. Describe symptoms or health concerns
4. Chat with AI for informational guidance
5. **Important**: Always consult a veterinarian for proper diagnosis

## Data Storage

All data is stored in your browser's localStorage. This means:
- Your data persists between sessions
- No account or login required
- No data is sent to external servers (except for AI API calls)
- Data is only stored on this device

To backup your data, you can export your browser's localStorage manually.

## AI Features

The app uses the Vercel AI SDK with OpenAI models for:
- Personalized health recommendations
- Symptom analysis and guidance
- Pet-specific care suggestions

**Important Disclaimer**: These AI features are for informational purposes only and should not replace professional veterinary advice.

## Component Structure

```
/app
  /api
    /health-insights    - AI health assessment API
    /symptom-analyzer   - AI symptom analysis API
  layout.tsx           - Root layout
  page.tsx             - Main app page
  globals.css          - Global styles and design tokens

/components
  dashboard.tsx        - Main dashboard view
  navigation.tsx       - Sidebar navigation
  pets.tsx            - Pet management
  pet-form.tsx        - Pet profile form
  vaccinations.tsx    - Vaccination tracker
  vaccination-form.tsx - Vaccination form
  appointments.tsx    - Appointment manager
  appointment-form.tsx - Appointment form
  health-records.tsx  - Health records management
  health-record-form.tsx - Health record form
  ai-insights.tsx     - AI health insights
  symptom-analyzer.tsx - AI symptom analyzer

/lib
  types.ts            - TypeScript interfaces
  storage.ts          - localStorage utilities
  utils.ts            - Utility functions
```

## Design Features

- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Healthcare Theme**: Teal and blue primary colors conveying trust and care
- **Intuitive Navigation**: Sidebar navigation with clear sections
- **Status Indicators**: Visual alerts for overdue vaccinations and appointments
- **Color-Coded Records**: Type-specific colors for easy identification

## Future Enhancements

- Backend database integration (PostgreSQL, Supabase, etc.)
- User authentication and multi-device sync
- PDF export for health records
- Appointment reminders via email/SMS
- Photo storage for pet profiles
- IoT integration for pet health monitoring
- Mobile app versions

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Troubleshooting

### Data Not Saving
- Check if localStorage is enabled in your browser
- Try clearing browser cache and reloading

### AI Features Not Working
- Ensure you have internet connection
- Check browser console for errors
- Verify API endpoints are accessible

### Build Issues
- Clear `node_modules` and reinstall: `rm -rf node_modules && pnpm install`
- Clear Next.js cache: `rm -rf .next && pnpm build`

## License

This project is open source and available for personal and educational use.

## Support

For issues or questions, please check the troubleshooting section or refer to the component documentation in the codebase.

---

**Note**: This is a demo application. Always consult with a qualified veterinarian for your pet's medical care.
