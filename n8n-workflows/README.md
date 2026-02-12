# ProtoLaunch n8n Workflows

Automated workflow configurations for the ProtoLaunch client acquisition system. These workflows power the entire pipeline from lead intake through prototype generation, follow-up sequences, and outbound prospecting.

---

## Architecture Overview

```
Lead Form (Next.js)
      |
      v
[01 Lead Intake] ──> Google Sheets (CRM) ──> Slack #new-leads
      |                                            |
      v                                     (Team approves)
[Confirmation Email]                              |
                                                  v
                                    [02 Prototype Generation]
                                          |
                                    ┌─────┼─────┐
                                    v     v     v
                               Vercel  Sheets  Slack #prototypes
                               Deploy  Update
                                    |
                                    v
                            [Prospect Email with Prototype Link]
                                    |
                                    v
                            [03 Follow-Up Sequence]
                              (Runs every 12h)
                                    |
                              ┌─────┼─────┐
                              v     v     v
                           Day 2  Day 5  Day 7
                           Email  Email  Email

[04 Crunchbase Prospecting] ──> AI Scoring ──> Google Sheets
        (Weekly)                                     |
                                                     v
                                              Slack #prospecting
```

---

## Workflow Files

| File | Description | Trigger |
|------|-------------|---------|
| `01-lead-intake-workflow.json` | Receives leads from the Next.js form, validates, enriches, notifies, and stores | Webhook (POST) |
| `02-prototype-generation-workflow.json` | Generates AI-powered prototypes and deploys to Vercel | Webhook or Manual |
| `03-follow-up-sequence-workflow.json` | Automated 3-stage email follow-up sequence | Schedule (every 12 hours) |
| `04-crunchbase-prospecting-workflow.json` | Weekly outbound prospecting via Crunchbase API | Schedule (weekly, Monday 9AM) |

---

## How to Import Workflows into n8n

### Option 1: Via n8n UI

1. Open your n8n instance (e.g., `http://localhost:5678` or your cloud URL)
2. Click the **hamburger menu** (three lines) in the top-left
3. Select **Import from File**
4. Choose the `.json` file for the workflow you want to import
5. Click **Save** to save the imported workflow
6. Repeat for each workflow file

### Option 2: Via n8n CLI

```bash
# If using n8n CLI
n8n import:workflow --input=01-lead-intake-workflow.json
n8n import:workflow --input=02-prototype-generation-workflow.json
n8n import:workflow --input=03-follow-up-sequence-workflow.json
n8n import:workflow --input=04-crunchbase-prospecting-workflow.json
```

### Option 3: Via n8n API

```bash
# Import via API (replace with your n8n instance URL and API key)
curl -X POST "https://your-n8n-instance.com/api/v1/workflows" \
  -H "X-N8N-API-KEY: your-api-key" \
  -H "Content-Type: application/json" \
  -d @01-lead-intake-workflow.json
```

---

## Required Credentials

You must configure the following credentials in n8n before activating the workflows. Go to **Settings > Credentials** in n8n to set these up.

### 1. Slack API

- **Credential Type:** Slack API
- **Required for:** Workflows 01, 02, 03, 04
- **Setup:**
  1. Go to [api.slack.com/apps](https://api.slack.com/apps) and create a new app
  2. Add OAuth scopes: `chat:write`, `chat:write.public`, `channels:read`
  3. Install the app to your workspace
  4. Copy the Bot User OAuth Token
  5. In n8n, create a Slack API credential with the token
- **Slack Channels Needed:**
  - `#new-leads` - New lead notifications (Workflow 01)
  - `#prototypes` - Prototype deployment notifications (Workflow 02)
  - `#follow-ups` - Follow-up sequence activity (Workflow 03)
  - `#prospecting` - Weekly prospect reports (Workflow 04)

### 2. SendGrid / SMTP

- **Credential Type:** SMTP
- **Required for:** Workflows 01, 02, 03
- **Setup with SendGrid:**
  1. Sign up at [sendgrid.com](https://sendgrid.com)
  2. Create an API key with "Mail Send" permissions
  3. In n8n, create an SMTP credential:
     - **Host:** `smtp.sendgrid.net`
     - **Port:** `587`
     - **User:** `apikey`
     - **Password:** Your SendGrid API key
     - **SSL/TLS:** `STARTTLS`
- **Sender Domain:** Verify `protolaunch.com` (or your domain) in SendGrid

### 3. OpenAI API

- **Credential Type:** OpenAI API
- **Required for:** Workflows 02, 04
- **Setup:**
  1. Get an API key from [platform.openai.com](https://platform.openai.com)
  2. In n8n, create an OpenAI API credential with your key
  3. Ensure you have access to `gpt-4o` (Workflow 02) and `gpt-4o-mini` (Workflow 04)
- **Estimated Usage:**
  - Workflow 02: ~$0.10-0.30 per prototype generation (gpt-4o)
  - Workflow 04: ~$0.01-0.05 per prospect scored (gpt-4o-mini)

### 4. Vercel API Token

- **Credential Type:** Header Auth
- **Required for:** Workflow 02
- **Setup:**
  1. Go to [vercel.com/account/tokens](https://vercel.com/account/tokens)
  2. Create a new token with "Full Access" scope
  3. In n8n, create an HTTP Header Auth credential:
     - **Header Name:** `Authorization`
     - **Header Value:** `Bearer your-vercel-token`

### 5. Google Sheets OAuth2

- **Credential Type:** Google Sheets OAuth2 API
- **Required for:** Workflows 01, 02, 03, 04
- **Setup:**
  1. Go to [Google Cloud Console](https://console.cloud.google.com/)
  2. Create a project and enable the Google Sheets API
  3. Create OAuth2 credentials (Web Application type)
  4. Add the n8n OAuth redirect URL: `https://your-n8n-instance.com/rest/oauth2-credential/callback`
  5. In n8n, create a Google Sheets OAuth2 credential and authorize
- **Google Sheet Structure:**
  - Create a Google Sheet with two tabs: `Leads` and `Prospects`
  - **Leads tab columns:** lead_id, name, email, company, website, idea, budget, timeline, source, status, website_status, website_title, created_at, prototype_url, prototype_sent_at, call_booked, follow_up_count, last_follow_up_at, last_follow_up_type, project_brief
  - **Prospects tab columns:** prospect_id, company_name, description, categories, location, website, linkedin, contact_email, employees, last_funding_type, last_funding_date, total_funding_usd, investors, crunchbase_url, ai_score, ai_priority, ai_reasoning, ai_outreach_angle, ai_estimated_need, outreach_status, added_at

### 6. Crunchbase API

- **Credential Type:** Header Auth
- **Required for:** Workflow 04
- **Setup:**
  1. Sign up for [Crunchbase API access](https://data.crunchbase.com/docs/using-the-api)
  2. Get your API key (requires a paid plan for the Organizations Search endpoint)
  3. In n8n, create an HTTP Header Auth credential:
     - **Header Name:** `X-cb-user-key`
     - **Header Value:** Your Crunchbase API key

---

## Environment Variables

Set these in your n8n environment (`.env` file or environment configuration):

```env
# n8n Configuration
N8N_HOST=your-n8n-domain.com
N8N_PORT=5678
N8N_PROTOCOL=https
WEBHOOK_URL=https://your-n8n-domain.com

# Execution Settings
EXECUTIONS_TIMEOUT=300
EXECUTIONS_TIMEOUT_MAX=600

# Optional: Error notification email
N8N_EMAIL_MODE=smtp
N8N_SMTP_HOST=smtp.sendgrid.net
N8N_SMTP_PORT=587
N8N_SMTP_USER=apikey
N8N_SMTP_PASS=your-sendgrid-api-key
N8N_SMTP_SENDER=n8n@protolaunch.com
```

---

## Webhook URLs to Configure in Next.js

After importing and activating the workflows, n8n will generate webhook URLs. Configure these in your Next.js application:

### Lead Intake Webhook (Workflow 01)

```
POST https://your-n8n-domain.com/webhook/lead-intake
```

**Request Body:**
```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "company": "Acme Corp",
  "website": "acmecorp.com",
  "idea": "An AI-powered project management tool for remote teams...",
  "budget": "$10k-25k",
  "timeline": "2-3 months",
  "source": "website"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "lead_id": "PL-ABC123-XY45",
  "message": "Your idea has been received! Check your email for confirmation."
}
```

**Validation Error Response (400):**
```json
{
  "success": false,
  "error": "Validation failed. Please provide a valid email, name, and idea description."
}
```

### Prototype Generation Webhook (Workflow 02)

```
POST https://your-n8n-domain.com/webhook/generate-prototype
```

**Request Body:**
```json
{
  "lead_id": "PL-ABC123-XY45"
}
```

### Next.js Integration Example

Add these to your Next.js environment variables:

```env
# .env.local
N8N_WEBHOOK_BASE_URL=https://your-n8n-domain.com/webhook
N8N_LEAD_INTAKE_PATH=/lead-intake
N8N_PROTOTYPE_GENERATION_PATH=/generate-prototype
```

Example API route in Next.js (`app/api/submit-lead/route.ts`):

```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();

  try {
    const response = await fetch(
      `${process.env.N8N_WEBHOOK_BASE_URL}${process.env.N8N_LEAD_INTAKE_PATH}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to submit lead' },
      { status: 500 }
    );
  }
}
```

---

## How Workflows Connect to Each Other

### Flow 1: Lead Intake to Prototype Generation

1. **Workflow 01** receives a lead and stores it in Google Sheets with `status: "new"`
2. A team member reviews the lead in Slack and clicks "Approve for Prototype"
3. The Slack button triggers **Workflow 02** via its webhook with the `lead_id`
4. Workflow 02 fetches the lead data, generates the prototype, and updates the status to `"prototype_sent"`

### Flow 2: Prototype to Follow-Up

1. **Workflow 02** sets `prototype_sent_at` and `status: "prototype_sent"` in Google Sheets
2. **Workflow 03** runs every 12 hours and checks for leads where:
   - `status` = `"prototype_sent"`
   - `call_booked` != `"true"`
3. Based on the number of days since `prototype_sent_at`, it sends the appropriate follow-up email
4. After the Day 7 email, it sets the status to `"follow_up_exhausted"`

### Flow 3: Outbound Prospecting (Independent)

1. **Workflow 04** runs weekly and sources new prospects from Crunchbase
2. AI scores each prospect and adds qualifying ones to the "Prospects" sheet
3. The team reviews the weekly report in Slack and initiates manual outreach
4. Prospects who respond can be entered into the lead pipeline via Workflow 01

### Status Lifecycle

```
new --> prototype_sent --> call_booked / follow_up_exhausted
                              |
                              v
                        client / lost
```

---

## Testing the Workflows

### Test Workflow 01 (Lead Intake)

```bash
curl -X POST https://your-n8n-domain.com/webhook-test/lead-intake \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "company": "Test Company",
    "website": "example.com",
    "idea": "A test idea for validating the lead intake workflow",
    "budget": "$5k-10k",
    "timeline": "1 month",
    "source": "test"
  }'
```

### Test Workflow 02 (Prototype Generation)

```bash
curl -X POST https://your-n8n-domain.com/webhook-test/generate-prototype \
  -H "Content-Type: application/json" \
  -d '{
    "lead_id": "PL-TEST-0001"
  }'
```

### Test Workflow 03 (Follow-Up)

Run manually from the n8n UI. Ensure there is at least one lead in Google Sheets with:
- `status`: `prototype_sent`
- `prototype_sent_at`: a date 2+ days ago
- `call_booked`: (empty or false)
- `follow_up_count`: `0`

### Test Workflow 04 (Prospecting)

Run manually from the n8n UI. Requires valid Crunchbase API credentials.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Webhook returns 404 | Ensure the workflow is **activated** (toggle in top-right of n8n editor) |
| Emails not sending | Check SMTP credentials; verify sender domain in SendGrid |
| Google Sheets errors | Re-authorize the OAuth2 credential; check sheet ID and tab names |
| OpenAI timeout | Increase the timeout in node settings; check API key quota |
| Vercel deploy fails | Verify Vercel token; check the generated code for syntax errors |
| Slack notifications missing | Ensure the bot is invited to the channels; check OAuth scopes |
| Crunchbase returns empty | Check API key validity; the search query may need adjustment for current data |

---

## Cost Estimates

| Service | Estimated Monthly Cost | Notes |
|---------|----------------------|-------|
| n8n | $0-50 | Self-hosted (free) or n8n Cloud starter |
| OpenAI API | $10-50 | Depends on prototype volume |
| SendGrid | $0-20 | Free tier covers 100 emails/day |
| Vercel | $0-20 | Free tier covers hobby use; Pro for custom domains |
| Crunchbase | $99-299 | Paid plan required for search API |
| Google Sheets | $0 | Free with Google account |
| Slack | $0 | Free tier sufficient |

**Total estimated cost: $100-450/month** depending on volume and plan tiers.
