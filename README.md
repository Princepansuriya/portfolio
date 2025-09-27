# Prince Pansuriya - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion, showcasing Prince Pansuriya's expertise as an AWS Certified Solutions Architect and Cloud Engineer.

## 🌟 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Optimized for desktop, tablet, and mobile devices
- **Performance**: Built with Next.js for optimal performance and SEO
- **Animations**: Smooth animations and micro-interactions using Framer Motion
- **Contact Form**: Functional contact form with email integration
- **SEO Optimized**: Meta tags and structured data for better search visibility

## 🚀 Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd prince-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Add your profile image**
   - Place your profile photo as `profile.jpg` in the `/public/images/` folder
   - Recommended size: 400x400px or higher, square aspect ratio

4. **Add your resume**
   - Place your resume as `resume.pdf` in the `/public/` folder

5. **Configure email (optional)**
   - Copy `.env.local` and configure your SMTP settings
   - For Gmail, enable 2-factor authentication and use an app password

6. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

7. **Open your browser**
   - Navigate to `http://localhost:3000`

## 📁 Project Structure

```
├── components/          # React components
│   ├── About.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   ├── Education.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   └── Skills.tsx
├── pages/
│   ├── api/
│   │   └── contact.ts   # Contact form API endpoint
│   └── _app.tsx
├── public/
│   ├── images/
│   │   └── profile.jpg  # Your profile photo (add this)
│   └── resume.pdf       # Your resume (add this)
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── lib/
    └── utils.ts
```

## 🎨 Customization

### Personal Information
The portfolio is pre-configured with Prince Pansuriya's information. To customize:

1. **Hero Section** (`components/Hero.tsx`)
   - Update name, title, and description
   - Modify social media links

2. **About Section** (`components/About.tsx`)
   - Update biography and personal details
   - Modify contact information

3. **Experience Section** (`components/Experience.tsx`)
   - Update work experience entries
   - Modify job descriptions and achievements

4. **Skills Section** (`components/Skills.tsx`)
   - Update skill categories and proficiency levels
   - Modify skill descriptions

5. **Education Section** (`components/Education.tsx`)
   - Update educational background
   - Modify degrees and institutions

6. **Certifications Section** (`components/Certifications.tsx`)
   - Update certifications and achievements
   - Modify languages and proficiency levels

### Styling
- Colors can be modified in `tailwind.config.ts`
- Global styles are in `app/globals.css`
- Component-specific styles use Tailwind CSS classes

### SEO
Update meta tags in `app/layout.tsx`:
- Title, description, keywords
- Open Graph tags
- Twitter card information

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Connect your GitHub repository
   - Configure environment variables (for contact form)
   - Deploy automatically

3. **Configure Custom Domain** (Optional)
   - Add your custom domain in Vercel dashboard
   - Update DNS records as instructed

### Other Platforms

The portfolio can also be deployed to:
- **Netlify**: Drag and drop the `dist` folder after running `npm run build`
- **GitHub Pages**: Configure GitHub Actions for automatic deployment
- **AWS S3 + CloudFront**: For enterprise-grade hosting

## 📧 Contact Form Setup

To enable the contact form:

1. **Gmail Setup** (Recommended)
   - Enable 2-factor authentication
   - Generate an app password
   - Update `.env.local` with your credentials

2. **Alternative Email Services**
   - SendGrid, Mailgun, or other SMTP services
   - Update SMTP configuration in `.env.local`

3. **Environment Variables**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

## 🛠️ Technologies Used

- **Framework**: Next.js 13+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Email**: Nodemailer
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙋‍♂️ Support

If you need help with setup or customization:

- **Email**: princepansuriya966@gmail.com
- **LinkedIn**: [Prince Pansuriya](https://linkedin.com/in/prince-pansuriya-167564221)
- **YouTube**: [NextShift Tech](https://youtube.com/@nextshifttech?si=1oJHwDOaQ_L2pnBQ)

---

**Note**: Remember to replace `profile.jpg` and `resume.pdf` with your own files before deployment!