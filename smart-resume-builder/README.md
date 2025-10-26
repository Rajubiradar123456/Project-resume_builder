# Smart Resume Builder with AI Suggestions

A modern, responsive resume builder with AI-powered suggestions for improving your resume content.

## Features

- **Interactive Resume Builder**: Easy-to-use forms for all resume sections
- **AI Suggestions**: Get intelligent recommendations using Google Gemini 2.0 Flash
- **PDF Export**: Download your resume as a professional PDF
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Real-time Preview**: See your resume as you build it
- **Multiple Templates**: Professional resume layouts
- **Data Persistence**: Save and edit multiple resumes

## 📸 Screenshots

View application screenshots and features demonstration in the [screenshots folder](./screenshots/).

## Tech Stack

### Frontend
- React.js 18
- Tailwind CSS
- React Icons
- jsPDF & html2canvas (PDF export)
- Axios (API calls)
- React Toastify (notifications)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Google Gemini AI integration
- CORS & Helmet (security)

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Google AI API key (Gemini free tier available)

### Installation

1. **Clone and setup the project:**
   ```bash
   cd smart-resume-builder
   ```

2. **Setup Backend:**
   ```bash
   cd server
   npm install
   ```

3. **Setup Frontend:**
   ```bash
   cd ../client
   npm install
   npx tailwindcss init -p
   ```

4. **Environment Configuration:**
   
   Update `server/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/resume-builder
   GOOGLE_API_KEY=your_actual_google_api_key
   NODE_ENV=development
   ```

5. **Start the application:**
   
   Terminal 1 (Backend):
   ```bash
   cd server
   npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd client
   npm start
   ```

6. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Usage Guide

### Building Your Resume

1. **Personal Information**: Fill in your basic details, contact info, and professional summary
2. **Experience**: Add your work history with detailed descriptions
3. **Education**: Include your educational background
4. **Skills**: List your technical and soft skills
5. **Projects**: Showcase your notable projects

### AI Suggestions

1. Complete a section of your resume
2. Save your resume
3. Go to "AI Suggestions" tab
4. Select the section you want to improve
5. Click "Get AI Suggestions"
6. Review and apply the recommendations

### PDF Export

1. Go to "Preview" tab
2. Review your resume layout
3. Click "Download PDF"
4. Your resume will be saved as a professional PDF

## API Endpoints

### Resume Management
- `GET /api/resumes` - Get all resumes
- `GET /api/resumes/:id` - Get specific resume
- `POST /api/resumes` - Create new resume
- `PUT /api/resumes/:id` - Update resume
- `DELETE /api/resumes/:id` - Delete resume

### AI Suggestions
- `POST /api/resumes/:id/suggestions` - Get AI suggestions for a section

## Responsive Design

The application is fully responsive with:
- Mobile-first design approach
- Flexible grid layouts
- Touch-friendly interfaces
- Optimized for all screen sizes

## Customization

### Adding New Templates
1. Create new template component in `client/src/components/templates/`
2. Add template option to resume schema
3. Update preview component to handle new template

### Extending AI Suggestions
1. Modify the prompt in `server/routes/resume.js`
2. Add new suggestion types
3. Enhance the suggestion application logic

## Deployment

### Frontend (Netlify/Vercel)
```bash
cd client
npm run build
# Deploy the build folder
```

### Backend (Heroku/Railway)
```bash
cd server
# Set environment variables
# Deploy to your preferred platform
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and questions:
1. Check the documentation
2. Review existing GitHub issues
3. Create a new issue with detailed information

---

**Note**: The Google API key is already configured. The AI suggestions will work with Google's Gemini 2.0 Flash model.