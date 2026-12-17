"""Build the public CV PDF from approved, public content only.

Usage: python3 -I scripts/build_cv_pdf.py public/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf

The private CV is never read by this script. The text below follows Ibrahim's CV
wording and figures (approved by him), with employer, product, partner and
training-provider names replaced by generic descriptions.
After building, scripts/verify_cv_pdf.py extracts the text and checks it.
"""
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, ListFlowable, ListItem, HRFlowable

# Same look as Ibrahim's own CV: Liberation Sans (Arial metrics), teal headings with a rule.
FONT_DIRS = ['/usr/share/fonts/truetype/liberation', '/usr/share/fonts/truetype/liberation2']
import os
for d in FONT_DIRS:
    if os.path.exists(os.path.join(d, 'LiberationSans-Regular.ttf')):
        pdfmetrics.registerFont(TTFont('Sans', os.path.join(d, 'LiberationSans-Regular.ttf')))
        pdfmetrics.registerFont(TTFont('Sans-Bold', os.path.join(d, 'LiberationSans-Bold.ttf')))
        pdfmetrics.registerFontFamily('Sans', normal='Sans', bold='Sans-Bold', italic='Sans', boldItalic='Sans-Bold')
        REG, BOLD = 'Sans', 'Sans-Bold'
        break
else:
    REG, BOLD = 'Helvetica', 'Helvetica-Bold'

TEAL = HexColor('#0F6E6E')
INK = HexColor('#000000')

name = ParagraphStyle('name', fontName=BOLD, fontSize=19, leading=22, textColor=TEAL, alignment=TA_CENTER)
role = ParagraphStyle('role', fontName=BOLD, fontSize=10, leading=12.5, textColor=INK, alignment=TA_CENTER)
meta = ParagraphStyle('meta', fontName=REG, fontSize=8.5, leading=11, textColor=INK, alignment=TA_CENTER, spaceAfter=4)
h = ParagraphStyle('h', fontName=BOLD, fontSize=11, leading=13, textColor=TEAL, spaceBefore=6, spaceAfter=1)
body = ParagraphStyle('body', fontName=REG, fontSize=9, leading=11.3, textColor=INK)
job = ParagraphStyle('job', fontName=REG, fontSize=9, leading=11.3, textColor=INK, spaceBefore=3, spaceAfter=1)


def heading(text):
    return [Paragraph(text, h), HRFlowable(width='100%', thickness=0.7, color=TEAL, spaceBefore=1, spaceAfter=3)]


def bullets(items):
    return ListFlowable(
        [ListItem(Paragraph(i, body), leftIndent=12) for i in items],
        bulletType='bullet', start='\u2022', leftIndent=12, bulletFontSize=8, bulletFontName=REG,
    )


def build(out):
    doc = SimpleDocTemplate(
        out, pagesize=A4, leftMargin=40, rightMargin=40, topMargin=36, bottomMargin=30,
        title='Ibrahim Nahya - Software QA Engineer - CV', author='Ibrahim Nahya', subject='Public CV',
        creator='ibrahimanahya.github.io', keywords='QA, software testing, ISTQB, Amman',
    )
    s = []
    s.append(Paragraph('IBRAHIM NAHYA', name))
    s.append(Paragraph('Software QA Engineer | API &amp; Integration Testing', role))
    s.append(Paragraph('Amman, Jordan | +962 780337075 | ibrahim.anahya@gmail.com | linkedin.com/in/ibrahim-nahya', meta))

    s.extend(heading('PROFESSIONAL SUMMARY'))
    s.append(Paragraph(
        'ISTQB-certified Software QA Engineer experienced in REST API testing, system integration and release '
        'validation for multi-tenant B2B SaaS. Led QA for an integration with an external government platform.', body))

    s.extend(heading('EXPERIENCE'))
    s.append(Paragraph('<b>QA Engineer | B2B SaaS Company</b> | Amman, Jordan | Jul 2026 – Present', job))
    s.append(bullets([
        'Owned QA as the sole QA engineer across a B2B SaaS platform, a messaging and marketing platform and the '
        'company website, from requirements review to release readiness.',
        'Led integration testing with an external government platform, covering individual and group registration, invoice and '
        'status synchronization and cross-system data consistency; logged 95+ integration defects.',
        'Investigated a production issue affecting 100+ document-print requests across multiple customers; the resulting fix '
        'cut maximum hang time from 30 to 5 minutes and stopped crashes under concurrent requests.',
        'Tested end-to-end payment gateway payments (in-app checkout, payment links, 3-D Secure, declined cards) and ran '
        'an AI-assisted Playwright stress test of 20 concurrent payments that exposed a race condition creating '
        'duplicate open orders (fixed) and a payment-link status error shown to customers.',
        'Reported 500+ bilingual Jira defects with steps, expected vs actual results and severity; verified 750+ tickets '
        'before closure, logging failed verifications as linked defects.',
        'Designed and executed 500+ functional, regression, negative, edge-case and permission test cases mapped '
        'to requirements and acceptance criteria.',
        'Tested multi-tenant workflows (bulk passport OCR, document processing, appointment booking, tenant '
        'administration) and the messaging platform\'s WhatsApp, campaign and RTL flows; isolated frontend vs backend failures with '
        'DevTools and reported release readiness to the CEO.',
        'Built reusable Claude workflows to draft test cases from requirements, review execution results and draft '
        'bilingual Jira defect reports.',
        'Mentored a QA intern through a structured, hands-on weekly training plan.',
    ]))
    s.append(Paragraph('<b>QA Trainee | University Training Center</b> | Amman, Jordan | Oct 2025 – Jan 2026', job))
    s.append(bullets([
        'Executed 100+ manual test cases for a live web app across functional, regression and integration cycles.',
        'Validated REST API endpoints in Postman using bearer token authentication.',
        'Wrote Selenium WebDriver scripts (Java, Page Object Model) for end-to-end authentication flows.',
    ]))

    s.extend(heading('TECHNICAL SKILLS'))
    s.append(bullets([
        '<b>Testing:</b> Functional, regression, integration, end-to-end, smoke, exploratory, payment, concurrency/stress, '
        'cross-browser, localization/RTL, RBAC',
        '<b>API testing and debugging:</b> REST APIs, Postman, browser DevTools, HTTP status codes',
        '<b>Test management:</b> Test case design, requirements traceability, defect lifecycle, release validation, Jira, JQL, '
        'Confluence, Agile/Scrum',
        '<b>Test automation:</b> Selenium WebDriver, Java, TestNG, Maven, Page Object Model, Newman, Jenkins, Git',
        '<b>AI-assisted QA:</b> ChatGPT and Claude for requirements analysis, test cases and defect reports',
    ]))

    s.extend(heading('PROJECTS'))
    s.append(bullets([
        '<b>Selenium &amp; TestNG Automation Framework:</b> Java framework with Selenium WebDriver, TestNG and '
        'Maven automating signup and login flows with the Page Object Model and explicit waits.',
        '<b>Postman API Test Automation:</b> REST API response checks run with Newman and scheduled in Jenkins with '
        'Slack notifications.',
    ]))

    s.append(Paragraph('CERTIFICATIONS &amp; TRAINING', h))
    s.append(bullets([
        'ISTQB Certified Tester – Foundation Level (CTFL 4.0.1) | Feb 2026 | ID JOSTQB/CTFL4/2026/1246',
        'QA Field Training | Apr 2026',
        'Manual Software Testing; Automation Testing with Selenium | Dec 2025',
        'QA Automation with AI (Playwright, n8n, Docker) | In progress',
    ]))

    s.append(Paragraph('EDUCATION &amp; LANGUAGES', h))
    s.append(Paragraph('<b>B.A. in Sports Management and Training</b> — The Hashemite University | 2018 – 2022', body))
    s.append(Paragraph('<b>Languages:</b> Arabic – Native | English – Professional working proficiency', body))
    doc.build(s)


if __name__ == '__main__':
    build(sys.argv[1])
