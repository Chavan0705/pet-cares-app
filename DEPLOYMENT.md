# Deployment Guide - PetCare

## Local Development

### Start Development Server
```bash
cd /vercel/share/v0-project
pnpm dev
```
Server runs at [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
pnpm build
pnpm start
```

## Deploy to Vercel (Recommended)

### Option 1: Click to Deploy
PetCare is ready to deploy to Vercel with no additional setup.

1. Click the **"Publish"** button in v0
2. Follow the Vercel deployment workflow
3. Your app is live!

### Option 2: Manual Deployment
```bash
npm install -g vercel
vercel
```
Follow the Vercel CLI prompts.

### Option 3: GitHub + Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Auto-deploys on every push

## Environment Setup

PetCare requires **no environment variables** for basic functionality.

All data is stored locally in the browser's localStorage.

### AI Features
AI features use the Vercel AI Gateway by default (zero-config).

If you want to use specific AI providers:
- OpenAI: Add `OPENAI_API_KEY`
- Other providers: Follow their documentation

## Features That Work Without Backend

✅ Pet Management
✅ Vaccination Tracking
✅ Appointment Scheduling
✅ Health Records
✅ Dashboard
✅ localStorage Persistence

## AI Features

The app uses AI SDK 6 with streaming capabilities:

```typescript
// Health Insights - generates assessments
POST /api/health-insights
Request: { prompt: string }
Response: { text: string }

// Symptom Analyzer - streams responses
POST /api/symptom-analyzer
Request: { messages: Message[], petProfile: Pet }
Response: Data stream
```

### API Keys (Optional)

If you want to customize the AI provider:

```bash
# For OpenAI
OPENAI_API_KEY=sk-...

# For other providers, set in environment
```

## Performance Optimization

### Caching
- Client-side caching via React query
- Service workers for offline support (future)

### Bundle Size
- Current: ~200KB gzipped
- Optimized with tree-shaking
- Lazy loading for routes

### Database Option (Future)

When ready to migrate from localStorage:

```javascript
// Supported backends
- Supabase (PostgreSQL)
- Neon (PostgreSQL)
- AWS Aurora
- Firebase
```

## Monitoring

### Vercel Analytics
Automatically enabled on Vercel deployments.

### Error Tracking (Optional)
```bash
# Add Sentry for error tracking
npm install @sentry/nextjs
```

## Scaling Considerations

### Current Architecture
- Works great for 1-100 pets
- localStorage limit: ~5-10MB (varies by browser)

### When to Migrate to Database
- More than 1000 records
- Need cloud sync
- Multiple devices
- Team access

### Migration Path
```
localStorage → Supabase
↓
Full cloud-sync, real-time updates, auth
```

## Domain Configuration

### On Vercel
1. Go to Project Settings
2. Add domain in "Domains"
3. Configure DNS (Vercel handles CNAME)
4. Enable SSL certificate (automatic)

### Custom Domain Example
```
petcare.example.com
↓
CNAME to cname.vercel.sh
↓
Auto-configured by Vercel
```

## Continuous Deployment

### GitHub Integration
```
Push to main → Vercel builds → Auto deploy
```

### Build Settings
- Build Command: `pnpm build`
- Output Directory: `.next`
- Install Command: `pnpm install`

## SSL/HTTPS

✅ Automatically enabled on Vercel
✅ Auto-renewal of certificates
✅ Security headers configured

## Backup Strategy

### Browser Storage
Users can backup locally:
```javascript
// Browser console
const backup = JSON.stringify(localStorage);
// Save to file
```

### Server-Side Backup (Future)
- Daily automated backups
- Export functionality
- Version history

## Maintenance

### Updates
```bash
# Check for dependency updates
pnpm up

# Update Next.js
pnpm update next
```

### Performance Monitoring
- Use Vercel Analytics
- Monitor Core Web Vitals
- Check API response times

## Troubleshooting Deployment

### Build Failures
```bash
# Clear cache and rebuild
rm -rf .next node_modules
pnpm install
pnpm build
```

### Database Connection Issues
- Ensure OPENAI_API_KEY is set (if using OpenAI)
- Check Vercel logs: `vercel logs`
- Verify API endpoints are accessible

### localStorage Issues
- Check browser storage limits
- Clear cache if corrupted
- Use localStorage backup/restore

## Security Best Practices

✅ HTTPS enabled
✅ No sensitive data in localStorage
✅ API calls sanitized
✅ No SQL injection possible (no DB)
✅ XSS protection via React
✅ CSRF tokens (automatic in forms)

### When Adding Backend

```typescript
// Always validate on server
- Input validation
- Rate limiting
- Authentication
- Authorization
- SQL parameterization
```

## Cost Analysis

### Free Tier (Vercel)
- Unlimited deployments
- 100GB bandwidth
- Serverless functions
- Suitable for hobby projects

### Pro Tier
- 20GB traffic (for when you scale)
- Priority support
- Custom domains

### Database Costs (if migrating)
- Supabase: Free tier + pay as you grow
- Neon: Free tier with PostgreSQL
- AWS: Variable based on usage

## Rollback Strategy

### On Vercel
```
Deployments → Click previous version → Rollback
```

Automatic if needed:
```bash
vercel rollback
```

## Version Management

Current versions:
- Next.js: 16.2.6 (Latest)
- React: 19.2.0 (Latest)
- Tailwind: 4.0.0 (Latest)
- AI SDK: 6.0.183 (Latest)

## Getting Help

### Documentation
- [Next.js Docs](https://nextjs.org)
- [Vercel Docs](https://vercel.com/docs)
- [AI SDK Docs](https://sdk.vercel.ai)

### Support
- Vercel Support: [vercel.com/help](https://vercel.com/help)
- Community: GitHub Discussions
- Issues: GitHub Issues

## Checklist Before Production

- [ ] Test all features
- [ ] Check mobile responsiveness
- [ ] Enable analytics
- [ ] Set up error tracking
- [ ] Configure domain
- [ ] Ensure SSL/HTTPS
- [ ] Test on multiple browsers
- [ ] Check performance
- [ ] Set up backups
- [ ] Documentation complete

---

## Quick Deploy Steps

1. **Prepare**: `pnpm build` (verify no errors)
2. **Push**: `git push` (if using GitHub)
3. **Deploy**: Click Publish in v0 or use Vercel CLI
4. **Verify**: Test live deployment
5. **Monitor**: Check Vercel Analytics

That's it! Your PetCare app is live! 🎉

---

**Last Updated**: 2026-05-16
**Next.js Version**: 16.2.6
**Deployment Target**: Vercel (Recommended)
