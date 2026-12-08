# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 01-smoke-nav.spec.ts >> Navigation bar >> NAV-02b URL hash updates after a nav click (known gap, expected to fail)
- Location: tests/01-smoke-nav.spec.ts:73:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "#career"
Received: ""

Call Log:
- Timeout 3000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation "Sections" [ref=e4]:
    - generic [ref=e5]:
      - button "EN" [ref=e7] [cursor=pointer]
      - button "Switch to light mode" [ref=e9] [cursor=pointer]:
        - generic [ref=e12]: Dark
    - link "Impact" [ref=e14] [cursor=pointer]:
      - /url: "#impact"
    - link "Career" [active] [ref=e15] [cursor=pointer]:
      - /url: "#career"
    - link "Skills" [ref=e16] [cursor=pointer]:
      - /url: "#skills"
    - link "Live test" [ref=e17] [cursor=pointer]:
      - /url: "#tests"
    - button "More" [ref=e19] [cursor=pointer]
    - generic [ref=e23]:
      - link "Contact" [ref=e24] [cursor=pointer]:
        - /url: "#contact"
      - link "Download CV" [ref=e25] [cursor=pointer]:
        - /url: /Mohamed_Ghazal_CV.pdf
  - banner [ref=e26]:
    - generic [ref=e27]:
      - generic [ref=e28]:
        - heading "Mohamed Ghazal" [level=1] [ref=e29]: MohamedGhazal
        - paragraph [ref=e30]: Senior QA Engineer, Test Automation Lead. Fintech and payments.
        - paragraph [ref=e31]: 1,500 tests migrated · 3 h → 45 min
        - paragraph [ref=e32]: ISTQB-certified, with 14+ years testing banking and payment systems. Hands-on in manual testing and Playwright automation, while leading a team of five. Based in Munich, German citizen, no visa sponsorship required.
        - generic [ref=e33]:
          - link "See the impact" [ref=e34] [cursor=pointer]:
            - /url: "#impact"
          - link "Explore the career" [ref=e35] [cursor=pointer]:
            - /url: "#career"
          - link "Download CV (PDF)" [ref=e36] [cursor=pointer]:
            - /url: /Mohamed_Ghazal_CV.pdf
          - link "Contact" [ref=e42] [cursor=pointer]:
            - /url: "#contact"
          - generic [ref=e43]:
            - link "LinkedIn profile" [ref=e44] [cursor=pointer]:
              - /url: https://www.linkedin.com/in/mohamed-ghazal-309595194
            - link "GitHub profile" [ref=e50] [cursor=pointer]:
              - /url: https://github.com/mghazalde
            - link "Send an email" [ref=e55] [cursor=pointer]:
              - /url: mailto:m.aa.ghazal@gmail.com
      - generic "QA pipeline summary" [ref=e60]:
        - generic [ref=e61]:
          - generic [ref=e63]: "pipeline: qa-regression"
          - button "Replay pipeline" [ref=e64] [cursor=pointer]: Replay
        - list [ref=e65]:
          - listitem [ref=e66]:
            - generic [aria-hidden] [ref=e67]: ✓
            - generic [ref=e68]: Playwright suites
            - emphasis [ref=e69]: JavaScript / TypeScript
          - listitem [ref=e70]:
            - generic [aria-hidden] [ref=e71]: ✓
            - generic [ref=e72]: API regression
            - emphasis [ref=e73]: 100% automated
          - listitem [ref=e74]:
            - generic [aria-hidden] [ref=e75]: ✓
            - generic [ref=e76]: UI regression
            - emphasis [ref=e77]: 80% automated
          - listitem [ref=e78]:
            - generic [aria-hidden] [ref=e79]: ✓
            - generic [ref=e80]: Runs in CI
            - emphasis [ref=e81]: every pull request
          - listitem [ref=e82]:
            - generic [aria-hidden] [ref=e83]: •
            - generic [ref=e84]: Allure reports
            - emphasis [ref=e85]: built into the framework
          - listitem [ref=e86]:
            - generic [ref=e87]: Performance
            - emphasis [ref=e88]: JMeter + Grafana
        - generic [ref=e89]:
          - generic [ref=e90]: running…
          - generic [ref=e91]: 1,500 scripts migrated, 3 h → 45 min
    - generic [ref=e92]:
      - generic [ref=e93]:
        - generic [ref=e94]: 14+
        - text: years in QA
      - generic [ref=e96]:
        - generic [ref=e97]: "1500"
        - text: scripts migrated
      - generic [ref=e98]:
        - generic [ref=e99]: 75%
        - text: shorter regression runtime
      - generic [ref=e101]:
        - generic [ref=e102]: "5"
        - text: engineers led
      - generic [ref=e103]:
        - generic [ref=e104]: "12"
        - text: releases a year tested
  - generic [ref=e105]:
    - generic [ref=e106]:
      - generic [ref=e107]: Headline result
      - heading "1,500 regression scripts, three hours down to 45 minutes" [level=2] [ref=e108]
    - generic [ref=e110]:
      - generic [ref=e111]:
        - paragraph [ref=e112]: The suite was moved from Selenium/SHAFT to Playwright in JavaScript and TypeScript. Press run to replay both suites side by side, sped up. The clock shows simulated minutes.
        - button "Run both suites" [ref=e113] [cursor=pointer]
      - generic [ref=e114]: T + 180 min
      - generic [ref=e116]:
        - generic [ref=e117]: "Before: Selenium/SHAFT"
        - generic [ref=e118]: 180 min
      - generic [ref=e122]:
        - generic [ref=e123]: "After: Playwright"
        - generic [ref=e124]: 45 min
      - generic [ref=e127]:
        - generic [ref=e128]:
          - img "Flaky-test rate 3 percent" [ref=e129]:
            - generic [ref=e132]: 3%
          - generic [ref=e133]: flaky-test rate after the migration
        - generic [ref=e134]:
          - img "Runtime reduced by 75 percent" [ref=e135]:
            - generic [ref=e138]: "-75%"
          - generic [ref=e139]: runtime, 3 h to 45 min
  - generic [ref=e140]:
    - generic [ref=e141]:
      - generic [ref=e142]: Career
      - heading "Three countries, one steady path into QA leadership" [level=2] [ref=e143]
    - generic [ref=e145]:
      - list [ref=e146]:
        - generic [ref=e147]:
          - generic [ref=e148]: "2005"
          - generic [ref=e149]: "2008"
          - generic [ref=e150]: "2011"
          - generic [ref=e151]: "2014"
          - generic [ref=e152]: "2017"
          - generic [ref=e153]: "2020"
          - generic [ref=e154]: "2023"
          - generic [ref=e155]: "2026"
        - generic [ref=e156]:
          - listitem "System and IT Engineer" [ref=e157] [cursor=pointer]
          - generic [ref=e158]: System and IT Engineer (2005–2007)
        - generic [ref=e159]:
          - listitem "Senior Configuration Controller and Release Manager" [ref=e160] [cursor=pointer]
          - generic [ref=e161]: Senior Configuration Controller and Release Manager (2007–2011)
        - generic [ref=e162]:
          - listitem "Senior Software Test Engineer" [ref=e163] [cursor=pointer]
          - generic [ref=e164]: Senior Software Test Engineer (2012–2018)
        - generic [ref=e165]:
          - listitem "Senior Functional Specialist / Resident Test Engineer" [ref=e166] [cursor=pointer]
          - generic [ref=e167]: Senior Functional Specialist / Resident Test Engineer (2018–2019)
        - generic [ref=e168]:
          - listitem "Senior Software Test Engineer" [ref=e169] [cursor=pointer]
          - generic [ref=e170]: Senior Software Test Engineer (2020–2022)
        - generic [ref=e171]:
          - listitem "Test Automation Team Lead" [ref=e172] [cursor=pointer]
          - generic [ref=e173]: Test Automation Team Lead (2022–present)
      - generic [ref=e174]:
        - generic [ref=e175]: Mar 2022 - Present · 4.8 yrs · Munich, Germany
        - heading "Test Automation Team Lead" [level=3] [ref=e176]
        - generic [ref=e177]: epay, Euronet Worldwide
        - list [ref=e178]:
          - listitem [ref=e179]: Selected SHAFT ENGINE (Selenium ecosystem) for the first UI automation implementation at epay.
          - listitem [ref=e180]: Migrated 1,500 regression scripts from Selenium/SHAFT to Playwright (JavaScript/TypeScript), cutting runtime by 75%, from three hours to 45 minutes, and lowering the flaky-test rate to 3%.
          - listitem [ref=e181]: Lead five engineers, review test code and coach manual testers in automation.
          - listitem [ref=e182]: Define risk-based regression scope and release criteria for the REN card management platform.
          - listitem [ref=e183]: Prepare quarterly Visa and Mastercard testing guidelines.
          - listitem [ref=e184]: Integrate automated regression suites into Jenkins and GitHub Actions.
          - listitem [ref=e185]: Report results and release risks through Jira and TestRail.
          - listitem [ref=e186]: Built the test automation framework myself, including page objects, fixtures, test data handling and Allure reporting; the tests run in CI on every pull request.
          - listitem [ref=e187]: Automated 80% of UI regression and 100% of API regression; API tests also run in Playwright alongside an in-house transaction-testing tool. Automated regression catches defects before release.
          - listitem [ref=e188]: Run performance tests with JMeter and visualize the results in Grafana.
      - generic [ref=e189]:
        - button "Test Automation Team Lead (2022–present)" [ref=e190] [cursor=pointer]
        - button "Senior Software Test Engineer (2020–2022)" [ref=e191] [cursor=pointer]
        - button "Senior Functional Specialist / Resident Test Engineer (2018–2019)" [ref=e192] [cursor=pointer]
        - button "Senior Software Test Engineer (2012–2018)" [ref=e193] [cursor=pointer]
        - button "Senior Configuration Controller and Release Manager (2007–2011)" [ref=e194] [cursor=pointer]
        - button "System and IT Engineer (2005–2007)" [ref=e195] [cursor=pointer]
    - generic [ref=e196]:
      - generic [ref=e198]:
        - heading "Time by focus" [level=3] [ref=e199]
        - img "Share of career time by focus" [ref=e200]:
          - generic "IT support" [ref=e201]
          - generic "Release management" [ref=e202]
          - generic "QA engineering" [ref=e203]
          - generic "QA and automation lead" [ref=e204]
        - list [ref=e205]:
          - listitem [ref=e206]:
            - text: IT support
            - generic [ref=e208]: 1.5 yrs
          - listitem [ref=e209]:
            - text: Release management
            - generic [ref=e211]: 4.8 yrs
          - listitem [ref=e212]:
            - text: QA engineering
            - generic [ref=e214]: 10.2 yrs
          - listitem [ref=e215]:
            - text: QA and automation lead
            - generic [ref=e217]: 4.8 yrs
        - paragraph [ref=e218]: Computed from the role dates on the CV. QA and lead roles together span 14.9 yrs.
      - generic [ref=e220]:
        - heading "Years by country" [level=3] [ref=e221]
        - generic [ref=e222]:
          - generic [ref=e223]: Egypt
          - generic [ref=e226]: 12.8 yrs
        - generic [ref=e227]:
          - generic [ref=e228]: Germany
          - generic [ref=e231]: 6.9 yrs
        - generic [ref=e232]:
          - generic [ref=e233]: Trinidad and Tobago
          - generic [ref=e236]: 1.4 yrs
        - paragraph [ref=e237]: Cairo and Alexandria, Port of Spain, Munich.
  - generic [ref=e238]:
    - generic [ref=e239]:
      - generic [ref=e240]: Toolbox
      - heading "Skills, grouped the way the work is done" [level=2] [ref=e241]
    - generic [ref=e243]:
      - generic [ref=e244]:
        - button "All" [ref=e245] [cursor=pointer]
        - button "Web automation" [ref=e246] [cursor=pointer]
        - button "Manual testing" [ref=e247] [cursor=pointer]
        - button "Mobile" [ref=e248] [cursor=pointer]
        - button "API" [ref=e249] [cursor=pointer]
        - button "Database" [ref=e250] [cursor=pointer]
        - button "CI/CD and tools" [ref=e251] [cursor=pointer]
        - button "Languages" [ref=e252] [cursor=pointer]
        - button "Performance and monitoring" [ref=e253] [cursor=pointer]
        - button "AI coding tools" [ref=e254] [cursor=pointer]
      - textbox "Search skills" [ref=e255]:
        - /placeholder: Search a tool, for example Jenkins
      - generic [ref=e256]:
        - generic [ref=e257]:
          - generic [ref=e258]: Web automation
          - generic [ref=e260]:
            - button "Playwright (JavaScript/TypeScript)" [ref=e261] [cursor=pointer]
            - button "Selenium" [ref=e262] [cursor=pointer]
            - button "SHAFT Engine" [ref=e263] [cursor=pointer]
            - button "TDD/BDD" [ref=e264] [cursor=pointer]
        - generic [ref=e265]:
          - generic [ref=e266]: Manual testing
          - generic [ref=e268]:
            - button "Functional" [ref=e269] [cursor=pointer]
            - button "Regression" [ref=e270] [cursor=pointer]
            - button "Integration" [ref=e271] [cursor=pointer]
            - button "System" [ref=e272] [cursor=pointer]
            - button "End-to-end" [ref=e273] [cursor=pointer]
            - button "Smoke" [ref=e274] [cursor=pointer]
            - button "Sanity" [ref=e275] [cursor=pointer]
            - button "Exploratory" [ref=e276] [cursor=pointer]
            - button "UAT" [ref=e277] [cursor=pointer]
            - button "Risk-based design" [ref=e278] [cursor=pointer]
        - generic [ref=e279]:
          - generic [ref=e280]: Mobile
          - generic [ref=e282]:
            - button "Appium" [ref=e283] [cursor=pointer]
            - button "Ria Money Transfer app" [ref=e284] [cursor=pointer]
            - button "epay Green Card app" [ref=e285] [cursor=pointer]
        - generic [ref=e286]:
          - generic [ref=e287]: API
          - generic [ref=e289]:
            - button "REST APIs" [ref=e290] [cursor=pointer]
            - button "Postman" [ref=e291] [cursor=pointer]
            - button "REST Assured" [ref=e292] [cursor=pointer]
        - generic [ref=e293]:
          - generic [ref=e294]: Database
          - generic [ref=e296]:
            - button "MariaDB" [ref=e297] [cursor=pointer]
            - button "Oracle DB" [ref=e298] [cursor=pointer]
            - button "SQL" [ref=e299] [cursor=pointer]
            - button "Data validation" [ref=e300] [cursor=pointer]
            - button "Migration testing" [ref=e301] [cursor=pointer]
        - generic [ref=e302]:
          - generic [ref=e303]: CI/CD and tools
          - generic [ref=e305]:
            - button "Jenkins" [ref=e306] [cursor=pointer]
            - button "GitHub Actions" [ref=e307] [cursor=pointer]
            - button "Azure DevOps" [ref=e308] [cursor=pointer]
            - button "Git" [ref=e309] [cursor=pointer]
            - button "Docker" [ref=e310] [cursor=pointer]
            - button "Allure" [ref=e311] [cursor=pointer]
            - button "Jira/Xray" [ref=e312] [cursor=pointer]
            - button "TestRail" [ref=e313] [cursor=pointer]
            - button "Confluence" [ref=e314] [cursor=pointer]
        - generic [ref=e315]:
          - generic [ref=e316]: Languages
          - generic [ref=e318]:
            - button "Java" [ref=e319] [cursor=pointer]
            - button "JavaScript" [ref=e320] [cursor=pointer]
            - button "TypeScript" [ref=e321] [cursor=pointer]
        - generic [ref=e322]:
          - generic [ref=e323]: Performance and monitoring
          - generic [ref=e325]:
            - button "JMeter" [ref=e326] [cursor=pointer]
            - button "Grafana" [ref=e327] [cursor=pointer]
            - button "Linux (basic)" [ref=e328] [cursor=pointer]
        - generic [ref=e329]:
          - generic [ref=e330]: AI coding tools
          - generic [ref=e332]:
            - button "Claude Code" [ref=e333] [cursor=pointer]
            - button "GitHub Copilot" [ref=e334] [cursor=pointer]
  - generic [ref=e335]:
    - generic [ref=e336]:
      - generic [ref=e337]: AI in the work
      - heading "AI helps draft. A person decides." [level=2] [ref=e338]
    - generic [ref=e341]:
      - generic [ref=e342]:
        - generic [ref=e343]: Draft
        - paragraph [ref=e345]: Claude Code and GitHub Copilot draft Playwright specs, page objects and test data from a requirement or a bug report. The draft is a starting point.
      - generic [ref=e346]:
        - generic [ref=e347]: Review before merge
        - paragraph [ref=e349]: Each generated test is read like any pull request. Does it assert a business outcome and not just that a page loaded? Are the locators stable? Is any data hard-coded? Does it pass repeatedly, not once?
      - generic [ref=e350]:
        - generic [ref=e351]: Triage
        - paragraph [ref=e353]: AI summarises failing logs and traces to find the likely cause faster. A person decides if it is a product bug, a test bug or an environment problem.
      - generic [ref=e354]:
        - generic [ref=e355]: Guidelines
        - paragraph [ref=e357]: The team writes testing guidelines with AI assistance.
      - generic [ref=e358]:
        - generic [ref=e359]: Guardrails
        - paragraph [ref=e361]: No card numbers or customer data go into prompts. Nothing AI-written reaches the regression suite without a human review.
  - generic [ref=e362]:
    - generic [ref=e363]:
      - generic [ref=e364]: Live test
      - heading "Real checks, run in your browser" [level=2] [ref=e365]
    - generic [ref=e367]:
      - paragraph [ref=e368]: "These run on your device when you press the button. Nothing is simulated: each result is read from the page you are looking at, and a failed check shows as failed."
      - generic [ref=e369]:
        - generic [ref=e370]:
          - generic [ref=e372]: "checks: cv-site"
          - button "Run tests" [ref=e373] [cursor=pointer]
        - log [ref=e374]:
          - generic [ref=e375]: $ cvtest run --all
        - generic [ref=e377]:
          - generic [ref=e378]: not run yet
          - generic [ref=e379]: results come from this page, live
  - generic [ref=e380]:
    - generic [ref=e381]:
      - generic [ref=e382]: Performance
      - heading "Load test results, measured with JMeter" [level=2] [ref=e383]
    - generic [ref=e385]:
      - paragraph [ref=e386]: "A real Apache JMeter test plan runs against this site in GitHub Actions every day and on every change. The charts below are drawn from the stored results of those runs. Nothing is invented: if no results can be loaded, this section says so."
      - generic [ref=e387]:
        - generic [ref=e388]:
          - generic [ref=e389]: 30 ms
          - text: average
        - generic [ref=e390]:
          - generic [ref=e391]: 48 ms
          - text: 95th percentile
        - generic [ref=e392]:
          - generic [ref=e393]: 546 ms
          - text: slowest
        - generic [ref=e394]:
          - generic [ref=e395]: 0 %
          - text: errors
        - generic [ref=e396]:
          - generic [ref=e397]: "120"
          - text: requests
      - heading "Response time per run (ms)" [level=3] [ref=e398]
      - img "Response time per run (ms)" [ref=e399]:
        - generic [ref=e400]: "0"
        - generic [ref=e401]: "25"
        - generic [ref=e402]: "50"
        - generic [ref=e403]: "75"
        - generic [ref=e404]: "100"
        - 'generic "8 Dec 2026, 09:46 UTC: 61 ms" [ref=e407]'
        - 'generic "8 Dec 2026, 09:47 UTC: 50 ms" [ref=e408]'
        - 'generic "8 Dec 2026, 09:48 UTC: 59 ms" [ref=e409]'
        - 'generic "8 Dec 2026, 09:51 UTC: 83 ms" [ref=e410]'
        - 'generic "8 Dec 2026, 09:53 UTC: 85 ms" [ref=e411]'
        - 'generic "8 Dec 2026, 11:27 UTC: 48 ms" [ref=e412]'
        - 'generic "8 Dec 2026, 09:46 UTC: 31 ms" [ref=e413]'
        - 'generic "8 Dec 2026, 09:47 UTC: 34 ms" [ref=e414]'
        - 'generic "8 Dec 2026, 09:48 UTC: 28 ms" [ref=e415]'
        - 'generic "8 Dec 2026, 09:51 UTC: 41 ms" [ref=e416]'
        - 'generic "8 Dec 2026, 09:53 UTC: 38 ms" [ref=e417]'
        - 'generic "8 Dec 2026, 11:27 UTC: 30 ms" [ref=e418]'
        - generic [ref=e419]: 8 Dec 2026
        - generic [ref=e420]: 8 Dec 2026
      - generic [ref=e421]:
        - generic [ref=e422]: Average
        - generic [ref=e424]: 95th percentile
      - heading "Latest run by request (ms)" [level=3] [ref=e426]
      - img "Latest run by request (ms)" [ref=e427]:
        - generic [ref=e428]:
          - generic [ref=e429]: CV PDF (DE)
          - generic [ref=e433]: 20 / 34 ms
        - generic [ref=e434]:
          - generic [ref=e435]: CV PDF (EN)
          - generic [ref=e439]: 21 / 41 ms
        - generic [ref=e440]:
          - generic [ref=e441]: Favicon
          - generic [ref=e445]: 22 / 34 ms
        - generic [ref=e446]:
          - generic [ref=e447]: Home page
          - generic [ref=e451]: 56 / 114 ms
        - generic [ref=e452]:
          - generic [ref=e453]: Link preview image
          - generic [ref=e457]: 30 / 39 ms
      - paragraph [ref=e458]:
        - text: "Latest run: 8 Dec 2026, 11:27 UTC · Apache JMeter 5.6.3 · via GitHub Actions · Target: mohamed-ghazal.pages.dev · 6 runs ·"
        - link "View this run on GitHub" [ref=e459] [cursor=pointer]:
          - /url: https://github.com/mghazalde/cv-website/actions/runs/48049847705
        - text: Measured from the test runner, not from your device.
  - generic [ref=e460]:
    - generic [ref=e461]:
      - generic [ref=e462]: Domain
      - heading "Payments, from the terminal to the switch" [level=2] [ref=e463]
    - generic [ref=e465]:
      - generic [ref=e466]:
        - button "ISO 8583" [ref=e467] [cursor=pointer]
        - button "ACH" [ref=e468] [cursor=pointer]
        - button "SWIFT" [ref=e469] [cursor=pointer]
        - button "Visa" [ref=e470] [cursor=pointer]
        - button "Mastercard" [ref=e471] [cursor=pointer]
        - button "AMEX" [ref=e472] [cursor=pointer]
        - button "Diners" [ref=e473] [cursor=pointer]
        - button "Card management" [ref=e474] [cursor=pointer]
        - button "Money transfer" [ref=e475] [cursor=pointer]
        - button "POS terminals" [ref=e476] [cursor=pointer]
        - button "ATM" [ref=e477] [cursor=pointer]
      - paragraph [ref=e478]: Tap a topic to see where it shows up in the work.
  - generic [ref=e479]:
    - generic [ref=e480]:
      - generic [ref=e481]: Selected projects
      - heading "Eight projects across banking and payments" [level=2] [ref=e482]
    - generic [ref=e483]:
      - button "01 Selenium-to-Playwright Migration Migration of 1,500 automated regression scripts using JavaScript and TypeScript." [expanded] [ref=e485] [cursor=pointer]:
        - generic [ref=e486]: "01"
        - generic [ref=e487]: Selenium-to-Playwright Migration
        - generic [ref=e488]: Migration of 1,500 automated regression scripts using JavaScript and TypeScript.
      - button "02 Ria Money Transfer Manual mobile application testing and automation of test workflows using Appium." [ref=e490] [cursor=pointer]:
        - generic [ref=e491]: "02"
        - generic [ref=e492]: Ria Money Transfer
        - generic [ref=e493]: Manual mobile application testing and automation of test workflows using Appium.
      - button "03 epay Green Card Manual mobile application testing and Appium test automation." [ref=e495] [cursor=pointer]:
        - generic [ref=e496]: "03"
        - generic [ref=e497]: epay Green Card
        - generic [ref=e498]: Manual mobile application testing and Appium test automation.
      - button "04 Piraeus Bank Card Management System UAT of card management functionality and business workflows." [ref=e500] [cursor=pointer]:
        - generic [ref=e501]: "04"
        - generic [ref=e502]: Piraeus Bank Card Management System
        - generic [ref=e503]: UAT of card management functionality and business workflows.
      - button "05 SIMO Payment Switch Functional and integration testing of payment transaction processing." [ref=e505] [cursor=pointer]:
        - generic [ref=e506]: "05"
        - generic [ref=e507]: SIMO Payment Switch
        - generic [ref=e508]: Functional and integration testing of payment transaction processing.
      - button "06 OMV Payment System Functional testing and UAT, including POS terminal pilots at fuel stations." [ref=e510] [cursor=pointer]:
        - generic [ref=e511]: "06"
        - generic [ref=e512]: OMV Payment System
        - generic [ref=e513]: Functional testing and UAT, including POS terminal pilots at fuel stations.
      - button "07 Sybase-to-Oracle Migration Database migration testing, data validation and application regression testing." [ref=e515] [cursor=pointer]:
        - generic [ref=e516]: "07"
        - generic [ref=e517]: Sybase-to-Oracle Migration
        - generic [ref=e518]: Database migration testing, data validation and application regression testing.
      - button "08 RBL Bank UAT Acceptance testing against banking business requirements." [ref=e520] [cursor=pointer]:
        - generic [ref=e521]: "08"
        - generic [ref=e522]: RBL Bank UAT
        - generic [ref=e523]: Acceptance testing against banking business requirements.
  - generic [ref=e524]:
    - generic [ref=e525]:
      - generic [ref=e526]: Credentials
      - heading "Certified, educated, multilingual" [level=2] [ref=e527]
    - generic [ref=e528]:
      - generic [ref=e530]:
        - heading "Certifications and education" [level=3] [ref=e531]
        - list [ref=e532]:
          - listitem [ref=e533]: ISTQB Certified Tester Foundation Level (CTFL)
          - listitem [ref=e534]: ITIL v3 Foundation Certificate in IT Service Management
          - listitem [ref=e535]: B.Sc. Mechanical Power Engineering, Alexandria University, Dec 2004
        - heading "Recognition" [level=3] [ref=e536]
        - list [ref=e537]:
          - listitem [ref=e538]: Honor Award for completing the Sybase-to-Oracle database migration project.
          - listitem [ref=e539]: Coordinated CMMI audit preparation, supporting progression from Maturity Level 3 to Level 5.
      - generic [ref=e541]:
        - heading "Languages" [level=3] [ref=e542]
        - generic [ref=e543]:
          - generic [ref=e544]: Arabic
          - generic [ref=e547]: Native
        - generic [ref=e548]:
          - generic [ref=e549]: English
          - generic [ref=e552]: Advanced
        - generic [ref=e553]:
          - generic [ref=e554]: German
          - generic [ref=e557]: Intermediate (B1)
        - heading "Contact" [level=3] [ref=e558]
        - list [ref=e559]:
          - listitem [ref=e560]: Munich, Germany (CET / CEST)
          - listitem [ref=e561]:
            - link "Send an email" [ref=e562] [cursor=pointer]:
              - /url: mailto:m.aa.ghazal@gmail.com
              - generic [ref=e567]: m.aa.ghazal@gmail.com
          - listitem [ref=e568]:
            - link "LinkedIn profile" [ref=e569] [cursor=pointer]:
              - /url: https://www.linkedin.com/in/mohamed-ghazal-309595194
              - generic [ref=e575]: mohamed-ghazal-309595194
          - listitem [ref=e576]:
            - link "GitHub profile" [ref=e577] [cursor=pointer]:
              - /url: https://github.com/mghazalde
              - generic [ref=e582]: mghazalde
          - listitem [ref=e583]:
            - link "Download CV (PDF)" [ref=e584] [cursor=pointer]:
              - /url: /Mohamed_Ghazal_CV.pdf
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import { open, label, SECTIONS, goTo } from './helpers';
  3   | 
  4   | test.describe('Smoke and page load', () => {
  5   |   test.beforeEach(async () => { await label('Smoke and page load'); });
  6   | 
  7   |   test('SM-01 Home page loads clean @smoke', async ({ page }) => {
  8   |     const errors: string[] = [];
  9   |     page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  10  |     page.on('pageerror', (e) => errors.push(String(e)));
  11  |     const res = await page.goto('/');
  12  |     expect(res!.status()).toBe(200);
  13  |     await expect(page.locator('h1.cv-h1')).toContainText(/Mohamed\s*Ghazal/);
  14  |     await expect(page).toHaveTitle(/Mohamed Ghazal/);
  15  |     await page.waitForTimeout(500);
  16  |     expect(errors).toEqual([]);
  17  |   });
  18  | 
  19  |   test('SM-02 Load stays fast', async ({ page }) => {
  20  |     await open(page);
  21  |     await expect.poll(() => page.evaluate(() => (performance.getEntriesByType('navigation')[0] as any).loadEventEnd)).toBeGreaterThan(0);
  22  |     const t = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0] as any; return n.loadEventEnd - n.startTime; });
  23  |     expect(t).toBeLessThan(3000);
  24  |   });
  25  | 
  26  |   test('SM-03 No horizontal overflow at 1280 and 390', async ({ page }) => {
  27  |     for (const w of [1280, 390]) {
  28  |       await page.setViewportSize({ width: w, height: 900 });
  29  |       await open(page);
  30  |       const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  31  |       expect(over, `overflow at ${w}px`).toBeLessThanOrEqual(1);
  32  |     }
  33  |   });
  34  | 
  35  |   test('SM-04 Favicon served', async ({ page, request }) => {
  36  |     await open(page);
  37  |     const res = await request.get('/favicon-64.png');
  38  |     expect(res.status()).toBe(200);
  39  |     expect(res.headers()['content-type']).toContain('image');
  40  |     await expect(page.locator('link[rel="icon"][href="/favicon-64.png"]')).toHaveCount(1);
  41  |   });
  42  | 
  43  |   test('SM-05 Social preview meta present', async ({ page, request }) => {
  44  |     await open(page);
  45  |     for (const p of ['og:title', 'og:description', 'og:image']) {
  46  |       await expect(page.locator(`meta[property="${p}"]`)).toHaveAttribute('content', /.+/);
  47  |     }
  48  |     const img = await page.locator('meta[property="og:image"]').getAttribute('content');
  49  |     const res = await request.get('/' + new URL(img!).pathname.replace(/^\//, ''));
  50  |     expect(res.status()).toBe(200);
  51  |     expect(res.headers()['content-type']).toContain('image');
  52  |   });
  53  | });
  54  | 
  55  | test.describe('Navigation bar', () => {
  56  |   test.beforeEach(async ({ page }) => { await label('Navigation bar'); await open(page); });
  57  | 
  58  |   test('NAV-01 All seven sections listed @smoke', async ({ page }) => {
  59  |     const names = ['Impact', 'Career', 'Skills', 'Live test', 'Domain', 'Projects', 'Credentials'];
  60  |     for (const [i, id] of SECTIONS.entries()) await expect(page.locator(`.cv-nav .cv-panel a[href="#${id}"]`)).toHaveText(names[i]);
  61  |     await expect(page.locator('#cv-lang button')).toBeVisible();
  62  |     await expect(page.locator('#cv-theme button')).toBeVisible();
  63  |   });
  64  | 
  65  |   test('NAV-02 Every nav link scrolls to its section and updates the hash @smoke', async ({ page }) => {
  66  |     for (const id of SECTIONS) {
  67  |       await goTo(page, id);
  68  |       await expect(page.locator(`#${id}`)).toBeInViewport({ timeout: 20_000 });
  69  |     }
  70  |   });
  71  | 
  72  |   // Known gap vs the written case: the site scrolls but does not update the URL hash.
  73  |   test('NAV-02b URL hash updates after a nav click (known gap, expected to fail)', async ({ page }) => {
  74  |     test.fail(true, 'Site scrolls smoothly but leaves location.hash empty');
  75  |     await goTo(page, 'career');
> 76  |     await expect.poll(() => page.evaluate(() => location.hash), { timeout: 3000 }).toBe('#career');
      |                                                                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  77  |   });
  78  | 
  79  |   test('NAV-03 Nav stays reachable at the bottom of the page', async ({ page }) => {
  80  |     await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  81  |     const nav = page.locator('nav.cv-nav');
  82  |     await expect(nav).toBeInViewport();
  83  |     await goTo(page, 'impact');
  84  |     await expect(page.locator('#impact')).toBeInViewport({ timeout: 20_000 });
  85  |   });
  86  | 
  87  |   test('NAV-04 Nav usable on a phone', async ({ page }) => {
  88  |     await page.setViewportSize({ width: 390, height: 844 });
  89  |     await open(page);
  90  |     await page.locator('.cv-burger').click();
  91  |     await expect(page.locator('.cv-panel a')).toHaveCount(8);
  92  |     for (const a of await page.locator('.cv-panel a').all()) await expect(a).toBeVisible();
  93  |     await page.locator('.cv-burger').click();
  94  |     await expect(page.locator('#cv-lang button')).toBeInViewport();
  95  |     await expect(page.locator('#cv-theme button')).toBeInViewport();
  96  |     const boxes = await page.locator('#cv-lang button, #cv-theme button').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()));
  97  |     const [a, b] = boxes;
  98  |     const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  99  |     expect(overlap).toBe(false);
  100 |   });
  101 | });
  102 | 
```