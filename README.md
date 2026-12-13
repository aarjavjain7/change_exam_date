# Soft Skills Petition (Vercel)

## Deploy (about 5 minutes)
1. Upload this folder to a new GitHub repo (or run `vercel` inside it).
2. In Vercel: **Add New > Project**, import the repo, click Deploy.
3. In the project, open **Storage** (or Marketplace) > add **Upstash Redis** (free plan) > connect it to this project. This adds the database keys automatically.
4. Open **Settings > Environment Variables** and add:
   - Name: `ADMIN_KEY`
   - Value: a long secret only you know (e.g. 16+ random characters)
5. **Redeploy** (Deployments > ... > Redeploy) so the new variables take effect.

## Using it
- Students open your Vercel link, fill the form, press Sign. Their name appears in the list within seconds (the page refreshes every 5 seconds).
- To get the list: type your ADMIN_KEY in the box next to **Download CSV** and press the button. Without the correct key, nothing downloads.

## Notes
- One signature per enrollment number (a repeat is rejected).
- There is no login, so identity is not verified. Compare the CSV against your class list before submitting.
- Never put the admin key in index.html. It lives only in Vercel's environment variables.
# EXAM_DATE_CHANGE
# EXAM_DATE_CHANGE
# change_exam_date
# change_exam_date
