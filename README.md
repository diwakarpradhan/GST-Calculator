# GST Calculator

A professional, modern GST Calculator web application built with React, Vite, and Tailwind CSS. This application allows users to calculate GST (Goods and Services Tax) with both exclusive and inclusive options, featuring multiple tax rates and a complete calculation history.

![GST Calculator](https://img.shields.io/badge/GST-Calculator-blue)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB)
![Vite](https://img.shields.io/badge/Vite-5.4.0-646CFF)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4.7-38B2AC)

## Features

- **GST Exclusive Calculation** - Add GST to the original amount
- **GST Inclusive Calculation** - Extract GST from the total amount
- **Multiple GST Rates** - Support for 5%, 12%, 18%, and 28% tax rates
- **Detailed Breakdown** - Shows original amount, GST amount, final amount, CGST, and SGST
- **Copy Results** - One-click copy to clipboard functionality
- **Calculation History** - Persistent history saved to Supabase database
- **Dark/Light Mode** - Toggle between themes with system preference detection
- **Mobile Responsive** - Fully responsive design for all screen sizes
- **Professional UI** - Modern, clean interface with smooth animations

## Tech Stack

- **Frontend**: React.js 18.3.1
- **Build Tool**: Vite 5.4.0
- **Styling**: Tailwind CSS 3.4.7
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Fonts**: Inter, Poppins (Google Fonts)

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup Steps

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd gst-calculator
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Start development server**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
```

## Project Structure

```
gst-calculator/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── GSTCalculator.jsx
│   │   ├── HistoryPanel.jsx
│   │   └── Footer.jsx
│   ├── lib/
│   │   └── supabase.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Features In Detail

### GST Exclusive Calculation
Enter the base amount and the calculator adds GST to calculate the final total. This is useful when you know the pre-tax price and need to find the final price.

### GST Inclusive Calculation
Enter the total amount (including GST) and the calculator extracts the base amount and GST component. This is useful when you know the final price and need to break it down.

### GST Rates
The application supports all standard Indian GST rates:
- **5%** - Essential items like food, medicine
- **12%** - Standard rate for various goods
- **18%** - Most goods and services
- **28%** - Luxury items like cars, tobacco

### CGST/SGST Breakdown
Every calculation shows the split between Central GST (CGST) and State GST (SGST), each being half of the total GST.

## Deployment Guide

### GitHub Upload

1. **Initialize Git repository**
```bash
git init
git add .
git commit -m "Initial commit: GST Calculator application"
```

2. **Create GitHub repository**
- Go to [github.com/new](https://github.com/new)
- Create a new repository named `gst-calculator`
- Don't initialize with README (we already have one)

3. **Push to GitHub**
```bash
git remote add origin https://github.com/YOUR_USERNAME/gst-calculator.git
git branch -M main
git push -u origin main
```

### Vercel Deployment

1. **Connect to Vercel**
- Go to [vercel.com](https://vercel.com)
- Sign up/Login with your GitHub account
- Click "New Project"
- Import your `gst-calculator` repository

2. **Configure Environment Variables**
In Vercel project settings, add environment variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

3. **Deploy**
- Vercel will automatically detect Vite
- Click "Deploy"
- Your app will be live at `https://gst-calculator.vercel.app`

### Alternative: Netlify Deployment

1. **Build the project**
```bash
npm run build
```

2. **Deploy to Netlify**
- Go to [netlify.com](https://netlify.com)
- Drag and drop the `dist` folder to deploy
- Or connect your GitHub for automatic deployments

## Supabase Setup

1. **Create Supabase Project**
- Go to [supabase.com](https://supabase.com)
- Create a new project
- Note down the project URL and anon key

2. **Create Table**
The application automatically creates the required table through migration. Alternatively, run this SQL in the Supabase SQL editor:

```sql
CREATE TABLE gst_calculations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  calculation_type TEXT NOT NULL,
  original_amount DECIMAL(15, 2) NOT NULL,
  gst_amount DECIMAL(15, 2) NOT NULL,
  final_amount DECIMAL(15, 2) NOT NULL,
  gst_rate INTEGER NOT NULL,
  cgst DECIMAL(15, 2) NOT NULL,
  sgst DECIMAL(15, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE gst_calculations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_insert_calculations" ON gst_calculations FOR INSERT WITH CHECK (true);
CREATE POLICY "allow_select_calculations" ON gst_calculations FOR SELECT USING (true);
CREATE POLICY "allow_delete_calculations" ON gst_calculations FOR DELETE USING (true);
```

## Portfolio Description

For adding to your portfolio:

> **GST Calculator** - A professional tax calculation web application built for the Indian market. Features include GST exclusive/inclusive calculations, multiple tax rates (5%, 12%, 18%, 28%), detailed CGST/SGST breakdown, calculation history persistence, dark/light mode, and a fully responsive modern UI. Built with React.js, Vite, Tailwind CSS, and Supabase.

**Technologies Used:**
- React.js (Frontend)
- Vite (Build Tool)
- Tailwind CSS (Styling)
- Supabase (Database & Backend)
- Lucide React (Icons)

**Key Features:**
- Real-time GST calculations
- Support for both exclusive and inclusive calculation modes
- Persistent calculation history
- Modern dark/light theme
- Mobile-first responsive design
- One-click copy results

## LinkedIn Post

Here's a suggested LinkedIn post:

---

Excited to share my latest project: a professional GST Calculator web application!

Built this as part of a trial task for Digital Heroes. The app features:

✅ GST Exclusive & Inclusive calculations
✅ All Indian GST rates (5%, 12%, 18%, 28%)
✅ Detailed CGST/SGST breakdown
✅ Calculation history with persistence
✅ Dark/Light mode toggle
✅ Fully responsive design

Tech Stack: React.js + Vite + Tailwind CSS + Supabase

Had a great time building this - focused on clean code, modern UI/UX, and smooth user experience.

Check it out: [Your Live URL]

Open to feedback and connections!

#WebDevelopment #ReactJS #TailwindCSS #FinancialTools #IndiaGST #Frontend #SideProject

---

## Credits

**Developed By:** Diwakar Pradhan
**Email:** your-email@example.com
**Built for:** [Digital Heroes](https://digitalheroesco.com)

## License

MIT License - Feel free to use this code for your own projects!

---

Thank you for checking out this project!
