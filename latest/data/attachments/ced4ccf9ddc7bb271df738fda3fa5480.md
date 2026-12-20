# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 01-smoke-nav.spec.ts >> Navigation bar >> NAV-FIXED bar stays pinned in a phone with desktop-site mode (touch, 980px wide)
- Location: tests/01-smoke-nav.spec.ts:224:3

# Error details

```
Error: expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= -1
Received:    -4
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation "Sections" [ref=e4]:
      - generic [ref=e5]:
        - button "EN" [ref=e7] [cursor=pointer]
        - button "Dark mode on, switch to light" [ref=e9] [cursor=pointer]:
          - generic [ref=e12]: Dark
        - link "Interactive Portfolio" [ref=e13] [cursor=pointer]:
          - /url: /
      - link "Impact" [ref=e14] [cursor=pointer]:
        - /url: "#impact"
      - link "Career" [ref=e17] [cursor=pointer]:
        - /url: "#career"
      - link "Skills" [ref=e21] [cursor=pointer]:
        - /url: "#skills"
      - link "Live test" [ref=e24] [cursor=pointer]:
        - /url: "#tests"
      - link "Domain" [ref=e27] [cursor=pointer]:
        - /url: "#domain"
      - link "Projects" [ref=e33] [cursor=pointer]:
        - /url: "#projects"
      - link "Credentials" [ref=e36] [cursor=pointer]:
        - /url: "#more"
      - link "Contact" [ref=e40] [cursor=pointer]:
        - /url: "#contact"
    - banner [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e46]:
          - heading "Mohamed Ghazal" [level=1] [ref=e47]: MohamedGhazal
          - paragraph [ref=e48]: Senior QA Engineer, Test Automation Lead. Fintech and payments.
          - paragraph [ref=e49]: 1,500 tests migrated · 3 h → 45 min
          - paragraph [ref=e50]: ISTQB-certified, with 14+ years testing banking and payment systems. Hands-on in manual testing and Playwright automation, while leading a team of five. Based in Munich, German citizen, no visa sponsorship required.
          - generic [ref=e51]:
            - link "See the impact" [ref=e52] [cursor=pointer]:
              - /url: "#impact"
            - link "Explore the career" [ref=e53] [cursor=pointer]:
              - /url: "#career"
            - link "Contact" [ref=e54] [cursor=pointer]:
              - /url: "#contact"
        - generic "QA pipeline summary" [ref=e55]:
          - generic [ref=e56]:
            - generic [ref=e58]: "pipeline: qa-regression"
            - button "Replay pipeline" [ref=e59] [cursor=pointer]: Replay
          - list [ref=e60]:
            - listitem [ref=e61]:
              - generic [aria-hidden] [ref=e62]: ✓
              - generic [ref=e63]: Playwright suites
              - emphasis [ref=e64]: JavaScript / TypeScript
            - listitem [ref=e65]:
              - generic [aria-hidden] [ref=e66]: •
              - generic [ref=e67]: API regression
              - emphasis [ref=e68]: 100% automated
            - listitem [ref=e69]:
              - generic [ref=e70]: UI regression
              - emphasis [ref=e71]: 80% automated
            - listitem [ref=e72]:
              - generic [ref=e73]: Runs in CI
              - emphasis [ref=e74]: every pull request
            - listitem [ref=e75]:
              - generic [ref=e76]: Allure reports
              - emphasis [ref=e77]: built into the framework
            - listitem [ref=e78]:
              - generic [ref=e79]: Performance
              - emphasis [ref=e80]: JMeter + Grafana
          - generic [ref=e81]:
            - generic [ref=e82]: running…
            - generic [ref=e83]: 1,500 scripts migrated, 3 h → 45 min
      - generic [ref=e84]:
        - generic [ref=e85]:
          - generic [ref=e86]: 14+
          - text: years in QA
        - generic [ref=e88]:
          - generic [ref=e89]: "1500"
          - text: scripts migrated
        - generic [ref=e90]:
          - generic [ref=e91]: 75%
          - text: shorter regression runtime
        - generic [ref=e93]:
          - generic [ref=e94]: "5"
          - text: engineers led
        - generic [ref=e95]:
          - generic [ref=e96]: "12"
          - text: releases a year tested
    - generic [ref=e97]:
      - generic [ref=e98]:
        - generic [ref=e99]: Headline result
        - heading "1,500 regression scripts, three hours down to 45 minutes" [level=2] [ref=e100]
      - generic [ref=e102]:
        - generic [ref=e103]:
          - paragraph [ref=e104]: The suite was moved from Selenium/SHAFT to Playwright in JavaScript and TypeScript. Press run to replay both suites side by side, sped up. The clock shows simulated minutes.
          - button "Run both suites" [ref=e105] [cursor=pointer]
        - generic [ref=e106]: T + 180 min
        - generic [ref=e108]:
          - generic [ref=e109]: "Before: Selenium/SHAFT"
          - generic [ref=e110]: 180 min
        - generic [ref=e114]:
          - generic [ref=e115]: "After: Playwright"
          - generic [ref=e116]: 45 min
        - generic [ref=e119]:
          - generic [ref=e120]:
            - img "Flaky-test rate 3 percent" [ref=e121]:
              - generic [ref=e124]: 3%
            - generic [ref=e125]: flaky-test rate after the migration
          - generic [ref=e126]:
            - img "Runtime reduced by 75 percent" [ref=e127]:
              - generic [ref=e130]: "-75%"
            - generic [ref=e131]: runtime, 3 h to 45 min
    - generic [ref=e132]:
      - generic [ref=e133]:
        - generic [ref=e134]: Career
        - heading "Three countries, one steady path into QA leadership" [level=2] [ref=e135]
      - generic [ref=e137]:
        - group "Career timeline, select a role" [ref=e138]:
          - generic [ref=e139]:
            - generic [ref=e140]: "2005"
            - generic [ref=e141]: "2008"
            - generic [ref=e142]: "2011"
            - generic [ref=e143]: "2014"
            - generic [ref=e144]: "2017"
            - generic [ref=e145]: "2020"
            - generic [ref=e146]: "2023"
            - generic [ref=e147]: "2026"
          - generic [ref=e148]:
            - button "System and IT Engineer" [ref=e149] [cursor=pointer]
            - generic [ref=e150]: System and IT Engineer (2005–2007)
          - generic [ref=e151]:
            - button "Senior Configuration Controller and Release Manager" [ref=e152] [cursor=pointer]
            - generic [ref=e153]: Senior Configuration Controller and Release Manager (2007–2011)
          - generic [ref=e154]:
            - button "Senior Software Test Engineer" [ref=e155] [cursor=pointer]
            - generic [ref=e156]: Senior Software Test Engineer (2012–2018)
          - generic [ref=e157]:
            - button "Senior Functional Specialist / Resident Test Engineer" [ref=e158] [cursor=pointer]
            - generic [ref=e159]: Senior Functional Specialist / Resident Test Engineer (2018–2019)
          - generic [ref=e160]:
            - button "Senior Software Test Engineer" [ref=e161] [cursor=pointer]
            - generic [ref=e162]: Senior Software Test Engineer (2020–2022)
          - generic [ref=e163]:
            - button "Test Automation Team Lead" [pressed] [ref=e164] [cursor=pointer]
            - generic [ref=e165]: Test Automation Team Lead (2022–present)
        - generic [ref=e166]:
          - generic [ref=e167]: Mar 2022 - Present · 4.8 yrs · Munich, Germany
          - heading "Test Automation Team Lead" [level=3] [ref=e168]
          - generic [ref=e169]: epay, Euronet Worldwide
          - list [ref=e170]:
            - listitem [ref=e171]: Selected SHAFT ENGINE (Selenium ecosystem) for the first UI automation implementation at epay.
            - listitem [ref=e172]: Migrated 1,500 regression scripts from Selenium/SHAFT to Playwright (JavaScript/TypeScript), cutting runtime by 75%, from three hours to 45 minutes, and lowering the flaky-test rate to 3%.
            - listitem [ref=e173]: Lead five engineers, review test code and coach manual testers in automation.
            - listitem [ref=e174]: Define risk-based regression scope and release criteria for the REN card management platform.
            - listitem [ref=e175]: Prepare quarterly Visa and Mastercard testing guidelines.
            - listitem [ref=e176]: Integrate automated regression suites into Jenkins and GitHub Actions.
            - listitem [ref=e177]: Report results and release risks through Jira and TestRail.
            - listitem [ref=e178]: Built the test automation framework myself, including page objects, fixtures, test data handling and Allure reporting; the tests run in CI on every pull request.
            - listitem [ref=e179]: Automated 80% of UI regression and 100% of API regression; API tests also run in Playwright alongside an in-house transaction-testing tool. Automated regression catches defects before release.
            - listitem [ref=e180]: Run performance tests with JMeter and visualize the results in Grafana.
        - generic [ref=e181]:
          - button "Test Automation Team Lead (2022–present)" [ref=e182] [cursor=pointer]
          - button "Senior Software Test Engineer (2020–2022)" [ref=e183] [cursor=pointer]
          - button "Senior Functional Specialist / Resident Test Engineer (2018–2019)" [ref=e184] [cursor=pointer]
          - button "Senior Software Test Engineer (2012–2018)" [ref=e185] [cursor=pointer]
          - button "Senior Configuration Controller and Release Manager (2007–2011)" [ref=e186] [cursor=pointer]
          - button "System and IT Engineer (2005–2007)" [ref=e187] [cursor=pointer]
      - generic [ref=e188]:
        - generic [ref=e190]:
          - heading "Time by focus" [level=3] [ref=e191]
          - img "Share of career time by focus" [ref=e192]:
            - generic "IT support" [ref=e193]
            - generic "Release management" [ref=e194]
            - generic "QA engineering" [ref=e195]
            - generic "QA and automation lead" [ref=e196]
          - list [ref=e197]:
            - listitem [ref=e198]:
              - text: IT support
              - generic [ref=e200]: 1.5 yrs
            - listitem [ref=e201]:
              - text: Release management
              - generic [ref=e203]: 4.8 yrs
            - listitem [ref=e204]:
              - text: QA engineering
              - generic [ref=e206]: 10.2 yrs
            - listitem [ref=e207]:
              - text: QA and automation lead
              - generic [ref=e209]: 4.8 yrs
          - paragraph [ref=e210]: Computed from the role dates on the CV. QA and lead roles together span 14.9 yrs.
        - generic [ref=e212]:
          - heading "Years by country" [level=3] [ref=e213]
          - generic [ref=e214]:
            - generic [ref=e215]: Egypt
            - generic [ref=e218]: 12.8 yrs
          - generic [ref=e219]:
            - generic [ref=e220]: Germany
            - generic [ref=e223]: 6.9 yrs
          - generic [ref=e224]:
            - generic [ref=e225]: Trinidad and Tobago
            - generic [ref=e228]: 1.4 yrs
          - paragraph [ref=e229]: Cairo and Alexandria, Port of Spain, Munich.
    - generic [ref=e230]:
      - generic [ref=e231]:
        - generic [ref=e232]: Toolbox
        - heading "Skills, grouped the way the work is done" [level=2] [ref=e233]
      - generic [ref=e235]:
        - generic [ref=e236]:
          - button "All" [ref=e237] [cursor=pointer]
          - button "Web automation" [ref=e238] [cursor=pointer]
          - button "Manual testing" [ref=e239] [cursor=pointer]
          - button "Mobile" [ref=e240] [cursor=pointer]
          - button "API" [ref=e241] [cursor=pointer]
          - button "Database" [ref=e242] [cursor=pointer]
          - button "CI/CD and tools" [ref=e243] [cursor=pointer]
          - button "Languages" [ref=e244] [cursor=pointer]
          - button "Performance and monitoring" [ref=e245] [cursor=pointer]
          - button "AI coding tools" [ref=e246] [cursor=pointer]
        - textbox "Search skills" [ref=e247]:
          - /placeholder: Search a tool, for example Jenkins
        - generic [ref=e248]:
          - generic [ref=e249]:
            - generic [ref=e250]: Web automation
            - generic [ref=e252]:
              - button "Playwright (JavaScript/TypeScript)" [ref=e253] [cursor=pointer]
              - button "Selenium" [ref=e254] [cursor=pointer]
              - button "SHAFT Engine" [ref=e255] [cursor=pointer]
              - button "TDD/BDD" [ref=e256] [cursor=pointer]
              - button "Cypress" [ref=e257] [cursor=pointer]
              - button "Robot Framework" [ref=e258] [cursor=pointer]
              - button "UiPath" [ref=e259] [cursor=pointer]
            - paragraph [ref=e260]: "Cypress, Robot Framework and UiPath: hands-on projects, built with AI assistance."
          - generic [ref=e261]:
            - generic [ref=e262]: Manual testing
            - generic [ref=e264]:
              - button "Functional" [ref=e265] [cursor=pointer]
              - button "Regression" [ref=e266] [cursor=pointer]
              - button "Integration" [ref=e267] [cursor=pointer]
              - button "System" [ref=e268] [cursor=pointer]
              - button "End-to-end" [ref=e269] [cursor=pointer]
              - button "Smoke" [ref=e270] [cursor=pointer]
              - button "Sanity" [ref=e271] [cursor=pointer]
              - button "Exploratory" [ref=e272] [cursor=pointer]
              - button "UAT" [ref=e273] [cursor=pointer]
              - button "Risk-based design" [ref=e274] [cursor=pointer]
          - generic [ref=e275]:
            - generic [ref=e276]: Mobile
            - generic [ref=e278]:
              - button "Appium" [ref=e279] [cursor=pointer]
              - button "Maestro" [ref=e280] [cursor=pointer]
              - button "Mobilewright" [ref=e281] [cursor=pointer]
              - button "Espresso" [ref=e282] [cursor=pointer]
              - button "XCUITest" [ref=e283] [cursor=pointer]
              - button "Detox" [ref=e284] [cursor=pointer]
            - paragraph [ref=e285]: "Maestro to Detox: hands-on projects, built with AI assistance."
          - generic [ref=e286]:
            - generic [ref=e287]: API
            - generic [ref=e289]:
              - button "REST APIs" [ref=e290] [cursor=pointer]
              - button "Postman" [ref=e291] [cursor=pointer]
              - button "REST Assured" [ref=e292] [cursor=pointer]
              - button "Playwright API" [ref=e293] [cursor=pointer]
            - paragraph [ref=e294]: "Postman, REST Assured and Playwright: personal projects built with AI assistance."
          - generic [ref=e295]:
            - generic [ref=e296]: Database
            - generic [ref=e298]:
              - button "MariaDB" [ref=e299] [cursor=pointer]
              - button "Oracle DB" [ref=e300] [cursor=pointer]
              - button "SQL" [ref=e301] [cursor=pointer]
              - button "Data validation" [ref=e302] [cursor=pointer]
              - button "Migration testing" [ref=e303] [cursor=pointer]
          - generic [ref=e304]:
            - generic [ref=e305]: CI/CD and tools
            - generic [ref=e307]:
              - button "Jenkins" [ref=e308] [cursor=pointer]
              - button "GitHub Actions" [ref=e309] [cursor=pointer]
              - button "Azure DevOps" [ref=e310] [cursor=pointer]
              - button "Git" [ref=e311] [cursor=pointer]
              - button "Docker" [ref=e312] [cursor=pointer]
              - button "Allure" [ref=e313] [cursor=pointer]
              - button "Jira/Xray" [ref=e314] [cursor=pointer]
              - button "TestRail" [ref=e315] [cursor=pointer]
              - button "Confluence" [ref=e316] [cursor=pointer]
          - generic [ref=e317]:
            - generic [ref=e318]: Languages
            - generic [ref=e320]:
              - button "Java" [ref=e321] [cursor=pointer]
              - button "JavaScript" [ref=e322] [cursor=pointer]
              - button "TypeScript" [ref=e323] [cursor=pointer]
          - generic [ref=e324]:
            - generic [ref=e325]: Performance and monitoring
            - generic [ref=e327]:
              - button "JMeter" [ref=e328] [cursor=pointer]
              - button "Grafana" [ref=e329] [cursor=pointer]
              - button "Linux (basic)" [ref=e330] [cursor=pointer]
          - generic [ref=e331]:
            - generic [ref=e332]: AI coding tools
            - generic [ref=e334]:
              - button "Claude Code" [ref=e335] [cursor=pointer]
              - button "GitHub Copilot" [ref=e336] [cursor=pointer]
    - generic [ref=e337]:
      - generic [ref=e338]:
        - generic [ref=e339]: AI in the work
        - heading "AI helps draft. A person decides." [level=2] [ref=e340]
      - generic [ref=e343]:
        - generic [ref=e344]:
          - generic [ref=e345]: Draft
          - paragraph [ref=e347]: Claude Code and GitHub Copilot draft Playwright specs, page objects and test data from a requirement or a bug report. The draft is a starting point.
        - generic [ref=e348]:
          - generic [ref=e349]: Review before merge
          - paragraph [ref=e351]: Each generated test is read like any pull request. Does it assert a business outcome and not just that a page loaded? Are the locators stable? Is any data hard-coded? Does it pass repeatedly, not once?
        - generic [ref=e352]:
          - generic [ref=e353]: Triage
          - paragraph [ref=e355]: AI summarises failing logs and traces to find the likely cause faster. A person decides if it is a product bug, a test bug or an environment problem.
        - generic [ref=e356]:
          - generic [ref=e357]: Guidelines
          - paragraph [ref=e359]: The team writes testing guidelines with AI assistance.
        - generic [ref=e360]:
          - generic [ref=e361]: Guardrails
          - paragraph [ref=e363]: No card numbers or customer data go into prompts. Nothing AI-written reaches the regression suite without a human review.
    - generic [ref=e364]:
      - generic [ref=e365]:
        - generic [ref=e366]: Live test
        - heading "Real checks, run in your browser" [level=2] [ref=e367]
      - generic [ref=e369]:
        - paragraph [ref=e370]: "These run on your device when you press the button. Nothing is simulated: each result is read from the page you are looking at, and a failed check shows as failed."
        - paragraph [ref=e371]:
          - text: The code under each check is the real Playwright spec for the same behavior, read from the repository (e2e/tests). Playwright runs in CI on every push, not in your browser.
          - link "Latest CI report (Allure)" [ref=e372] [cursor=pointer]:
            - /url: https://mghazalde.github.io/cv-website/latest/
          - text: ·
          - link "All specs on GitHub" [ref=e373] [cursor=pointer]:
            - /url: https://github.com/mghazalde/cv-website/tree/main/e2e/tests
        - generic [ref=e374]:
          - generic [ref=e375]:
            - generic [ref=e377]: "checks: cv-site"
            - button "Run tests" [ref=e378] [cursor=pointer]
          - log [ref=e379]:
            - generic [ref=e380]: $ cvtest run --all
          - generic [ref=e382]:
            - generic [ref=e383]: not run yet
            - generic [ref=e384]: results come from this page, live
    - generic [ref=e385]:
      - generic [ref=e386]:
        - generic [ref=e387]: Performance
        - heading "Load test results, measured with JMeter" [level=2] [ref=e388]
      - generic [ref=e390]:
        - paragraph [ref=e391]: "A real Apache JMeter test plan runs against this site in GitHub Actions every day and on every change. The charts below are drawn from the stored results of those runs. Nothing is invented: if no results can be loaded, this section says so."
        - generic [ref=e392]:
          - generic [ref=e393]:
            - generic [ref=e394]: 54 ms
            - text: average
          - generic [ref=e395]:
            - generic [ref=e396]: 184 ms
            - text: 95th percentile
          - generic [ref=e397]:
            - generic [ref=e398]: 418 ms
            - text: slowest
          - generic [ref=e399]:
            - generic [ref=e400]: 0 %
            - text: errors
          - generic [ref=e401]:
            - generic [ref=e402]: "120"
            - text: requests
        - heading "Response time per run (ms)" [level=3] [ref=e403]
        - img "Response time per run (ms)" [ref=e404]:
          - generic [ref=e405]: "0"
          - generic [ref=e406]: "250"
          - generic [ref=e407]: "500"
          - generic [ref=e408]: "750"
          - generic [ref=e409]: "1000"
          - 'generic "8 Dec 2026, 13:51 UTC: 94 ms" [ref=e412]'
          - 'generic "8 Dec 2026, 14:27 UTC: 139 ms" [ref=e413]'
          - 'generic "8 Dec 2026, 16:45 UTC: 98 ms" [ref=e414]'
          - 'generic "8 Dec 2026, 18:53 UTC: 70 ms" [ref=e415]'
          - 'generic "8 Dec 2026, 19:05 UTC: 205 ms" [ref=e416]'
          - 'generic "8 Dec 2026, 19:16 UTC: 295 ms" [ref=e417]'
          - 'generic "8 Dec 2026, 19:49 UTC: 68 ms" [ref=e418]'
          - 'generic "8 Dec 2026, 20:16 UTC: 122 ms" [ref=e419]'
          - 'generic "8 Dec 2026, 21:07 UTC: 62 ms" [ref=e420]'
          - 'generic "9 Dec 2026, 03:36 UTC: 67 ms" [ref=e421]'
          - 'generic "9 Dec 2026, 04:01 UTC: 64 ms" [ref=e422]'
          - 'generic "9 Dec 2026, 07:54 UTC: 82 ms" [ref=e423]'
          - 'generic "9 Dec 2026, 07:58 UTC: 73 ms" [ref=e424]'
          - 'generic "9 Dec 2026, 08:59 UTC: 77 ms" [ref=e425]'
          - 'generic "9 Dec 2026, 09:14 UTC: 59 ms" [ref=e426]'
          - 'generic "9 Dec 2026, 15:09 UTC: 69 ms" [ref=e427]'
          - 'generic "11 Dec 2026, 19:14 UTC: 78 ms" [ref=e428]'
          - 'generic "11 Dec 2026, 19:47 UTC: 86 ms" [ref=e429]'
          - 'generic "12 Dec 2026, 15:09 UTC: 104 ms" [ref=e430]'
          - 'generic "14 Dec 2026, 11:05 UTC: 117 ms" [ref=e431]'
          - 'generic "14 Dec 2026, 11:19 UTC: 82 ms" [ref=e432]'
          - 'generic "15 Dec 2026, 09:33 UTC: 86 ms" [ref=e433]'
          - 'generic "15 Dec 2026, 10:05 UTC: 51 ms" [ref=e434]'
          - 'generic "20 Dec 2026, 11:15 UTC: 68 ms" [ref=e435]'
          - 'generic "20 Dec 2026, 15:23 UTC: 527 ms" [ref=e436]'
          - 'generic "20 Dec 2026, 15:42 UTC: 108 ms" [ref=e437]'
          - 'generic "20 Dec 2026, 16:06 UTC: 363 ms" [ref=e438]'
          - 'generic "20 Dec 2026, 18:29 UTC: 116 ms" [ref=e439]'
          - 'generic "20 Dec 2026, 18:56 UTC: 82 ms" [ref=e440]'
          - 'generic "20 Dec 2026, 19:09 UTC: 184 ms" [ref=e441]'
          - 'generic "8 Dec 2026, 13:51 UTC: 40 ms" [ref=e442]'
          - 'generic "8 Dec 2026, 14:27 UTC: 62 ms" [ref=e443]'
          - 'generic "8 Dec 2026, 16:45 UTC: 55 ms" [ref=e444]'
          - 'generic "8 Dec 2026, 18:53 UTC: 39 ms" [ref=e445]'
          - 'generic "8 Dec 2026, 19:05 UTC: 64 ms" [ref=e446]'
          - 'generic "8 Dec 2026, 19:16 UTC: 99 ms" [ref=e447]'
          - 'generic "8 Dec 2026, 19:49 UTC: 44 ms" [ref=e448]'
          - 'generic "8 Dec 2026, 20:16 UTC: 55 ms" [ref=e449]'
          - 'generic "8 Dec 2026, 21:07 UTC: 49 ms" [ref=e450]'
          - 'generic "9 Dec 2026, 03:36 UTC: 39 ms" [ref=e451]'
          - 'generic "9 Dec 2026, 04:01 UTC: 41 ms" [ref=e452]'
          - 'generic "9 Dec 2026, 07:54 UTC: 42 ms" [ref=e453]'
          - 'generic "9 Dec 2026, 07:58 UTC: 39 ms" [ref=e454]'
          - 'generic "9 Dec 2026, 08:59 UTC: 69 ms" [ref=e455]'
          - 'generic "9 Dec 2026, 09:14 UTC: 38 ms" [ref=e456]'
          - 'generic "9 Dec 2026, 15:09 UTC: 36 ms" [ref=e457]'
          - 'generic "11 Dec 2026, 19:14 UTC: 48 ms" [ref=e458]'
          - 'generic "11 Dec 2026, 19:47 UTC: 39 ms" [ref=e459]'
          - 'generic "12 Dec 2026, 15:09 UTC: 44 ms" [ref=e460]'
          - 'generic "14 Dec 2026, 11:05 UTC: 40 ms" [ref=e461]'
          - 'generic "14 Dec 2026, 11:19 UTC: 33 ms" [ref=e462]'
          - 'generic "15 Dec 2026, 09:33 UTC: 45 ms" [ref=e463]'
          - 'generic "15 Dec 2026, 10:05 UTC: 32 ms" [ref=e464]'
          - 'generic "20 Dec 2026, 11:15 UTC: 35 ms" [ref=e465]'
          - 'generic "20 Dec 2026, 15:23 UTC: 115 ms" [ref=e466]'
          - 'generic "20 Dec 2026, 15:42 UTC: 45 ms" [ref=e467]'
          - 'generic "20 Dec 2026, 16:06 UTC: 86 ms" [ref=e468]'
          - 'generic "20 Dec 2026, 18:29 UTC: 49 ms" [ref=e469]'
          - 'generic "20 Dec 2026, 18:56 UTC: 42 ms" [ref=e470]'
          - 'generic "20 Dec 2026, 19:09 UTC: 54 ms" [ref=e471]'
          - generic [ref=e472]: 8 Dec 13:51
          - generic [ref=e473]: 9 Dec 04:01
          - generic [ref=e474]: 14 Dec 11:05
          - generic [ref=e475]: 20 Dec 19:09
        - generic [ref=e476]:
          - generic [ref=e477]: Average
          - generic [ref=e479]: 95th percentile
          - generic [ref=e481]: UTC
        - heading "Latest run by request (ms)" [level=3] [ref=e482]
        - img "Latest run by request (ms)" [ref=e483]:
          - generic [ref=e484]:
            - generic [ref=e485]: CV PDF (DE)
            - generic [ref=e489]: 41 / 86 ms
          - generic [ref=e490]:
            - generic [ref=e491]: CV PDF (EN)
            - generic [ref=e495]: 33 / 55 ms
          - generic [ref=e496]:
            - generic [ref=e497]: Favicon
            - generic [ref=e501]: 67 / 268 ms
          - generic [ref=e502]:
            - generic [ref=e503]: Home page
            - generic [ref=e507]: 81 / 247 ms
          - generic [ref=e508]:
            - generic [ref=e509]: Link preview image
            - generic [ref=e513]: 50 / 124 ms
        - paragraph [ref=e514]:
          - text: "Latest run: 20 Dec 2026, 19:09 UTC · Apache JMeter 5.6.3 · via GitHub Actions · Target: mohamed-ghazal.pages.dev · 30 runs ·"
          - link "View this run on GitHub" [ref=e515] [cursor=pointer]:
            - /url: https://github.com/mghazalde/cv-website/actions/runs/50667670271
          - text: Measured from the test runner, not from your device.
    - generic [ref=e516]:
      - generic [ref=e517]:
        - generic [ref=e518]: Domain
        - heading "Payments, from the terminal to the switch" [level=2] [ref=e519]
      - generic [ref=e521]:
        - generic [ref=e522]:
          - button "ISO 8583" [ref=e523] [cursor=pointer]
          - button "ACH" [ref=e524] [cursor=pointer]
          - button "SWIFT" [ref=e525] [cursor=pointer]
          - button "Core Banking" [ref=e526] [cursor=pointer]
          - button "Card issuing" [ref=e527] [cursor=pointer]
          - button "Acquiring" [ref=e528] [cursor=pointer]
          - button "Visa" [ref=e529] [cursor=pointer]
          - button "Mastercard" [ref=e531] [cursor=pointer]
          - button "Diners" [ref=e533] [cursor=pointer]
          - button "American Express" [ref=e535] [cursor=pointer]
          - button "Card management" [ref=e537] [cursor=pointer]
          - button "Money transfer" [ref=e538] [cursor=pointer]
          - button "POS terminals" [ref=e539] [cursor=pointer]
          - button "ATM" [ref=e540] [cursor=pointer]
        - paragraph [ref=e541]: Tap a topic to see where it shows up in the work.
    - generic [ref=e542]:
      - generic [ref=e543]:
        - generic [ref=e544]: Selected projects
        - heading "Eight projects across banking and payments" [level=2] [ref=e545]
      - generic [ref=e546]:
        - button "01 Selenium-to-Playwright Migration Migration of 1,500 automated regression scripts using JavaScript and TypeScript. Problem Regression on Selenium/SHAFT took three hours per run. Work Migrated 1,500 regression scripts to Playwright. Automated 80% of UI regression and 100% of API regression. API tests also run in Playwright, next to an in-house transaction-testing tool. Tools Playwright, JavaScript, TypeScript, Selenium/SHAFT (before), Allure reports, CI on every pull request Result Runtime cut by 75%, from three hours to 45 minutes. Flaky-test rate 3%." [ref=e548] [cursor=pointer]:
          - generic [ref=e549]: "01"
          - generic [ref=e550]: Selenium-to-Playwright Migration
          - generic [ref=e551]: Migration of 1,500 automated regression scripts using JavaScript and TypeScript.
          - generic:
            - generic [ref=e552]:
              - generic [ref=e553]: Problem
              - generic [ref=e554]: Regression on Selenium/SHAFT took three hours per run.
            - generic [ref=e555]:
              - generic [ref=e556]: Work
              - generic [ref=e557]: Migrated 1,500 regression scripts to Playwright. Automated 80% of UI regression and 100% of API regression. API tests also run in Playwright, next to an in-house transaction-testing tool.
            - generic [ref=e558]:
              - generic [ref=e559]: Tools
              - generic [ref=e560]: Playwright, JavaScript, TypeScript, Selenium/SHAFT (before), Allure reports, CI on every pull request
            - generic [ref=e561]:
              - generic [ref=e562]: Result
              - generic [ref=e563]: Runtime cut by 75%, from three hours to 45 minutes. Flaky-test rate 3%.
        - button "02 Ria Money Transfer Manual mobile application testing and automation of test workflows using Appium. Problem A regression suite was required before every merge. Work Picked the edge cases first and automated them. The automated cases run in the pipeline, and more cases are added gradually. Manual mobile application testing, then automation of the test workflows. Functional and regression tests for 12 releases per year. Tools Appium Result The project now has an approved pipeline." [ref=e565] [cursor=pointer]:
          - generic [ref=e566]: "02"
          - generic [ref=e567]: Ria Money Transfer
          - generic [ref=e568]: Manual mobile application testing and automation of test workflows using Appium.
          - generic:
            - generic [ref=e569]:
              - generic [ref=e570]: Problem
              - generic [ref=e571]: A regression suite was required before every merge.
            - generic [ref=e572]:
              - generic [ref=e573]: Work
              - generic [ref=e574]: Picked the edge cases first and automated them. The automated cases run in the pipeline, and more cases are added gradually. Manual mobile application testing, then automation of the test workflows. Functional and regression tests for 12 releases per year.
            - generic [ref=e575]:
              - generic [ref=e576]: Tools
              - generic [ref=e577]: Appium
            - generic [ref=e578]:
              - generic [ref=e579]: Result
              - generic [ref=e580]: The project now has an approved pipeline.
        - button "03 epay Green Card Manual mobile application testing and Appium test automation. Problem A regression suite was required before every merge. Work Picked the edge cases first and automated them. The automated cases run in the pipeline, and more cases are added gradually. Manual mobile application testing and Appium test automation. Web automation with Playwright. Tools Appium, Playwright Result The project now has an approved pipeline." [ref=e582] [cursor=pointer]:
          - generic [ref=e583]: "03"
          - generic [ref=e584]: epay Green Card
          - generic [ref=e585]: Manual mobile application testing and Appium test automation.
          - generic:
            - generic [ref=e586]:
              - generic [ref=e587]: Problem
              - generic [ref=e588]: A regression suite was required before every merge.
            - generic [ref=e589]:
              - generic [ref=e590]: Work
              - generic [ref=e591]: Picked the edge cases first and automated them. The automated cases run in the pipeline, and more cases are added gradually. Manual mobile application testing and Appium test automation. Web automation with Playwright.
            - generic [ref=e592]:
              - generic [ref=e593]: Tools
              - generic [ref=e594]: Appium, Playwright
            - generic [ref=e595]:
              - generic [ref=e596]: Result
              - generic [ref=e597]: The project now has an approved pipeline.
        - button "04 Piraeus Bank Card Management System UAT of card management functionality and business workflows. Problem Card management functionality had to be accepted against the business workflows. Work User acceptance testing (UAT) of the card management functionality and the business workflows. Tools Playwright, Postman Result We were able to deliver after UAT and implementing a test automation framework." [ref=e599] [cursor=pointer]:
          - generic [ref=e600]: "04"
          - generic [ref=e601]: Piraeus Bank Card Management System
          - generic [ref=e602]: UAT of card management functionality and business workflows.
          - generic:
            - generic [ref=e603]:
              - generic [ref=e604]: Problem
              - generic [ref=e605]: Card management functionality had to be accepted against the business workflows.
            - generic [ref=e606]:
              - generic [ref=e607]: Work
              - generic [ref=e608]: User acceptance testing (UAT) of the card management functionality and the business workflows.
            - generic [ref=e609]:
              - generic [ref=e610]: Tools
              - generic [ref=e611]: Playwright, Postman
            - generic [ref=e612]:
              - generic [ref=e613]: Result
              - generic [ref=e614]: We were able to deliver after UAT and implementing a test automation framework.
        - button "05 SIMO Payment Switch Functional and integration testing of payment transaction processing. Problem UAT had to be done on the bank's POS, and the bank shipped only one POS. Work Connected the POS to the system, ran the tests and fixed the configurations. Tools Real POS machines, JMeter, Mastercard and Visa simulators. Result Resolved the issues and delivered on time." [ref=e616] [cursor=pointer]:
          - generic [ref=e617]: "05"
          - generic [ref=e618]: SIMO Payment Switch
          - generic [ref=e619]: Functional and integration testing of payment transaction processing.
          - generic:
            - generic [ref=e620]:
              - generic [ref=e621]: Problem
              - generic [ref=e622]: UAT had to be done on the bank's POS, and the bank shipped only one POS.
            - generic [ref=e623]:
              - generic [ref=e624]: Work
              - generic [ref=e625]: Connected the POS to the system, ran the tests and fixed the configurations.
            - generic [ref=e626]:
              - generic [ref=e627]: Tools
              - generic [ref=e628]: Real POS machines, JMeter, Mastercard and Visa simulators.
            - generic [ref=e629]:
              - generic [ref=e630]: Result
              - generic [ref=e631]: Resolved the issues and delivered on time.
        - button "06 OMV Payment System Functional testing and UAT, including POS terminal pilots at fuel stations. Problem The release time was tight and UAT had to be done quickly, but on OMV's own software. Work Loaded OMV's software onto our POS and tested all scenarios in-house. Functional testing and UAT, including POS terminal pilots at fuel stations. Tools Real POS machines connected to our switch. Result Project successfully delivered after UAT, pilot testing and defect fixes." [ref=e633] [cursor=pointer]:
          - generic [ref=e634]: "06"
          - generic [ref=e635]: OMV Payment System
          - generic [ref=e636]: Functional testing and UAT, including POS terminal pilots at fuel stations.
          - generic:
            - generic [ref=e637]:
              - generic [ref=e638]: Problem
              - generic [ref=e639]: The release time was tight and UAT had to be done quickly, but on OMV's own software.
            - generic [ref=e640]:
              - generic [ref=e641]: Work
              - generic [ref=e642]: Loaded OMV's software onto our POS and tested all scenarios in-house. Functional testing and UAT, including POS terminal pilots at fuel stations.
            - generic [ref=e643]:
              - generic [ref=e644]: Tools
              - generic [ref=e645]: Real POS machines connected to our switch.
            - generic [ref=e646]:
              - generic [ref=e647]: Result
              - generic [ref=e648]: Project successfully delivered after UAT, pilot testing and defect fixes.
        - button "07 Sybase-to-Oracle Migration Database migration testing, data validation and application regression testing. Problem A database had to be migrated from Sybase to Oracle without breaking the data or the application. Work Database migration testing, data validation and application regression testing. Tools Sybase, Oracle Result Honor Award for completing the Sybase-to-Oracle database migration project." [ref=e650] [cursor=pointer]:
          - generic [ref=e651]: "07"
          - generic [ref=e652]: Sybase-to-Oracle Migration
          - generic [ref=e653]: Database migration testing, data validation and application regression testing.
          - generic:
            - generic [ref=e654]:
              - generic [ref=e655]: Problem
              - generic [ref=e656]: A database had to be migrated from Sybase to Oracle without breaking the data or the application.
            - generic [ref=e657]:
              - generic [ref=e658]: Work
              - generic [ref=e659]: Database migration testing, data validation and application regression testing.
            - generic [ref=e660]:
              - generic [ref=e661]: Tools
              - generic [ref=e662]: Sybase, Oracle
            - generic [ref=e663]:
              - generic [ref=e664]: Result
              - generic [ref=e665]: Honor Award for completing the Sybase-to-Oracle database migration project.
        - button "08 RBL Bank UAT Acceptance testing against banking business requirements. Problem The bank had 6,500 test cases to run manually in UAT for core banking. Work Helped filter the test cases and run them manually. Also helped test third-party apps and did test design for a SWIFT solution and an automatic signature verification solution. Tools C#, Coded UI Result Delivered a proof of concept for automating a desktop core banking app built with C# and Coded UI." [ref=e667] [cursor=pointer]:
          - generic [ref=e668]: "08"
          - generic [ref=e669]: RBL Bank UAT
          - generic [ref=e670]: Acceptance testing against banking business requirements.
          - generic:
            - generic [ref=e671]:
              - generic [ref=e672]: Problem
              - generic [ref=e673]: The bank had 6,500 test cases to run manually in UAT for core banking.
            - generic [ref=e674]:
              - generic [ref=e675]: Work
              - generic [ref=e676]: Helped filter the test cases and run them manually. Also helped test third-party apps and did test design for a SWIFT solution and an automatic signature verification solution.
            - generic [ref=e677]:
              - generic [ref=e678]: Tools
              - generic [ref=e679]: C#, Coded UI
            - generic [ref=e680]:
              - generic [ref=e681]: Result
              - generic [ref=e682]: Delivered a proof of concept for automating a desktop core banking app built with C# and Coded UI.
    - generic [ref=e683]:
      - generic [ref=e684]:
        - generic [ref=e685]: Credentials
        - heading "Certified, educated, multilingual" [level=2] [ref=e686]
      - generic [ref=e687]:
        - generic [ref=e689]:
          - heading "Certifications and education" [level=3] [ref=e690]
          - list [ref=e691]:
            - listitem [ref=e692]: ISTQB Certified Tester Foundation Level (CTFL)
            - listitem [ref=e693]: ITIL v3 Foundation Certificate in IT Service Management
            - listitem [ref=e694]: B.Sc. Mechanical Power Engineering, Alexandria University, Dec 2004
          - heading "Recognition" [level=3] [ref=e695]
          - list [ref=e696]:
            - listitem [ref=e697]: Honor Award for completing the Sybase-to-Oracle database migration project.
            - listitem [ref=e698]: Coordinated CMMI audit preparation, supporting progression from Maturity Level 3 to Level 5.
        - generic [ref=e700]:
          - heading "Languages" [level=3] [ref=e701]
          - generic [ref=e702]:
            - generic [ref=e703]: Arabic
            - generic [ref=e706]: Native
          - generic [ref=e707]:
            - generic [ref=e708]: English
            - generic [ref=e711]: Advanced
          - generic [ref=e712]:
            - generic [ref=e713]: German
            - generic [ref=e716]: Intermediate (B1)
          - heading "Contact" [level=3] [ref=e717]
          - list [ref=e718]:
            - listitem [ref=e719]: Munich, Germany (CET / CEST)
            - listitem [ref=e720]:
              - link "Send an email" [ref=e721] [cursor=pointer]:
                - /url: mailto:m.aa.ghazal@gmail.com
                - generic [ref=e726]: m.aa.ghazal@gmail.com
            - listitem [ref=e727]:
              - link "LinkedIn profile" [ref=e728] [cursor=pointer]:
                - /url: https://www.linkedin.com/in/mohamed-ghazal-309595194
                - generic [ref=e734]: mohamed-ghazal-309595194
            - listitem [ref=e735]:
              - link "GitHub profile" [ref=e736] [cursor=pointer]:
                - /url: https://github.com/mghazalde
                - generic [ref=e741]: mghazalde
            - listitem [ref=e742]:
              - link "Download CV (PDF)" [ref=e743] [cursor=pointer]:
                - /url: /Mohamed_Ghazal_CV.pdf
    - contentinfo [ref=e749]:
      - paragraph [ref=e750]: Mohamed Ghazal
  - link "Download CV (PDF)" [ref=e751] [cursor=pointer]:
    - /url: /Mohamed_Ghazal_CV.pdf
```

# Test source

```ts
  130 | 
  131 |   test('NAV-ALIGN header content lines up with the page content, the control group ends at the right edge', async ({ site }) => {
  132 |     await site.nav.setViewport(1280, 800);
  133 |     await site.open();
  134 |     await site.home.waitForNavScript();
  135 |     const r = await site.nav.alignmentEdges();
  136 |     expect(Math.abs(r.left - r.hl)).toBeLessThanOrEqual(12);
  137 |     expect(Math.abs(r.right - r.hr)).toBeLessThanOrEqual(12);
  138 |   });
  139 | 
  140 |   test('NAV-NOBORDER icon buttons have no blue border', async ({ site }) => {
  141 |     for (const sel of ['#cv-lang', '#cv-lang button', '#cv-theme', '#cv-theme button', '.cv-navic']) {
  142 |       const w = await site.controls.borderTopWidth(sel);
  143 |       expect(w, sel).toBe(0);
  144 |     }
  145 |   });
  146 | 
  147 |   test('FAB-DL floating download button bottom right with tooltip', async ({ site }) => {
  148 |     await site.nav.setViewport(1280, 800);
  149 |     await site.open();
  150 |     const fab = site.home.downloadFab;
  151 |     await expect(fab).toBeVisible();
  152 |     await expect(fab).toHaveAttribute('aria-label', 'Download CV (PDF)');
  153 |     await expect(fab).toHaveAttribute('data-tip', 'Download CV (PDF)');
  154 |     const b = await site.home.downloadFabBox();
  155 |     expect(b.x + b.width).toBeGreaterThan(1280 - 40);
  156 |     expect(b.y + b.height).toBeGreaterThan(800 - 40);
  157 |     await fab.hover();
  158 |     await expect.poll(() => site.home.tooltipOpacity(fab)).toBe('1');
  159 |     await site.home.scrollToBottom();
  160 |     await expect(fab).toBeInViewport();
  161 |     await site.controls.toggleLanguage();
  162 |     await expect(fab).toHaveAttribute('href', '/Mohamed_Ghazal_CV_DE.pdf');
  163 |     await expect(fab).toHaveAttribute('data-tip', /Lebenslauf/);
  164 |   });
  165 | 
  166 |   test('NAV-MOB On the phone, language, theme and Apple Style sit at the right edge, menu at the left', async ({ site }) => {
  167 |     await site.nav.setViewport(390, 800);
  168 |     await site.open();
  169 |     await expect(site.nav.burger).toBeVisible();
  170 |     await expect(site.controls.themeBtn).toBeVisible();
  171 |     const r = await site.nav.phoneRects();
  172 |     expect(r.burger.left).toBeLessThan(24);
  173 |     expect(390 - r.style.right).toBeLessThan(20);
  174 |     expect(r.lang.right).toBeLessThanOrEqual(r.theme.left + 1);
  175 |     expect(r.theme.right).toBeLessThanOrEqual(r.style.left + 1);
  176 |     expect(r.lang.left).toBeGreaterThan(r.burger.right + 60);
  177 |   });
  178 | 
  179 |   test('MOT-01 Scroll progress line grows with the page', async ({ site }) => {
  180 |     await site.home.waitForNavScript();
  181 |     await expect(site.nav.progress).toBeAttached();
  182 |     expect(await site.nav.progressScale()).toBeLessThan(0.05);
  183 |     await site.nav.scrollToBottom();
  184 |     await expect.poll(() => site.nav.progressScale()).toBeGreaterThan(0.95);
  185 |   });
  186 | 
  187 |   test('MOT-02 Hero entrance ends fully visible, and is off with reduced motion', async ({ browser }) => {
  188 |     const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  189 |     const reduced = new CvSite(await ctx.newPage());
  190 |     await reduced.open();
  191 |     expect(await reduced.home.headingAnimationName()).toBe('none');
  192 |     await ctx.close();
  193 |     const ctx2 = await browser.newContext({ reducedMotion: 'no-preference' });
  194 |     const full = new CvSite(await ctx2.newPage());
  195 |     await full.open();
  196 |     await full.page.waitForTimeout(1600);
  197 |     for (const el of [full.home.heading, full.home.heroPipe]) expect(await full.home.opacityOf(el)).toBe('1');
  198 |     await ctx2.close();
  199 |   });
  200 | 
  201 |   test('NAV-ICON toggle buttons are icon-only and reflect the current state', async ({ site }) => {
  202 |     const { langBtn: lang, themeBtn: thm } = site.controls;
  203 |     await expect(site.home.html).toHaveAttribute('lang', 'en');
  204 |     await expect(thm).toHaveAttribute('aria-label', /Dark mode on/);
  205 |     await expect(thm.locator('svg')).toBeVisible();
  206 |     // no visible words: the text is visually hidden (font-size 0 / clipped)
  207 |     expect(await site.controls.langFontSize()).toBe('0px');
  208 |     expect(await site.controls.themeLabelWidth()).toBeLessThanOrEqual(1);
  209 |     await site.controls.toggleTheme();
  210 |     await expect(thm).toHaveAttribute('aria-label', /Light mode on/);
  211 |     await site.controls.toggleLanguage();
  212 |     await expect(site.home.html).toHaveAttribute('lang', 'de');
  213 |     await expect(lang).toHaveAttribute('lang', 'en');
  214 |   });
  215 | 
  216 |   test('NAV-STICKY bar stays visible while scrolling', async ({ site }) => {
  217 |     await site.nav.scrollToMiddle();
  218 |     await expect(site.nav.bar).toBeInViewport({ ratio: 1 });
  219 |     expect(await site.nav.topY()).toBeLessThanOrEqual(1);
  220 |     await expect(site.controls.langBtn).toBeInViewport();
  221 |     await expect(site.controls.themeBtn).toBeInViewport();
  222 |   });
  223 | 
  224 |   test('NAV-FIXED bar stays pinned in a phone with desktop-site mode (touch, 980px wide)', async ({ browser }) => {
  225 |     const ctx = await browser.newContext({ viewport: { width: 980, height: 1750 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  226 |     const site = new CvSite(await ctx.newPage());
  227 |     await site.open();
  228 |     expect(await site.nav.position()).toBe('fixed');
  229 |     // nothing is hidden under the bar at the top of the page
> 230 |     expect(await site.home.gapUnderBar()).toBeGreaterThanOrEqual(-1);
      |                                           ^ Error: expect(received).toBeGreaterThanOrEqual(expected)
  231 |     for (const y of [400, 1800, 4000, 99999]) {
  232 |       await site.nav.scrollToY(y);
  233 |       await site.page.waitForTimeout(200);
  234 |       expect(await site.nav.top(), `nav top at scroll ${y}`).toBeLessThanOrEqual(1);
  235 |       await expect(site.nav.bar).toBeInViewport({ ratio: 1 });
  236 |     }
  237 |     await ctx.close();
  238 |   });
  239 | });
  240 | 
```