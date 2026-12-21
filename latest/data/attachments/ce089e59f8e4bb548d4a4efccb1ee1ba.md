# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 05-domain-projects-credentials-quality.spec.ts >> Responsive, keyboard and accessibility >> RSP-02 Desktop layout at 1280px
- Location: tests/05-domain-projects-credentials-quality.spec.ts:169:3

# Error details

```
TypeError: Cannot read properties of null (reading 'width')
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation "Sections" [ref=e4]:
      - link "Impact" [ref=e5] [cursor=pointer]:
        - /url: "#impact"
      - link "Career" [ref=e6] [cursor=pointer]:
        - /url: "#career"
      - link "Skills" [ref=e7] [cursor=pointer]:
        - /url: "#skills"
      - link "Live test" [ref=e8] [cursor=pointer]:
        - /url: "#tests"
      - link "Domain" [ref=e9] [cursor=pointer]:
        - /url: "#domain"
      - link "Projects" [ref=e10] [cursor=pointer]:
        - /url: "#projects"
      - link "Credentials" [ref=e11] [cursor=pointer]:
        - /url: "#more"
      - link "Contact" [ref=e12] [cursor=pointer]:
        - /url: "#contact"
      - generic [ref=e13]:
        - button "EN" [ref=e15] [cursor=pointer]
        - button "Dark mode on, switch to light" [ref=e17] [cursor=pointer]:
          - generic [ref=e20]: Dark
        - link "Interactive Portfolio" [ref=e21] [cursor=pointer]:
          - /url: /
    - banner [ref=e22]:
      - generic [ref=e23]:
        - generic [ref=e24]:
          - paragraph [ref=e25]: Classic Portfolio
          - heading "Mohamed Ghazal" [level=1] [ref=e26]
          - paragraph [ref=e27]: Senior QA Engineer, Test Automation Lead. Fintech and payments.
          - paragraph [ref=e28]: 1,500 tests migrated · 3 h → 45 min
          - paragraph [ref=e29]: ISTQB-certified, with 14+ years testing banking and payment systems. Hands-on in manual testing and Playwright automation, while leading a team of five. Based in Munich, German citizen, no visa sponsorship required.
          - generic [ref=e30]:
            - link "See the impact" [ref=e31] [cursor=pointer]:
              - /url: "#impact"
            - link "Explore the career" [ref=e32] [cursor=pointer]:
              - /url: "#career"
            - link "Contact" [ref=e33] [cursor=pointer]:
              - /url: "#contact"
        - generic "QA pipeline summary" [ref=e34]:
          - generic [ref=e35]:
            - generic [ref=e37]: "pipeline: qa-regression"
            - button "Replay pipeline" [ref=e38] [cursor=pointer]: Replay
          - list [ref=e39]:
            - listitem [ref=e40]:
              - generic [aria-hidden] [ref=e41]: •
              - generic [ref=e42]: Playwright suites
              - emphasis [ref=e43]: JavaScript / TypeScript
            - listitem [ref=e44]:
              - generic [ref=e45]: API regression
              - emphasis [ref=e46]: 100% automated
            - listitem [ref=e47]:
              - generic [ref=e48]: UI regression
              - emphasis [ref=e49]: 80% automated
            - listitem [ref=e50]:
              - generic [ref=e51]: Runs in CI
              - emphasis [ref=e52]: every pull request
            - listitem [ref=e53]:
              - generic [ref=e54]: Allure reports
              - emphasis [ref=e55]: built into the framework
            - listitem [ref=e56]:
              - generic [ref=e57]: Performance
              - emphasis [ref=e58]: JMeter + Grafana
          - generic [ref=e59]:
            - generic [ref=e60]: running…
            - generic [ref=e61]: 1,500 scripts migrated, 3 h → 45 min
      - generic [ref=e62]:
        - generic [ref=e63]:
          - generic [ref=e64]: 11+
          - generic [ref=e66]: years in QA
        - generic [ref=e67]:
          - generic [ref=e68]: "1167"
          - generic [ref=e69]: scripts migrated
        - generic [ref=e70]:
          - generic [ref=e71]: 58%
          - generic [ref=e73]: shorter regression runtime
        - generic [ref=e74]:
          - generic [ref=e75]: "4"
          - generic [ref=e76]: engineers led
        - generic [ref=e77]:
          - generic [ref=e78]: "9"
          - generic [ref=e79]: releases a year tested
    - generic [ref=e80]:
      - generic [ref=e81]:
        - generic [ref=e82]: Headline result
        - heading "1,500 regression scripts, three hours down to 45 minutes" [level=2] [ref=e83]
      - generic [ref=e85]:
        - generic [ref=e86]:
          - paragraph [ref=e87]: The suite was moved from Selenium/SHAFT to Playwright in JavaScript and TypeScript. Press run to replay both suites side by side, sped up. The clock shows simulated minutes.
          - button "Run both suites" [ref=e88] [cursor=pointer]
        - generic [ref=e89]: T + 180 min
        - generic [ref=e91]:
          - generic [ref=e92]: "Before: Selenium/SHAFT"
          - generic [ref=e93]: 180 min
        - generic [ref=e97]:
          - generic [ref=e98]: "After: Playwright"
          - generic [ref=e99]: 45 min
        - generic [ref=e102]:
          - generic [ref=e103]:
            - img "Flaky-test rate 3 percent" [ref=e104]:
              - generic [ref=e107]: 3%
            - generic [ref=e108]: flaky-test rate after the migration
          - generic [ref=e109]:
            - img "Runtime reduced by 75 percent" [ref=e110]:
              - generic [ref=e113]: "-75%"
            - generic [ref=e114]: runtime, 3 h to 45 min
    - generic [ref=e115]:
      - generic [ref=e116]:
        - generic [ref=e117]: Career
        - heading "Three countries, one steady path into QA leadership" [level=2] [ref=e118]
      - generic [ref=e120]:
        - group "Career timeline, select a role" [ref=e121]:
          - generic [ref=e122]:
            - generic [ref=e123]: "2005"
            - generic [ref=e124]: "2008"
            - generic [ref=e125]: "2011"
            - generic [ref=e126]: "2014"
            - generic [ref=e127]: "2017"
            - generic [ref=e128]: "2020"
            - generic [ref=e129]: "2023"
            - generic [ref=e130]: "2026"
          - generic [ref=e131]:
            - button "System and IT Engineer" [ref=e132] [cursor=pointer]
            - generic [ref=e133]: System and IT Engineer (2005–2007)
          - generic [ref=e134]:
            - button "Senior Configuration Controller and Release Manager" [ref=e135] [cursor=pointer]
            - generic [ref=e136]: Senior Configuration Controller and Release Manager (2007–2011)
          - generic [ref=e137]:
            - button "Senior Software Test Engineer" [ref=e138] [cursor=pointer]
            - generic [ref=e139]: Senior Software Test Engineer (2012–2018)
          - generic [ref=e140]:
            - button "Senior Functional Specialist / Resident Test Engineer" [ref=e141] [cursor=pointer]
            - generic [ref=e142]: Senior Functional Specialist / Resident Test Engineer (2018–2019)
          - generic [ref=e143]:
            - button "Senior Software Test Engineer" [ref=e144] [cursor=pointer]
            - generic [ref=e145]: Senior Software Test Engineer (2020–2022)
          - generic [ref=e146]:
            - button "Test Automation Team Lead" [ref=e147] [cursor=pointer]
            - generic [ref=e148]: Test Automation Team Lead (2022–present)
        - generic [ref=e149]:
          - button "Test Automation Team Lead (2022–present)" [ref=e150] [cursor=pointer]
          - button "Senior Software Test Engineer (2020–2022)" [ref=e151] [cursor=pointer]
          - button "Senior Functional Specialist / Resident Test Engineer (2018–2019)" [ref=e152] [cursor=pointer]
          - button "Senior Software Test Engineer (2012–2018)" [ref=e153] [cursor=pointer]
          - button "Senior Configuration Controller and Release Manager (2007–2011)" [ref=e154] [cursor=pointer]
          - button "System and IT Engineer (2005–2007)" [ref=e155] [cursor=pointer]
      - generic [ref=e156]:
        - generic [ref=e158]:
          - heading "Time by focus" [level=3] [ref=e159]
          - img "Share of career time by focus" [ref=e160]:
            - generic "IT support" [ref=e161]
            - generic "Release management" [ref=e162]
            - generic "QA engineering" [ref=e163]
            - generic "QA and automation lead" [ref=e164]
          - list [ref=e165]:
            - listitem [ref=e166]:
              - text: IT support
              - generic [ref=e168]: 1.5 yrs
            - listitem [ref=e169]:
              - text: Release management
              - generic [ref=e171]: 4.8 yrs
            - listitem [ref=e172]:
              - text: QA engineering
              - generic [ref=e174]: 10.2 yrs
            - listitem [ref=e175]:
              - text: QA and automation lead
              - generic [ref=e177]: 4.8 yrs
          - paragraph [ref=e178]: Computed from the role dates on the CV. QA and lead roles together span 14.9 yrs.
        - generic [ref=e180]:
          - heading "Years by country" [level=3] [ref=e181]
          - generic [ref=e182]:
            - generic [ref=e183]: Egypt
            - generic [ref=e186]: 12.8 yrs
          - generic [ref=e187]:
            - generic [ref=e188]: Germany
            - generic [ref=e191]: 6.9 yrs
          - generic [ref=e192]:
            - generic [ref=e193]: Trinidad and Tobago
            - generic [ref=e196]: 1.4 yrs
          - paragraph [ref=e197]: Cairo and Alexandria, Port of Spain, Munich.
    - generic [ref=e198]:
      - generic [ref=e199]:
        - generic [ref=e200]: Methodology
        - heading "Delivery and testing approaches" [level=2] [ref=e201]
      - list [ref=e204]:
        - listitem [ref=e205]:
          - heading "Agile/Scrum" [level=3] [ref=e206]
          - paragraph [ref=e207]: Short sprints with regular feedback and room to adapt.
        - listitem [ref=e208]:
          - heading "Waterfall" [level=3] [ref=e209]
          - paragraph [ref=e210]: Requirements, design, implementation and testing in sequence.
        - listitem [ref=e211]:
          - heading "Shift Left Testing" [level=3] [ref=e212]
          - paragraph [ref=e213]: Review requirements and acceptance criteria early; test as development begins.
    - generic [ref=e214]:
      - generic [ref=e215]:
        - generic [ref=e216]: Toolbox
        - heading "Skills, grouped the way the work is done" [level=2] [ref=e217]
      - generic [ref=e219]:
        - generic [ref=e220]:
          - button "All" [ref=e221] [cursor=pointer]
          - button "Web automation" [ref=e222] [cursor=pointer]
          - button "Manual testing" [ref=e223] [cursor=pointer]
          - button "Mobile" [ref=e224] [cursor=pointer]
          - button "API" [ref=e225] [cursor=pointer]
          - button "Database" [ref=e226] [cursor=pointer]
          - button "CI/CD and tools" [ref=e227] [cursor=pointer]
          - button "Languages" [ref=e228] [cursor=pointer]
          - button "Performance and monitoring" [ref=e229] [cursor=pointer]
          - button "AI coding tools" [ref=e230] [cursor=pointer]
        - textbox "Search skills" [ref=e231]:
          - /placeholder: Search a tool, for example Jenkins
        - generic [ref=e232]:
          - generic [ref=e233]:
            - generic [ref=e234]: Web automation
            - generic [ref=e236]:
              - button "Playwright (JavaScript/TypeScript)" [ref=e237] [cursor=pointer]
              - button "Selenium" [ref=e238] [cursor=pointer]
              - button "SHAFT Engine" [ref=e239] [cursor=pointer]
              - button "TDD/BDD" [ref=e240] [cursor=pointer]
              - button "Cypress" [ref=e241] [cursor=pointer]
              - button "Robot Framework" [ref=e242] [cursor=pointer]
              - button "UiPath" [ref=e243] [cursor=pointer]
            - paragraph [ref=e244]: "Cypress, Robot Framework and UiPath: hands-on projects, built with AI assistance."
          - generic [ref=e245]:
            - generic [ref=e246]: Manual testing
            - generic [ref=e248]:
              - button "Functional" [ref=e249] [cursor=pointer]
              - button "Regression" [ref=e250] [cursor=pointer]
              - button "Integration" [ref=e251] [cursor=pointer]
              - button "System" [ref=e252] [cursor=pointer]
              - button "End-to-end" [ref=e253] [cursor=pointer]
              - button "Smoke" [ref=e254] [cursor=pointer]
              - button "Sanity" [ref=e255] [cursor=pointer]
              - button "Exploratory" [ref=e256] [cursor=pointer]
              - button "UAT" [ref=e257] [cursor=pointer]
              - button "Risk-based design" [ref=e258] [cursor=pointer]
          - generic [ref=e259]:
            - generic [ref=e260]: Mobile
            - generic [ref=e262]:
              - button "Appium" [ref=e263] [cursor=pointer]
              - button "Maestro" [ref=e264] [cursor=pointer]
              - button "Mobilewright" [ref=e265] [cursor=pointer]
              - button "Espresso" [ref=e266] [cursor=pointer]
              - button "XCUITest" [ref=e267] [cursor=pointer]
              - button "Detox" [ref=e268] [cursor=pointer]
            - paragraph [ref=e269]: "Maestro to Detox: hands-on projects, built with AI assistance."
          - generic [ref=e270]:
            - generic [ref=e271]: API
            - generic [ref=e273]:
              - button "REST APIs" [ref=e274] [cursor=pointer]
              - button "Postman" [ref=e275] [cursor=pointer]
              - button "REST Assured" [ref=e276] [cursor=pointer]
              - button "Playwright API" [ref=e277] [cursor=pointer]
            - paragraph [ref=e278]: "Postman, REST Assured and Playwright: personal projects built with AI assistance."
          - generic [ref=e279]:
            - generic [ref=e280]: Database
            - generic [ref=e282]:
              - button "MariaDB" [ref=e283] [cursor=pointer]
              - button "Oracle DB" [ref=e284] [cursor=pointer]
              - button "SQL" [ref=e285] [cursor=pointer]
              - button "Data validation" [ref=e286] [cursor=pointer]
              - button "Migration testing" [ref=e287] [cursor=pointer]
          - generic [ref=e288]:
            - generic [ref=e289]: CI/CD and tools
            - generic [ref=e291]:
              - button "Jenkins" [ref=e292] [cursor=pointer]
              - button "GitHub Actions" [ref=e293] [cursor=pointer]
              - button "Azure DevOps" [ref=e294] [cursor=pointer]
              - button "Git" [ref=e295] [cursor=pointer]
              - button "Docker" [ref=e296] [cursor=pointer]
              - button "Allure" [ref=e297] [cursor=pointer]
              - button "Jira/Xray" [ref=e298] [cursor=pointer]
              - button "TestRail" [ref=e299] [cursor=pointer]
              - button "Confluence" [ref=e300] [cursor=pointer]
          - generic [ref=e301]:
            - generic [ref=e302]: Languages
            - generic [ref=e304]:
              - button "Java" [ref=e305] [cursor=pointer]
              - button "JavaScript" [ref=e306] [cursor=pointer]
              - button "TypeScript" [ref=e307] [cursor=pointer]
          - generic [ref=e308]:
            - generic [ref=e309]: Performance and monitoring
            - generic [ref=e311]:
              - button "JMeter" [ref=e312] [cursor=pointer]
              - button "Grafana" [ref=e313] [cursor=pointer]
              - button "Linux (basic)" [ref=e314] [cursor=pointer]
          - generic [ref=e315]:
            - generic [ref=e316]: AI coding tools
            - generic [ref=e318]:
              - button "Claude Code" [ref=e319] [cursor=pointer]
              - button "GitHub Copilot" [ref=e320] [cursor=pointer]
    - generic [ref=e321]:
      - generic [ref=e322]:
        - generic [ref=e323]: AI in the work
        - heading "AI helps draft. A person decides." [level=2] [ref=e324]
      - generic [ref=e327]:
        - generic [ref=e328]:
          - generic [ref=e329]: Draft
          - paragraph [ref=e331]: Claude Code and GitHub Copilot draft Playwright specs, page objects and test data from a requirement or a bug report. The draft is a starting point.
        - generic [ref=e332]:
          - generic [ref=e333]: Review before merge
          - paragraph [ref=e335]: Each generated test is read like any pull request. Does it assert a business outcome and not just that a page loaded? Are the locators stable? Is any data hard-coded? Does it pass repeatedly, not once?
        - generic [ref=e336]:
          - generic [ref=e337]: Triage
          - paragraph [ref=e339]: AI summarises failing logs and traces to find the likely cause faster. A person decides if it is a product bug, a test bug or an environment problem.
        - generic [ref=e340]:
          - generic [ref=e341]: Guidelines
          - paragraph [ref=e343]: The team writes testing guidelines with AI assistance.
        - generic [ref=e344]:
          - generic [ref=e345]: Guardrails
          - paragraph [ref=e347]: No card numbers or customer data go into prompts. Nothing AI-written reaches the regression suite without a human review.
    - generic [ref=e348]:
      - generic [ref=e349]:
        - generic [ref=e350]: Live test
        - heading "Real checks, run in your browser" [level=2] [ref=e351]
      - generic [ref=e353]:
        - paragraph [ref=e354]: "These run on your device when you press the button. Nothing is simulated: each result is read from the page you are looking at, and a failed check shows as failed."
        - paragraph [ref=e355]:
          - text: The code under each check is the real Playwright spec for the same behavior, read from the repository (e2e/tests). Playwright runs in CI on every push, not in your browser.
          - link "Latest CI report (Allure)" [ref=e356] [cursor=pointer]:
            - /url: https://mghazalde.github.io/cv-website/latest/
          - text: ·
          - link "All specs on GitHub" [ref=e357] [cursor=pointer]:
            - /url: https://github.com/mghazalde/cv-website/tree/main/e2e/tests
        - generic [ref=e358]:
          - generic [ref=e359]:
            - generic [ref=e361]: "checks: cv-site"
            - button "Run tests" [ref=e362] [cursor=pointer]
          - log [ref=e363]:
            - generic [ref=e364]: $ cvtest run --all
          - generic [ref=e366]:
            - generic [ref=e367]: not run yet
            - generic [ref=e368]: results come from this page, live
    - generic [ref=e369]:
      - generic [ref=e370]:
        - generic [ref=e371]: Performance
        - heading "Load test results, measured with JMeter" [level=2] [ref=e372]
      - generic [ref=e374]:
        - paragraph [ref=e375]: "A real Apache JMeter test plan runs against this site in GitHub Actions every day and on every change. The charts below are drawn from the stored results of those runs. Nothing is invented: if no results can be loaded, this section says so."
        - generic [ref=e376]:
          - generic [ref=e377]:
            - generic [ref=e378]: 60 ms
            - text: average
          - generic [ref=e379]:
            - generic [ref=e380]: 280 ms
            - text: 95th percentile
          - generic [ref=e381]:
            - generic [ref=e382]: 601 ms
            - text: slowest
          - generic [ref=e383]:
            - generic [ref=e384]: 0 %
            - text: errors
          - generic [ref=e385]:
            - generic [ref=e386]: "120"
            - text: requests
        - heading "Response time per run (ms)" [level=3] [ref=e387]
        - img "Response time per run (ms)" [ref=e388]:
          - generic [ref=e389]: "0"
          - generic [ref=e390]: "250"
          - generic [ref=e391]: "500"
          - generic [ref=e392]: "750"
          - generic [ref=e393]: "1000"
          - 'generic "9 Dec 2026, 09:14 UTC: 59 ms" [ref=e396]'
          - 'generic "9 Dec 2026, 15:09 UTC: 69 ms" [ref=e397]'
          - 'generic "11 Dec 2026, 19:14 UTC: 78 ms" [ref=e398]'
          - 'generic "11 Dec 2026, 19:47 UTC: 86 ms" [ref=e399]'
          - 'generic "12 Dec 2026, 15:09 UTC: 104 ms" [ref=e400]'
          - 'generic "14 Dec 2026, 11:05 UTC: 117 ms" [ref=e401]'
          - 'generic "14 Dec 2026, 11:19 UTC: 82 ms" [ref=e402]'
          - 'generic "15 Dec 2026, 09:33 UTC: 86 ms" [ref=e403]'
          - 'generic "15 Dec 2026, 10:05 UTC: 51 ms" [ref=e404]'
          - 'generic "20 Dec 2026, 11:15 UTC: 68 ms" [ref=e405]'
          - 'generic "20 Dec 2026, 15:23 UTC: 527 ms" [ref=e406]'
          - 'generic "20 Dec 2026, 15:42 UTC: 108 ms" [ref=e407]'
          - 'generic "20 Dec 2026, 16:06 UTC: 363 ms" [ref=e408]'
          - 'generic "20 Dec 2026, 18:29 UTC: 116 ms" [ref=e409]'
          - 'generic "20 Dec 2026, 18:56 UTC: 82 ms" [ref=e410]'
          - 'generic "20 Dec 2026, 19:09 UTC: 184 ms" [ref=e411]'
          - 'generic "20 Dec 2026, 19:17 UTC: 82 ms" [ref=e412]'
          - 'generic "20 Dec 2026, 22:39 UTC: 73 ms" [ref=e413]'
          - 'generic "20 Dec 2026, 22:53 UTC: 766 ms" [ref=e414]'
          - 'generic "21 Dec 2026, 00:18 UTC: 64 ms" [ref=e415]'
          - 'generic "21 Dec 2026, 00:42 UTC: 91 ms" [ref=e416]'
          - 'generic "21 Dec 2026, 01:08 UTC: 125 ms" [ref=e417]'
          - 'generic "21 Dec 2026, 01:14 UTC: 362 ms" [ref=e418]'
          - 'generic "21 Dec 2026, 01:26 UTC: 182 ms" [ref=e419]'
          - 'generic "21 Dec 2026, 10:26 UTC: 75 ms" [ref=e420]'
          - 'generic "21 Dec 2026, 10:40 UTC: 85 ms" [ref=e421]'
          - 'generic "21 Dec 2026, 10:46 UTC: 510 ms" [ref=e422]'
          - 'generic "21 Dec 2026, 11:36 UTC: 59 ms" [ref=e423]'
          - 'generic "21 Dec 2026, 12:09 UTC: 115 ms" [ref=e424]'
          - 'generic "21 Dec 2026, 12:47 UTC: 280 ms" [ref=e425]'
          - 'generic "9 Dec 2026, 09:14 UTC: 38 ms" [ref=e426]'
          - 'generic "9 Dec 2026, 15:09 UTC: 36 ms" [ref=e427]'
          - 'generic "11 Dec 2026, 19:14 UTC: 48 ms" [ref=e428]'
          - 'generic "11 Dec 2026, 19:47 UTC: 39 ms" [ref=e429]'
          - 'generic "12 Dec 2026, 15:09 UTC: 44 ms" [ref=e430]'
          - 'generic "14 Dec 2026, 11:05 UTC: 40 ms" [ref=e431]'
          - 'generic "14 Dec 2026, 11:19 UTC: 33 ms" [ref=e432]'
          - 'generic "15 Dec 2026, 09:33 UTC: 45 ms" [ref=e433]'
          - 'generic "15 Dec 2026, 10:05 UTC: 32 ms" [ref=e434]'
          - 'generic "20 Dec 2026, 11:15 UTC: 35 ms" [ref=e435]'
          - 'generic "20 Dec 2026, 15:23 UTC: 115 ms" [ref=e436]'
          - 'generic "20 Dec 2026, 15:42 UTC: 45 ms" [ref=e437]'
          - 'generic "20 Dec 2026, 16:06 UTC: 86 ms" [ref=e438]'
          - 'generic "20 Dec 2026, 18:29 UTC: 49 ms" [ref=e439]'
          - 'generic "20 Dec 2026, 18:56 UTC: 42 ms" [ref=e440]'
          - 'generic "20 Dec 2026, 19:09 UTC: 54 ms" [ref=e441]'
          - 'generic "20 Dec 2026, 19:17 UTC: 49 ms" [ref=e442]'
          - 'generic "20 Dec 2026, 22:39 UTC: 38 ms" [ref=e443]'
          - 'generic "20 Dec 2026, 22:53 UTC: 118 ms" [ref=e444]'
          - 'generic "21 Dec 2026, 00:18 UTC: 35 ms" [ref=e445]'
          - 'generic "21 Dec 2026, 00:42 UTC: 36 ms" [ref=e446]'
          - 'generic "21 Dec 2026, 01:08 UTC: 45 ms" [ref=e447]'
          - 'generic "21 Dec 2026, 01:14 UTC: 79 ms" [ref=e448]'
          - 'generic "21 Dec 2026, 01:26 UTC: 61 ms" [ref=e449]'
          - 'generic "21 Dec 2026, 10:26 UTC: 34 ms" [ref=e450]'
          - 'generic "21 Dec 2026, 10:40 UTC: 38 ms" [ref=e451]'
          - 'generic "21 Dec 2026, 10:46 UTC: 97 ms" [ref=e452]'
          - 'generic "21 Dec 2026, 11:36 UTC: 34 ms" [ref=e453]'
          - 'generic "21 Dec 2026, 12:09 UTC: 46 ms" [ref=e454]'
          - 'generic "21 Dec 2026, 12:47 UTC: 60 ms" [ref=e455]'
          - generic [ref=e456]: 9 Dec 09:14
          - generic [ref=e457]: 20 Dec 15:23
          - generic [ref=e458]: 21 Dec 00:18
          - generic [ref=e459]: 12:47
        - generic [ref=e460]:
          - generic [ref=e461]: Average
          - generic [ref=e463]: 95th percentile
          - generic [ref=e465]: UTC
        - heading "Latest run by request (ms)" [level=3] [ref=e466]
        - img "Latest run by request (ms)" [ref=e467]:
          - generic [ref=e468]:
            - generic [ref=e469]: CV PDF (DE)
            - generic [ref=e473]: 33 / 57 ms
          - generic [ref=e474]:
            - generic [ref=e475]: CV PDF (EN)
            - generic [ref=e479]: 36 / 57 ms
          - generic [ref=e480]:
            - generic [ref=e481]: Favicon
            - generic [ref=e485]: 68 / 325 ms
          - generic [ref=e486]:
            - generic [ref=e487]: Home page
            - generic [ref=e491]: 112 / 564 ms
          - generic [ref=e492]:
            - generic [ref=e493]: Link preview image
            - generic [ref=e497]: 51 / 132 ms
        - paragraph [ref=e498]:
          - text: "Latest run: 21 Dec 2026, 12:47 UTC · Apache JMeter 5.6.3 · via GitHub Actions · Target: mohamed-ghazal.pages.dev · 30 runs ·"
          - link "View this run on GitHub" [ref=e499] [cursor=pointer]:
            - /url: https://github.com/mghazalde/cv-website/actions/runs/50803886180
          - text: Measured from the test runner, not from your device.
    - generic [ref=e500]:
      - generic [ref=e501]:
        - generic [ref=e502]: Domain
        - heading "Payments, from the terminal to the switch" [level=2] [ref=e503]
      - generic [ref=e505]:
        - generic [ref=e506]:
          - button "ISO 8583" [ref=e507] [cursor=pointer]
          - button "ACH" [ref=e508] [cursor=pointer]
          - button "SWIFT" [ref=e509] [cursor=pointer]
          - button "Core Banking" [ref=e510] [cursor=pointer]
          - button "Card issuing" [ref=e511] [cursor=pointer]
          - button "Acquiring" [ref=e512] [cursor=pointer]
          - button "Visa" [ref=e513] [cursor=pointer]
          - button "Mastercard" [ref=e515] [cursor=pointer]
          - button "Diners" [ref=e517] [cursor=pointer]
          - button "American Express" [ref=e519] [cursor=pointer]
          - button "Card management" [ref=e521] [cursor=pointer]
          - button "Money transfer" [ref=e522] [cursor=pointer]
          - button "POS terminals" [ref=e523] [cursor=pointer]
          - button "ATM" [ref=e524] [cursor=pointer]
        - paragraph [ref=e525]: Tap a topic to see where it shows up in the work.
    - generic [ref=e526]:
      - generic [ref=e527]:
        - generic [ref=e528]: Selected projects
        - heading "Eight projects across banking and payments" [level=2] [ref=e529]
      - generic [ref=e530]:
        - button "01 Selenium-to-Playwright Migration Migration of 1,500 automated regression scripts using JavaScript and TypeScript." [ref=e532] [cursor=pointer]:
          - generic [ref=e533]: "01"
          - generic [ref=e534]: Selenium-to-Playwright Migration
          - generic [ref=e535]: Migration of 1,500 automated regression scripts using JavaScript and TypeScript.
        - button "02 Ria Money Transfer Manual mobile application testing and automation of test workflows using Appium." [ref=e537] [cursor=pointer]:
          - generic [ref=e538]: "02"
          - generic [ref=e539]: Ria Money Transfer
          - generic [ref=e540]: Manual mobile application testing and automation of test workflows using Appium.
        - button "03 epay Green Card Manual mobile application testing and Appium test automation." [ref=e542] [cursor=pointer]:
          - generic [ref=e543]: "03"
          - generic [ref=e544]: epay Green Card
          - generic [ref=e545]: Manual mobile application testing and Appium test automation.
        - button "04 Piraeus Bank Card Management System UAT of card management functionality and business workflows." [ref=e547] [cursor=pointer]:
          - generic [ref=e548]: "04"
          - generic [ref=e549]: Piraeus Bank Card Management System
          - generic [ref=e550]: UAT of card management functionality and business workflows.
        - button "05 SIMO Payment Switch Functional and integration testing of payment transaction processing." [ref=e552] [cursor=pointer]:
          - generic [ref=e553]: "05"
          - generic [ref=e554]: SIMO Payment Switch
          - generic [ref=e555]: Functional and integration testing of payment transaction processing.
        - button "06 OMV Payment System Functional testing and UAT, including POS terminal pilots at fuel stations." [ref=e557] [cursor=pointer]:
          - generic [ref=e558]: "06"
          - generic [ref=e559]: OMV Payment System
          - generic [ref=e560]: Functional testing and UAT, including POS terminal pilots at fuel stations.
        - button "07 Sybase-to-Oracle Migration Database migration testing, data validation and application regression testing." [ref=e562] [cursor=pointer]:
          - generic [ref=e563]: "07"
          - generic [ref=e564]: Sybase-to-Oracle Migration
          - generic [ref=e565]: Database migration testing, data validation and application regression testing.
        - button "08 RBL Bank UAT Acceptance testing against banking business requirements." [ref=e567] [cursor=pointer]:
          - generic [ref=e568]: "08"
          - generic [ref=e569]: RBL Bank UAT
          - generic [ref=e570]: Acceptance testing against banking business requirements.
    - generic [ref=e571]:
      - generic [ref=e572]:
        - generic [ref=e573]: Credentials
        - heading "Certified, educated, multilingual" [level=2] [ref=e574]
      - generic [ref=e575]:
        - generic [ref=e577]:
          - heading "Certifications and education" [level=3] [ref=e578]
          - list [ref=e579]:
            - listitem [ref=e580]: ISTQB Certified Tester Foundation Level (CTFL)
            - listitem [ref=e581]: ITIL v3 Foundation Certificate in IT Service Management
            - listitem [ref=e582]: B.Sc. Mechanical Power Engineering, Alexandria University, Dec 2004
          - heading "Recognition" [level=3] [ref=e583]
          - list [ref=e584]:
            - listitem [ref=e585]: Honor Award for completing the Sybase-to-Oracle database migration project.
            - listitem [ref=e586]: Coordinated CMMI audit preparation, supporting progression from Maturity Level 3 to Level 5.
        - generic [ref=e588]:
          - heading "Languages" [level=3] [ref=e589]
          - generic [ref=e590]:
            - generic [ref=e591]: Arabic
            - generic [ref=e594]: Native
          - generic [ref=e595]:
            - generic [ref=e596]: English
            - generic [ref=e599]: Advanced
          - generic [ref=e600]:
            - generic [ref=e601]: German
            - generic [ref=e604]: Intermediate (B1)
          - heading "Contact" [level=3] [ref=e605]
          - list [ref=e606]:
            - listitem [ref=e607]: Munich, Germany (CET / CEST)
            - listitem [ref=e608]:
              - link "Send an email" [ref=e609] [cursor=pointer]:
                - /url: mailto:m.aa.ghazal@gmail.com
                - generic [ref=e614]: m.aa.ghazal@gmail.com
            - listitem [ref=e615]:
              - link "LinkedIn profile" [ref=e616] [cursor=pointer]:
                - /url: https://www.linkedin.com/in/mohamed-ghazal-309595194
                - generic [ref=e622]: mohamed-ghazal-309595194
            - listitem [ref=e623]:
              - link "GitHub profile" [ref=e624] [cursor=pointer]:
                - /url: https://github.com/mghazalde
                - generic [ref=e629]: mghazalde
            - listitem [ref=e630]:
              - link "Download CV (PDF)" [ref=e631] [cursor=pointer]:
                - /url: /Mohamed_Ghazal_CV.pdf
    - contentinfo [ref=e637]:
      - paragraph [ref=e638]: Mohamed Ghazal
  - link "Download CV (PDF)" [ref=e639] [cursor=pointer]:
    - /url: /Mohamed_Ghazal_CV.pdf
```

# Test source

```ts
  78  |     await expectCase(5, ["OMV's own software", "Loaded OMV's software onto our POS", 'Real POS machines connected to our switch', 'successfully delivered after UAT'], 0);
  79  |     await expectCase(6, ['Sybase to Oracle', 'data validation', 'Sybase, Oracle', 'Honor Award'], 0);
  80  |     await site.controls.toggleLanguage();
  81  |     await projects.toggle(5);
  82  |     await expect(projects.field(5, 0)).toContainText('Release-Zeit');
  83  |     expect(await site.home.fitsViewportWidth()).toBe(true);
  84  |   });
  85  | 
  86  |   test('PRJ-CASE Migration card opens into problem, work, tools and result from the site facts', async ({ site }) => {
  87  |     const { projects } = site;
  88  |     await projects.toggle(0);
  89  |     await expect(projects.keys(0)).toHaveText(['Problem', 'Work', 'Tools', 'Result']);
  90  |     await expect(projects.field(0, 3)).toContainText('75%');
  91  |     await expect(projects.field(0, 3)).toContainText('45 minutes');
  92  |     await expect(projects.confirmBadges(0)).toHaveCount(0);
  93  |     await projects.toggle(1);
  94  |     await expect(projects.confirmBadges(1)).toHaveCount(0);
  95  |     await expect(projects.field(1, 0)).toContainText('regression suite was required before every merge');
  96  |     await expect(projects.field(1, 3)).toContainText('approved pipeline');
  97  |     await site.controls.toggleLanguage();
  98  |     await projects.toggle(0);
  99  |     await expect(projects.keys(0)).toHaveText(['Ausgangslage', 'Arbeit', 'Werkzeuge', 'Ergebnis']);
  100 |     expect(await site.home.fitsViewportWidth()).toBe(true);
  101 |   });
  102 | 
  103 |   test('PRJ-DEF All project cards are closed after load', async ({ site }) => {
  104 |     const all = await site.projects.cards.all();
  105 |     expect(all.length).toBe(8);
  106 |     for (const b of all) await expect(b).toHaveAttribute('aria-expanded', 'false');
  107 |     await expect(site.projects.openCards).toHaveCount(0);
  108 |     await expect(site.projects.visibleCases).toHaveCount(0);
  109 |   });
  110 | 
  111 |   test('PRJ-02 Cards expand and collapse', async ({ site }) => {
  112 |     const { projects } = site;
  113 |     await projects.toggle(1);
  114 |     await expect(projects.card(1)).toHaveAttribute('aria-expanded', 'true');
  115 |     await expect(projects.card(0)).toHaveAttribute('aria-expanded', 'false');
  116 |     await projects.toggle(1);
  117 |     await expect(projects.card(1)).toHaveAttribute('aria-expanded', 'false');
  118 |   });
  119 | });
  120 | 
  121 | test.describe('Credentials and contact', () => {
  122 |   test.beforeEach(async ({ site }) => { await label('Credentials and contact'); await site.open(); });
  123 | 
  124 |   test('CRD-01 Credential lists render', async ({ site }) => {
  125 |     const { contact } = site;
  126 |     await expect(contact.section).toContainText('ISTQB Certified Tester Foundation Level');
  127 |     await expect(contact.section).toContainText('Alexandria University');
  128 |     for (const l of ['Arabic', 'English', 'German']) await expect(contact.languageBar(l)).toBeVisible();
  129 |   });
  130 | 
  131 |   test('CRD-02 Contact list is complete and functional', async ({ site }) => {
  132 |     const { contact } = site;
  133 |     await expect(contact.section).toContainText('Munich, Germany (CET / CEST)');
  134 |     await expect(contact.link('mailto:m.aa.ghazal@gmail.com')).toBeVisible();
  135 |     await expect(contact.link('https://www.linkedin.com/in/mohamed-ghazal-309595194')).toBeVisible();
  136 |     await expect(contact.link('https://github.com/mghazalde')).toBeVisible();
  137 |     await expect(contact.link('/Mohamed_Ghazal_CV.pdf')).toBeVisible();
  138 |   });
  139 | 
  140 |   test('CRD-03 No phone number exposed', async ({ site }) => {
  141 |     const text = await site.home.visibleText();
  142 |     const hrefs = await site.home.linkTargets();
  143 |     expect(hrefs.filter((h) => /^(tel|sms|whatsapp):/i.test(h) || /wa\.me/.test(h))).toEqual([]);
  144 |     expect(text).not.toMatch(/\+\d{1,3}[\s().-]?\d[\d\s().-]{7,}\d/);
  145 |     expect(text).not.toMatch(/\b0\d{2,4}[\s/-]\d{6,9}\b/);
  146 |     expect(text).not.toMatch(/\b\d{10,}\b/);
  147 |   });
  148 | });
  149 | 
  150 | test.describe('Responsive, keyboard and accessibility', () => {
  151 |   test.beforeEach(async () => { await label('Responsive, keyboard and accessibility'); });
  152 | 
  153 |   test('RSP-01 Phone layout at 390px', async ({ site }) => {
  154 |     await site.home.setViewport(390, 844);
  155 |     await site.open();
  156 |     expect(await site.home.overflow()).toBeLessThanOrEqual(1);
  157 |     for (const s of ['impact', 'career', 'skills', 'tests', 'domain', 'projects', 'more']) {
  158 |       expect(await site.home.sectionWidth(s), `${s} fits`).toBeLessThanOrEqual(390);
  159 |     }
  160 |     for (const sel of ['.cv-cta a.cv-btn', '#cv-lang button', '#cv-theme button', '.cv-runbtn', '.cv-proj']) {
  161 |       const el = site.home.byCss(sel).first();
  162 |       await el.scrollIntoViewIfNeeded();
  163 |       const b = (await el.boundingBox())!;
  164 |       expect(b.height, sel).toBeGreaterThanOrEqual(28);
  165 |       expect(b.x + b.width, sel).toBeLessThanOrEqual(391);
  166 |     }
  167 |   });
  168 | 
  169 |   test('RSP-02 Desktop layout at 1280px', async ({ site }) => {
  170 |     await site.home.setViewport(1280, 900);
  171 |     await site.open();
  172 |     expect(await site.home.overflow()).toBeLessThanOrEqual(1);
  173 |     const tops = await site.projects.cardTops();
  174 |     expect(new Set(tops.map((t) => Math.round(t))).size).toBe(8);
  175 |     const g = await site.career.gantt.boundingBox();
  176 |     const d = await site.career.detail.boundingBox();
  177 |     expect(g!.width).toBeGreaterThan(300);
> 178 |     expect(d!.width).toBeGreaterThan(300);
      |               ^ TypeError: Cannot read properties of null (reading 'width')
  179 |   });
  180 | 
  181 |   test('RSP-03 Full keyboard operation', async ({ site }) => {
  182 |     await site.open();
  183 |     const { reached: all, visibleFocus } = await site.a11y.tabThrough(160);
  184 |     for (const needle of ['BUTTON|||Dark', 'cv-navic', '#impact', 'cv-fab-dl', 'cv-gbar', 'cv-tag', 'cv-runbtn', 'cv-bubble', 'cv-proj', 'linkedin.com', 'github.com', 'mailto:']) expect(all, `reached ${needle}`).toContain(needle);
  185 |     expect(visibleFocus).toBeGreaterThan(20);
  186 |     // Enter and Space operate controls
  187 |     await site.controls.pressOn(site.projects.card(2), 'Enter');
  188 |     await expect(site.projects.card(2)).toHaveAttribute('aria-expanded', 'true');
  189 |     await site.controls.pressOn(site.projects.card(3), 'Space');
  190 |     await expect(site.projects.card(3)).toHaveAttribute('aria-expanded', 'true');
  191 |     await site.controls.pressOn(site.controls.themeBtn, 'Enter');
  192 |     await expect(site.home.html).toHaveAttribute('data-theme', 'light');
  193 |     await site.controls.pressOn(site.controls.langBtn, 'Space');
  194 |     await expect(site.home.html).toHaveAttribute('lang', 'de');
  195 |     await site.controls.pressOn(site.domain.bubble(0), 'Enter');
  196 |     await expect(site.domain.bubble(0)).toHaveAttribute('aria-pressed', 'true');
  197 |   });
  198 | 
  199 |   test('RSP-04 Accessible names and states', async ({ site }) => {
  200 |     await site.open();
  201 |     for (const a of await site.contact.iconLinks.all()) await expect(a).toHaveAttribute('aria-label', /.+/);
  202 |     await expect(site.controls.themeBtn).toHaveAttribute('aria-label', /.+/);
  203 |     for (const b of await site.domain.bubbles.all()) await expect(b).toHaveAttribute('aria-pressed', /true|false/);
  204 |     for (const b of await site.projects.cards.all()) await expect(b).toHaveAttribute('aria-expanded', /true|false/);
  205 |     for (const b of await site.skills.allTags.all()) await expect(b).toHaveAttribute('aria-pressed', /true|false/);
  206 |     await expect(site.home.html).toHaveAttribute('lang', /.+/);
  207 |   });
  208 | 
  209 |   test('A11Y-01 No serious or critical axe violations (known Gantt rule excluded)', async ({ site }) => {
  210 |     await site.open();
  211 |     await site.page.waitForTimeout(1500); // let the hero entrance animation finish so contrast is measured on final colors
  212 |     expect(await site.a11y.seriousViolations()).toEqual([]);
  213 |   });
  214 | 
  215 |   // Gantt bars are buttons with aria-pressed inside a role=group (fixed).
  216 |   // test.fail keeps the gate green now and turns red the day it is fixed, as a reminder to remove it.
  217 |   test('A11Y-02 Career Gantt bars use valid ARIA', async ({ site }) => {
  218 |     await site.open();
  219 |     expect(await site.a11y.ariaAttributeViolations('#career')).toEqual([]);
  220 |   });
  221 | 
  222 |   test('RSP-05 Controls work on a phone @mobile', async ({ site }) => {
  223 |     await site.open();
  224 |     expect(await site.home.overflow()).toBeLessThanOrEqual(1);
  225 |     await site.controls.toggleLanguage();
  226 |     await expect(site.home.html).toHaveAttribute('lang', 'de');
  227 |     await site.controls.toggleTheme();
  228 |     await expect(site.home.section('projects')).toBeAttached();
  229 |   });
  230 | });
  231 | 
```