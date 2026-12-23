# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 07-style-switch.spec.ts >> STYLE-05 Career shows six working role cards and links skill evidence @mobile
- Location: tests/07-style-switch.spec.ts:128:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

@@ -1,9 +1,10 @@
  Array [
    "mg-feature",
    "projects",
    "career",
+   "lifecycle",
    "approaches",
    "skills",
    "ai",
    "domain",
    "more",
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - navigation "Portfolio navigation" [ref=e5]:
    - generic [ref=e6]:
      - 'link "Interactive Portfolio: Home" [ref=e7] [cursor=pointer]':
        - /url: "#mg-top"
        - generic [ref=e8]: Interactive Portfolio
      - generic [ref=e9]:
        - link "Projects" [ref=e10] [cursor=pointer]:
          - /url: "#projects"
        - link "Career" [ref=e11] [cursor=pointer]:
          - /url: "#career"
        - link "Skills" [ref=e12] [cursor=pointer]:
          - /url: "#skills"
        - link "Impact" [ref=e13] [cursor=pointer]:
          - /url: "#impact"
        - link "Contact" [ref=e14] [cursor=pointer]:
          - /url: "#contact"
      - generic [ref=e15]:
        - button "Sections" [ref=e16] [cursor=pointer]
        - button "Auf Deutsch wechseln" [ref=e19] [cursor=pointer]:
          - generic [ref=e20]: DE
        - button "Switch to light mode" [ref=e21] [cursor=pointer]
        - link "Classic Portfolio" [ref=e24] [cursor=pointer]:
          - /url: /classic/
        - link "Download CV (PDF)" [ref=e25] [cursor=pointer]:
          - /url: /Mohamed_Ghazal_CV.pdf
          - generic [ref=e28]: CV
  - main [ref=e29]:
    - generic [ref=e31]:
      - generic [ref=e32]:
        - paragraph [ref=e33]: QA · FINTECH · PAYMENTS
        - heading "Mohamed Ghazal" [level=1] [ref=e34]
      - generic [ref=e35]:
        - paragraph [ref=e36]: ISTQB-certified, with 14+ years testing banking and payment systems. Hands-on in manual testing and Playwright automation, while leading a team of five. Based in Munich, German citizen, no visa sponsorship required.
        - generic [ref=e37]:
          - link "See the impact" [ref=e38] [cursor=pointer]:
            - /url: "#impact"
          - link "Explore the career" [ref=e39] [cursor=pointer]:
            - /url: "#career"
      - generic [ref=e49]:
        - paragraph [ref=e50]: Senior QA Engineer. Test Automation Lead.
        - link "Get in touch" [ref=e51] [cursor=pointer]:
          - /url: "#contact"
          - text: Get in touch
          - generic [aria-hidden] [ref=e52]: ↗
      - generic [ref=e54]:
        - generic [ref=e55]:
          - generic [ref=e56]: 14+
          - generic [ref=e58]: years in QA
        - generic [ref=e59]:
          - generic [ref=e60]: "1500"
          - generic [ref=e61]: scripts migrated
        - generic [ref=e62]:
          - generic [ref=e63]: 75%
          - generic [ref=e65]: shorter regression runtime
        - generic [ref=e66]:
          - generic [ref=e67]: "5"
          - generic [ref=e68]: engineers led
        - generic [ref=e69]:
          - generic [ref=e70]: "12"
          - generic [ref=e71]: releases a year tested
    - navigation "Browse by topic" [ref=e72]:
      - list [ref=e73]:
        - listitem [ref=e74]:
          - link "Projects" [ref=e75] [cursor=pointer]:
            - /url: "#projects"
        - listitem [ref=e91]:
          - link "Career" [ref=e92] [cursor=pointer]:
            - /url: "#career"
        - listitem [ref=e102]:
          - link "Skills" [ref=e103] [cursor=pointer]:
            - /url: "#skills"
        - listitem [ref=e114]:
          - link "AI at work" [ref=e115] [cursor=pointer]:
            - /url: "#ai"
        - listitem [ref=e138]:
          - link "Payments" [ref=e139] [cursor=pointer]:
            - /url: "#domain"
        - listitem [ref=e156]:
          - link "Credentials" [ref=e157] [cursor=pointer]:
            - /url: "#more"
        - listitem [ref=e168]:
          - link "Impact" [ref=e169] [cursor=pointer]:
            - /url: "#impact"
            - img [aria-hidden] [ref=e170]:
              - generic [ref=e173]:
                - generic [ref=e183]: "45"
                - generic [ref=e184]: MIN
        - listitem [ref=e186]:
          - link "Live test" [ref=e187] [cursor=pointer]:
            - /url: "#tests"
        - listitem [ref=e202]:
          - link "Performance" [ref=e203] [cursor=pointer]:
            - /url: "#perf"
    - region "Highlights. QA work, with results you can explore." [ref=e218]:
      - heading "Highlights. QA work, with results you can explore." [level=2] [ref=e219]
      - generic [ref=e220]:
        - button "Regression migration 3 hours to 45 minutes 1,500 regression scripts moved to Playwright." [ref=e222] [cursor=pointer]:
          - generic [ref=e223]:
            - generic [ref=e224]:
              - generic [ref=e225]: Regression migration
              - strong [ref=e226]: 3 hours to 45 minutes
              - generic [ref=e227]: 1,500 regression scripts moved to Playwright.
            - generic:
              - img [aria-hidden]:
                - generic:
                  - generic:
                    - generic: "45"
                    - generic: MIN
        - button "QA automation Inside the pipeline API and UI regression, from pull request to report." [ref=e232] [cursor=pointer]:
          - generic [ref=e234]:
            - generic [ref=e235]: QA automation
            - strong [ref=e236]: Inside the pipeline
            - generic [ref=e237]: API and UI regression, from pull request to report.
        - button "Try it here The live test Run 10 real checks right in your browser." [ref=e242] [cursor=pointer]:
          - generic [ref=e244]:
            - generic [ref=e245]: Try it here
            - strong [ref=e246]: The live test
            - generic [ref=e247]: Run 10 real checks right in your browser.
        - button "Performance Measured with JMeter See load test results from GitHub Actions." [ref=e252] [cursor=pointer]:
          - generic [ref=e254]:
            - generic [ref=e255]: Performance
            - strong [ref=e256]: Measured with JMeter
            - generic [ref=e257]: See load test results from GitHub Actions.
      - generic [ref=e261]:
        - 'button "Previous card: Highlights." [disabled] [ref=e262]'
        - 'button "Next card: Highlights." [ref=e265] [cursor=pointer]'
    - region "Projects. Eight case studies across banking and payments." [ref=e268]:
      - heading "Projects. Eight case studies across banking and payments." [level=2] [ref=e269]
      - generic [ref=e270]:
        - button "Payments SIMO Payment Switch Read the payment-switch case study." [ref=e272] [cursor=pointer]:
          - generic [ref=e274]:
            - generic [ref=e275]: Payments
            - strong [ref=e276]: SIMO Payment Switch
            - generic [ref=e277]: Read the payment-switch case study.
        - button "Mobile testing Ria Money Transfer Manual testing and Appium automation." [ref=e282] [cursor=pointer]:
          - generic [ref=e284]:
            - generic [ref=e285]: Mobile testing
            - strong [ref=e286]: Ria Money Transfer
            - generic [ref=e287]: Manual testing and Appium automation.
        - button "Data migration Sybase-to-Oracle Migration Data validation and regression testing." [ref=e292] [cursor=pointer]:
          - generic [ref=e294]:
            - generic [ref=e295]: Data migration
            - strong [ref=e296]: Sybase-to-Oracle Migration
            - generic [ref=e297]: Data validation and regression testing.
        - button "Card management Piraeus Bank UAT for a card management system." [ref=e302] [cursor=pointer]:
          - generic [ref=e304]:
            - generic [ref=e305]: Card management
            - strong [ref=e306]: Piraeus Bank
            - generic [ref=e307]: UAT for a card management system.
        - button "Test automation Selenium-to-Playwright Migration 1,500 regression scripts moved to Playwright." [ref=e312] [cursor=pointer]:
          - generic [ref=e314]:
            - generic [ref=e315]: Test automation
            - strong [ref=e316]: Selenium-to-Playwright Migration
            - generic [ref=e317]: 1,500 regression scripts moved to Playwright.
        - button "Mobile testing epay Green Card Mobile testing and Appium automation." [ref=e322] [cursor=pointer]:
          - generic [ref=e324]:
            - generic [ref=e325]: Mobile testing
            - strong [ref=e326]: epay Green Card
            - generic [ref=e327]: Mobile testing and Appium automation.
        - button "POS terminals OMV Payment System Acceptance tests and POS pilots at fuel stations." [ref=e332] [cursor=pointer]:
          - generic [ref=e334]:
            - generic [ref=e335]: POS terminals
            - strong [ref=e336]: OMV Payment System
            - generic [ref=e337]: Acceptance tests and POS pilots at fuel stations.
        - button "Core banking RBL Bank UAT Acceptance testing for core banking." [ref=e342] [cursor=pointer]:
          - generic [ref=e344]:
            - generic [ref=e345]: Core banking
            - strong [ref=e346]: RBL Bank UAT
            - generic [ref=e347]: Acceptance testing for core banking.
      - generic [ref=e351]:
        - 'button "Previous card: Projects." [disabled] [ref=e352]'
        - 'button "Next card: Projects." [ref=e355] [cursor=pointer]'
    - generic [ref=e358]:
      - generic [ref=e359]:
        - generic [ref=e360]: Career
        - heading "Three countries, one steady path into QA leadership" [level=2] [ref=e361]
      - generic [ref=e362]:
        - generic [ref=e363]:
          - button "2022–present Test Automation Team Lead epay, Euronet Worldwide Munich, Germany" [ref=e365] [cursor=pointer]:
            - generic [ref=e366]:
              - generic [ref=e367]: 2022–present
              - generic [ref=e368]: Test Automation Team Lead
              - generic [ref=e369]: epay, Euronet Worldwide
              - generic [ref=e370]: Munich, Germany
          - button "2020–2022 Senior Software Test Engineer epay, Euronet Worldwide Munich, Germany" [ref=e376] [cursor=pointer]:
            - generic [ref=e377]:
              - generic [ref=e378]: 2020–2022
              - generic [ref=e379]: Senior Software Test Engineer
              - generic [ref=e380]: epay, Euronet Worldwide
              - generic [ref=e381]: Munich, Germany
          - button "2018–2019 Senior Functional Specialist / Resident Test Engineer ITS, Republic Bank (client) Port of Spain, Trinidad and Tobago" [ref=e387] [cursor=pointer]:
            - generic [ref=e388]:
              - generic [ref=e389]: 2018–2019
              - generic [ref=e390]: Senior Functional Specialist / Resident Test Engineer
              - generic [ref=e391]: ITS, Republic Bank (client)
              - generic [ref=e392]: Port of Spain, Trinidad and Tobago
          - button "2012–2018 Senior Software Test Engineer International Turnkey Systems (ITS) Cairo, Egypt" [ref=e398] [cursor=pointer]:
            - generic [ref=e399]:
              - generic [ref=e400]: 2012–2018
              - generic [ref=e401]: Senior Software Test Engineer
              - generic [ref=e402]: International Turnkey Systems (ITS)
              - generic [ref=e403]: Cairo, Egypt
          - button "2007–2011 Senior Configuration Controller and Release Manager International Turnkey Systems (ITS) Cairo, Egypt" [ref=e409] [cursor=pointer]:
            - generic [ref=e410]:
              - generic [ref=e411]: 2007–2011
              - generic [ref=e412]: Senior Configuration Controller and Release Manager
              - generic [ref=e413]: International Turnkey Systems (ITS)
              - generic [ref=e414]: Cairo, Egypt
          - button "2005–2007 System and IT Engineer Abolfotouh Group, BMW dealer Alexandria, Egypt" [ref=e420] [cursor=pointer]:
            - generic [ref=e421]:
              - generic [ref=e422]: 2005–2007
              - generic [ref=e423]: System and IT Engineer
              - generic [ref=e424]: Abolfotouh Group, BMW dealer
              - generic [ref=e425]: Alexandria, Egypt
        - generic [ref=e430]:
          - 'button "Previous card: Career" [disabled] [ref=e431]'
          - 'button "Next card: Career" [ref=e434] [cursor=pointer]'
      - generic [ref=e437]:
        - generic [ref=e439]:
          - heading "Time by focus" [level=3] [ref=e440]
          - img "Share of career time by focus" [ref=e441]:
            - generic "IT support" [ref=e442]
            - generic "Release management" [ref=e443]
            - generic "QA engineering" [ref=e444]
            - generic "QA and automation lead" [ref=e445]
          - list [ref=e446]:
            - listitem [ref=e447]:
              - text: IT support
              - generic [ref=e449]: 1.5 yrs
            - listitem [ref=e450]:
              - text: Release management
              - generic [ref=e452]: 4.8 yrs
            - listitem [ref=e453]:
              - text: QA engineering
              - generic [ref=e455]: 10.2 yrs
            - listitem [ref=e456]:
              - text: QA and automation lead
              - generic [ref=e458]: 4.8 yrs
          - paragraph [ref=e459]: Computed from the role dates on the CV. QA and lead roles together span 14.9 yrs.
        - generic [ref=e461]:
          - heading "Years by country" [level=3] [ref=e462]
          - generic [ref=e463]:
            - generic [ref=e464]: Egypt
            - generic [ref=e467]: 12.8 yrs
          - generic [ref=e468]:
            - generic [ref=e469]: Germany
            - generic [ref=e472]: 6.9 yrs
          - generic [ref=e473]:
            - generic [ref=e474]: Trinidad and Tobago
            - generic [ref=e477]: 1.4 yrs
          - paragraph [ref=e478]: Cairo and Alexandria, Port of Spain, Munich.
    - region "SDLC & STLC in my work" [ref=e479]:
      - heading "SDLC & STLC in my work" [level=2] [ref=e480]
      - generic [ref=e481]:
        - generic [ref=e482]:
          - tablist "Choose a lifecycle" [ref=e483]:
            - tab "SDLC" [selected] [ref=e484] [cursor=pointer]
            - tab "STLC" [ref=e485] [cursor=pointer]
          - paragraph [ref=e486]: Software Development Life Cycle
        - tabpanel "SDLC" [ref=e487]:
          - generic [ref=e488]:
            - article [ref=e489]:
              - button "Requirements" [ref=e490] [cursor=pointer]:
                - generic [ref=e491]: SDLC · STAGE 01
                - strong [ref=e492]: Requirements
                - generic [aria-hidden] [ref=e508]: +
            - article [ref=e509]:
              - button "Design" [ref=e510] [cursor=pointer]:
                - generic [ref=e511]: SDLC · STAGE 02
                - strong [ref=e512]: Design
                - generic [aria-hidden] [ref=e528]: +
            - article [ref=e529]:
              - button "Build" [ref=e530] [cursor=pointer]:
                - generic [ref=e531]: SDLC · STAGE 03
                - strong [ref=e532]: Build
                - generic [aria-hidden] [ref=e548]: +
            - article [ref=e549]:
              - button "Verification" [ref=e550] [cursor=pointer]:
                - generic [ref=e551]: SDLC · STAGE 04
                - strong [ref=e552]: Verification
                - generic [aria-hidden] [ref=e568]: +
            - article [ref=e569]:
              - button "Release" [ref=e570] [cursor=pointer]:
                - generic [ref=e571]: SDLC · STAGE 05
                - strong [ref=e572]: Release
                - generic [aria-hidden] [ref=e588]: +
            - article [ref=e589]:
              - button "Maintenance" [ref=e590] [cursor=pointer]:
                - generic [ref=e591]: SDLC · STAGE 06
                - strong [ref=e592]: Maintenance
                - generic [aria-hidden] [ref=e608]: +
          - generic [ref=e609]:
            - 'button "Previous card: Software Development Life Cycle" [disabled] [ref=e610]'
            - 'button "Next card: Software Development Life Cycle" [ref=e613] [cursor=pointer]'
        - paragraph [ref=e616]: SDLC covers software delivery. STLC covers the test work that goes with it. The stages can overlap, and the examples come from different projects.
    - generic [ref=e617]:
      - generic [ref=e618]:
        - generic [ref=e619]:
          - generic [ref=e620]: Methodology
          - heading "Delivery and testing approaches" [level=2] [ref=e621]
        - generic [ref=e622]:
          - generic [ref=e623]:
            - article [ref=e624]:
              - generic [ref=e625]:
                - heading "Agile/Scrum" [level=3] [ref=e626]
                - paragraph [ref=e627]: Short sprints with regular feedback and room to adapt.
            - article [ref=e628]:
              - generic [ref=e629]:
                - heading "Waterfall" [level=3] [ref=e630]
                - paragraph [ref=e631]: Requirements, design, implementation and testing in sequence.
            - article [ref=e632]:
              - generic [ref=e633]:
                - heading "Shift Left Testing" [level=3] [ref=e634]
                - paragraph [ref=e635]: Review requirements and acceptance criteria early; test as development begins.
          - generic [ref=e636]:
            - 'button "Previous card: Delivery and testing approaches" [disabled] [ref=e637]'
            - 'button "Next card: Delivery and testing approaches" [disabled] [ref=e640]'
      - generic [ref=e643]:
        - generic [ref=e644]:
          - generic [ref=e645]: Toolbox
          - heading "Skills, grouped the way the work is done" [level=2] [ref=e646]
        - generic [ref=e647]:
          - searchbox "Search skills" [ref=e649]
          - generic [ref=e650]:
            - article [ref=e651]:
              - button [ref=e652] [cursor=pointer]:
                - generic [ref=e654]:
                  - generic [ref=e655]: Toolbox
                  - strong [ref=e656]: Web automation
            - article [ref=e660]:
              - button [ref=e661] [cursor=pointer]:
                - generic [ref=e663]:
                  - generic [ref=e664]: Toolbox
                  - strong [ref=e665]: Manual testing
            - article [ref=e669]:
              - button [ref=e670] [cursor=pointer]:
                - generic [ref=e672]:
                  - generic [ref=e673]: Toolbox
                  - strong [ref=e674]: Mobile
            - article [ref=e678]:
              - button [ref=e679] [cursor=pointer]:
                - generic [ref=e681]:
                  - generic [ref=e682]: Toolbox
                  - strong [ref=e683]: API
            - article [ref=e687]:
              - button [ref=e688] [cursor=pointer]:
                - generic [ref=e690]:
                  - generic [ref=e691]: Toolbox
                  - strong [ref=e692]: Database
            - article [ref=e696]:
              - button [ref=e697] [cursor=pointer]:
                - generic [ref=e699]:
                  - generic [ref=e700]: Toolbox
                  - strong [ref=e701]: CI/CD and tools
            - article [ref=e705]:
              - button [ref=e706] [cursor=pointer]:
                - generic [ref=e708]:
                  - generic [ref=e709]: Toolbox
                  - strong [ref=e710]: Languages
            - article [ref=e714]:
              - button [ref=e715] [cursor=pointer]:
                - generic [ref=e717]:
                  - generic [ref=e718]: Toolbox
                  - strong [ref=e719]: Performance and monitoring
            - article [ref=e723]:
              - button [ref=e724] [cursor=pointer]:
                - generic [ref=e726]:
                  - generic [ref=e727]: Toolbox
                  - strong [ref=e728]: AI coding tools
          - generic [ref=e732]:
            - 'button "Previous card: Toolbox" [disabled] [ref=e733]'
            - 'button "Next card: Toolbox" [ref=e736] [cursor=pointer]'
      - generic [ref=e739]:
        - generic [ref=e740]:
          - generic [ref=e741]: AI in the work
          - heading "AI helps draft. A person decides." [level=2] [ref=e742]
        - generic [ref=e744]:
          - article [ref=e745]:
            - heading "Draft" [level=3] [ref=e746]
            - paragraph [ref=e747]: Claude Code and GitHub Copilot draft Playwright specs, page objects and test data from a requirement or a bug report. The draft is a starting point.
          - article [ref=e760]:
            - heading "Review before merge" [level=3] [ref=e761]
            - paragraph [ref=e762]: Each generated test is read like any pull request. Does it assert a business outcome and not just that a page loaded? Are the locators stable? Is any data hard-coded? Does it pass repeatedly, not once?
          - article [ref=e773]:
            - heading "Triage" [level=3] [ref=e774]
            - paragraph [ref=e775]: AI summarises failing logs and traces to find the likely cause faster. A person decides if it is a product bug, a test bug or an environment problem.
          - article [ref=e787]:
            - heading "Guidelines" [level=3] [ref=e788]
            - paragraph [ref=e789]: The team writes testing guidelines with AI assistance.
          - article [ref=e799]:
            - heading "Guardrails" [level=3] [ref=e800]
            - paragraph [ref=e801]: No card numbers or customer data go into prompts. Nothing AI-written reaches the regression suite without a human review.
      - generic [ref=e812]:
        - generic [ref=e813]:
          - generic [ref=e814]: Domain
          - heading "Payments, from the terminal to the switch" [level=2] [ref=e815]
        - generic [ref=e816]:
          - generic [ref=e817]:
            - article [ref=e818]:
              - button [ref=e819] [cursor=pointer]:
                - generic [ref=e821]:
                  - generic [ref=e822]: Payments
                  - strong [ref=e823]: ISO 8583
            - article [ref=e827]:
              - button [ref=e828] [cursor=pointer]:
                - generic [ref=e830]:
                  - generic [ref=e831]: Payments
                  - strong [ref=e832]: ACH
            - article [ref=e836]:
              - button [ref=e837] [cursor=pointer]:
                - generic [ref=e839]:
                  - generic [ref=e840]: Payments
                  - strong [ref=e841]: SWIFT
            - article [ref=e845]:
              - button [ref=e846] [cursor=pointer]:
                - generic [ref=e848]:
                  - generic [ref=e849]: Payments
                  - strong [ref=e850]: Core Banking
            - article [ref=e854]:
              - button [ref=e855] [cursor=pointer]:
                - generic [ref=e857]:
                  - generic [ref=e858]: Payments
                  - strong [ref=e859]: Card issuing
            - article [ref=e863]:
              - button [ref=e864] [cursor=pointer]:
                - generic [ref=e866]:
                  - generic [ref=e867]: Payments
                  - strong [ref=e868]: Acquiring
            - article [ref=e872]:
              - button [ref=e873] [cursor=pointer]:
                - generic [ref=e875]:
                  - generic [ref=e876]: Payments
                  - strong [ref=e877]: Visa
            - article [ref=e881]:
              - button [ref=e882] [cursor=pointer]:
                - generic [ref=e884]:
                  - generic [ref=e885]: Payments
                  - strong [ref=e886]: Mastercard
            - article [ref=e890]:
              - button [ref=e891] [cursor=pointer]:
                - generic [ref=e893]:
                  - generic [ref=e894]: Payments
                  - strong [ref=e895]: Diners
            - article [ref=e899]:
              - button [ref=e900] [cursor=pointer]:
                - generic [ref=e902]:
                  - generic [ref=e903]: Payments
                  - strong [ref=e904]: American Express
            - article [ref=e908]:
              - button [ref=e909] [cursor=pointer]:
                - generic [ref=e911]:
                  - generic [ref=e912]: Payments
                  - strong [ref=e913]: Card management
            - article [ref=e917]:
              - button [ref=e918] [cursor=pointer]:
                - generic [ref=e920]:
                  - generic [ref=e921]: Payments
                  - strong [ref=e922]: Money transfer
            - article [ref=e926]:
              - button [ref=e927] [cursor=pointer]:
                - generic [ref=e929]:
                  - generic [ref=e930]: Payments
                  - strong [ref=e931]: POS terminals
            - article [ref=e935]:
              - button [ref=e936] [cursor=pointer]:
                - generic [ref=e937]:
                  - generic [ref=e938]:
                    - generic [ref=e939]: Payments
                    - strong [ref=e940]: ATM
                  - generic:
                    - img [aria-hidden]:
                      - generic: ATM
          - generic [ref=e944]:
            - 'button "Previous card: Payments" [disabled] [ref=e945]'
            - 'button "Next card: Payments" [ref=e948] [cursor=pointer]'
      - generic [ref=e951]:
        - generic [ref=e952]:
          - generic [ref=e953]: Credentials
          - heading "Qualifications and recognition" [level=2] [ref=e954]
        - generic [ref=e956]:
          - region "Certifications and education" [ref=e957]:
            - heading "Certifications and education" [level=3] [ref=e958]
            - generic [ref=e959]:
              - article [ref=e960]:
                - generic [ref=e961]:
                  - heading "ISTQB CTFL" [level=4] [ref=e962]
                  - paragraph [ref=e963]: ISTQB Certified Tester Foundation Level (CTFL)
              - article [ref=e965]:
                - generic [ref=e966]:
                  - heading "ITIL v3 Foundation" [level=4] [ref=e967]
                  - paragraph [ref=e968]: ITIL v3 Foundation Certificate in IT Service Management
              - article [ref=e979]:
                - generic [ref=e980]:
                  - heading "Engineering degree" [level=4] [ref=e981]
                  - paragraph [ref=e982]: B.Sc. Mechanical Power Engineering, Alexandria University, Dec 2004
          - region "Recognition" [ref=e992]:
            - heading "Recognition" [level=3] [ref=e993]
            - generic [ref=e994]:
              - article [ref=e995]:
                - generic [ref=e996]:
                  - heading "Migration award" [level=4] [ref=e997]
                  - paragraph [ref=e998]: Honor Award for completing the Sybase-to-Oracle database migration project.
              - article [ref=e1009]:
                - generic [ref=e1010]:
                  - heading "CMMI audit preparation" [level=4] [ref=e1011]
                  - paragraph [ref=e1012]: Coordinated CMMI audit preparation, supporting progression from Maturity Level 3 to Level 5.
      - generic [ref=e1027]:
        - generic [ref=e1028]:
          - generic [ref=e1029]: Live test
          - heading "Real checks, run in your browser" [level=2] [ref=e1030]
        - generic [ref=e1032]:
          - paragraph [ref=e1033]: "These run on your device when you press the button. Nothing is simulated: each result is read from the page you are looking at, and a failed check shows as failed."
          - paragraph [ref=e1034]:
            - text: The code under each check is the real Playwright spec for the same behavior, read from the repository (e2e/tests). Playwright runs in CI on every push, not in your browser.
            - link "Latest CI report (Allure)" [ref=e1035] [cursor=pointer]:
              - /url: https://mghazalde.github.io/cv-website/latest/
            - text: ·
            - link "All specs on GitHub" [ref=e1036] [cursor=pointer]:
              - /url: https://github.com/mghazalde/cv-website/tree/main/e2e/tests
          - generic [ref=e1037]:
            - generic [ref=e1038]:
              - generic [ref=e1040]: "checks: cv-site"
              - button "Run tests" [ref=e1041] [cursor=pointer]
            - log [ref=e1042]:
              - generic [ref=e1043]: $ cvtest run --all
            - generic [ref=e1045]:
              - generic [ref=e1046]: not run yet
              - generic [ref=e1047]: results come from this page, live
      - generic [ref=e1048]:
        - generic [ref=e1049]:
          - generic [ref=e1050]: Performance
          - heading "Load test results, measured with JMeter" [level=2] [ref=e1051]
        - generic [ref=e1052]:
          - paragraph [ref=e1053]: "A real Apache JMeter test plan runs against the original portfolio in GitHub Actions every day and on every change. The charts below are drawn from the stored results of those runs. Nothing is invented: if no results can be loaded, this section says so."
          - generic [ref=e1054]:
            - generic [ref=e1055]:
              - generic [ref=e1056]: 51 ms
              - text: average
            - generic [ref=e1057]:
              - generic [ref=e1058]: 96 ms
              - text: 95th percentile
            - generic [ref=e1059]:
              - generic [ref=e1060]: 1086 ms
              - text: slowest
            - generic [ref=e1061]:
              - generic [ref=e1062]: 0 %
              - text: errors
            - generic [ref=e1063]:
              - generic [ref=e1064]: "120"
              - text: requests
          - heading "Response time per run (ms)" [level=3] [ref=e1065]
          - img "Response time per run (ms)" [ref=e1066]:
            - generic [ref=e1067]: "0"
            - generic [ref=e1068]: "250"
            - generic [ref=e1069]: "500"
            - generic [ref=e1070]: "750"
            - generic [ref=e1071]: "1000"
            - 'generic "12 Dec 2026, 15:09 UTC: 104 ms" [ref=e1074]'
            - 'generic "14 Dec 2026, 11:05 UTC: 117 ms" [ref=e1075]'
            - 'generic "14 Dec 2026, 11:19 UTC: 82 ms" [ref=e1076]'
            - 'generic "15 Dec 2026, 09:33 UTC: 86 ms" [ref=e1077]'
            - 'generic "15 Dec 2026, 10:05 UTC: 51 ms" [ref=e1078]'
            - 'generic "20 Dec 2026, 11:15 UTC: 68 ms" [ref=e1079]'
            - 'generic "20 Dec 2026, 15:23 UTC: 527 ms" [ref=e1080]'
            - 'generic "20 Dec 2026, 15:42 UTC: 108 ms" [ref=e1081]'
            - 'generic "20 Dec 2026, 16:06 UTC: 363 ms" [ref=e1082]'
            - 'generic "20 Dec 2026, 18:29 UTC: 116 ms" [ref=e1083]'
            - 'generic "20 Dec 2026, 18:56 UTC: 82 ms" [ref=e1084]'
            - 'generic "20 Dec 2026, 19:09 UTC: 184 ms" [ref=e1085]'
            - 'generic "20 Dec 2026, 19:17 UTC: 82 ms" [ref=e1086]'
            - 'generic "20 Dec 2026, 22:39 UTC: 73 ms" [ref=e1087]'
            - 'generic "20 Dec 2026, 22:53 UTC: 766 ms" [ref=e1088]'
            - 'generic "21 Dec 2026, 00:18 UTC: 64 ms" [ref=e1089]'
            - 'generic "21 Dec 2026, 00:42 UTC: 91 ms" [ref=e1090]'
            - 'generic "21 Dec 2026, 01:08 UTC: 125 ms" [ref=e1091]'
            - 'generic "21 Dec 2026, 01:14 UTC: 362 ms" [ref=e1092]'
            - 'generic "21 Dec 2026, 01:26 UTC: 182 ms" [ref=e1093]'
            - 'generic "21 Dec 2026, 10:26 UTC: 75 ms" [ref=e1094]'
            - 'generic "21 Dec 2026, 10:40 UTC: 85 ms" [ref=e1095]'
            - 'generic "21 Dec 2026, 10:46 UTC: 510 ms" [ref=e1096]'
            - 'generic "21 Dec 2026, 11:36 UTC: 59 ms" [ref=e1097]'
            - 'generic "21 Dec 2026, 12:09 UTC: 115 ms" [ref=e1098]'
            - 'generic "21 Dec 2026, 12:47 UTC: 280 ms" [ref=e1099]'
            - 'generic "21 Dec 2026, 17:30 UTC: 152 ms" [ref=e1100]'
            - 'generic "21 Dec 2026, 17:38 UTC: 69 ms" [ref=e1101]'
            - 'generic "21 Dec 2026, 17:58 UTC: 67 ms" [ref=e1102]'
            - 'generic "21 Dec 2026, 18:22 UTC: 96 ms" [ref=e1103]'
            - 'generic "12 Dec 2026, 15:09 UTC: 44 ms" [ref=e1104]'
            - 'generic "14 Dec 2026, 11:05 UTC: 40 ms" [ref=e1105]'
            - 'generic "14 Dec 2026, 11:19 UTC: 33 ms" [ref=e1106]'
            - 'generic "15 Dec 2026, 09:33 UTC: 45 ms" [ref=e1107]'
            - 'generic "15 Dec 2026, 10:05 UTC: 32 ms" [ref=e1108]'
            - 'generic "20 Dec 2026, 11:15 UTC: 35 ms" [ref=e1109]'
            - 'generic "20 Dec 2026, 15:23 UTC: 115 ms" [ref=e1110]'
            - 'generic "20 Dec 2026, 15:42 UTC: 45 ms" [ref=e1111]'
            - 'generic "20 Dec 2026, 16:06 UTC: 86 ms" [ref=e1112]'
            - 'generic "20 Dec 2026, 18:29 UTC: 49 ms" [ref=e1113]'
            - 'generic "20 Dec 2026, 18:56 UTC: 42 ms" [ref=e1114]'
            - 'generic "20 Dec 2026, 19:09 UTC: 54 ms" [ref=e1115]'
            - 'generic "20 Dec 2026, 19:17 UTC: 49 ms" [ref=e1116]'
            - 'generic "20 Dec 2026, 22:39 UTC: 38 ms" [ref=e1117]'
            - 'generic "20 Dec 2026, 22:53 UTC: 118 ms" [ref=e1118]'
            - 'generic "21 Dec 2026, 00:18 UTC: 35 ms" [ref=e1119]'
            - 'generic "21 Dec 2026, 00:42 UTC: 36 ms" [ref=e1120]'
            - 'generic "21 Dec 2026, 01:08 UTC: 45 ms" [ref=e1121]'
            - 'generic "21 Dec 2026, 01:14 UTC: 79 ms" [ref=e1122]'
            - 'generic "21 Dec 2026, 01:26 UTC: 61 ms" [ref=e1123]'
            - 'generic "21 Dec 2026, 10:26 UTC: 34 ms" [ref=e1124]'
            - 'generic "21 Dec 2026, 10:40 UTC: 38 ms" [ref=e1125]'
            - 'generic "21 Dec 2026, 10:46 UTC: 97 ms" [ref=e1126]'
            - 'generic "21 Dec 2026, 11:36 UTC: 34 ms" [ref=e1127]'
            - 'generic "21 Dec 2026, 12:09 UTC: 46 ms" [ref=e1128]'
            - 'generic "21 Dec 2026, 12:47 UTC: 60 ms" [ref=e1129]'
            - 'generic "21 Dec 2026, 17:30 UTC: 59 ms" [ref=e1130]'
            - 'generic "21 Dec 2026, 17:38 UTC: 33 ms" [ref=e1131]'
            - 'generic "21 Dec 2026, 17:58 UTC: 44 ms" [ref=e1132]'
            - 'generic "21 Dec 2026, 18:22 UTC: 51 ms" [ref=e1133]'
            - generic [ref=e1134]: 12 Dec 15:09
            - generic [ref=e1135]: 20 Dec 18:56
            - generic [ref=e1136]: 21 Dec 01:26
            - generic [ref=e1137]: 18:22
          - generic [ref=e1138]:
            - generic [ref=e1139]: Average
            - generic [ref=e1141]: 95th percentile
            - generic [ref=e1143]: UTC
          - heading "Latest run by request (ms)" [level=3] [ref=e1144]
          - img "Latest run by request (ms)" [ref=e1145]:
            - generic [ref=e1146]:
              - generic [ref=e1147]: CV PDF (DE)
              - generic [ref=e1151]: 38 / 72 ms
            - generic [ref=e1152]:
              - generic [ref=e1153]: CV PDF (EN)
              - generic [ref=e1157]: 42 / 94 ms
            - generic [ref=e1158]:
              - generic [ref=e1159]: Favicon
              - generic [ref=e1163]: 40 / 69 ms
            - generic [ref=e1164]:
              - generic [ref=e1165]: Home page
              - generic [ref=e1169]: 90 / 108 ms
            - generic [ref=e1170]:
              - generic [ref=e1171]: Link preview image
              - generic [ref=e1175]: 46 / 116 ms
          - paragraph [ref=e1176]:
            - text: "Latest run: 21 Dec 2026, 18:22 UTC · Apache JMeter 5.6.3 · via GitHub Actions · Target: mohamed-ghazal.pages.dev · 30 runs ·"
            - link "View this run on GitHub" [ref=e1177] [cursor=pointer]:
              - /url: https://github.com/mghazalde/cv-website/actions/runs/50868323383
            - text: Measured from the test runner, not from your device.
      - region "Languages Contact" [ref=e1178]:
        - generic [ref=e1180]:
          - heading "Languages" [level=3] [ref=e1181]
          - generic [ref=e1182]:
            - generic [ref=e1183]: Arabic
            - generic [ref=e1186]: Native
          - generic [ref=e1187]:
            - generic [ref=e1188]: English
            - generic [ref=e1191]: Advanced
          - generic [ref=e1192]:
            - generic [ref=e1193]: German
            - generic [ref=e1196]: Intermediate (B1)
        - region "Contact" [ref=e1197]:
          - heading "Contact" [level=3] [ref=e1198]
          - generic [ref=e1199]:
            - article [ref=e1200]:
              - generic [ref=e1201]:
                - heading "Location" [level=4] [ref=e1202]
                - paragraph [ref=e1203]: Munich, Germany (CET / CEST)
            - link "Send an email" [ref=e1216] [cursor=pointer]:
              - /url: mailto:m.aa.ghazal@gmail.com
              - generic [ref=e1217]:
                - heading "Email" [level=4] [ref=e1218]
                - paragraph [ref=e1219]: m.aa.ghazal@gmail.com
            - link "LinkedIn profile" [ref=e1229] [cursor=pointer]:
              - /url: https://www.linkedin.com/in/mohamed-ghazal-309595194
              - generic [ref=e1230]:
                - heading "LinkedIn" [level=4] [ref=e1231]
                - paragraph [ref=e1232]: mohamed-ghazal-309595194
            - link "GitHub profile" [ref=e1245] [cursor=pointer]:
              - /url: https://github.com/mghazalde
              - generic [ref=e1246]:
                - heading "GitHub" [level=4] [ref=e1247]
                - paragraph [ref=e1248]: mghazalde
            - link "Download CV (PDF)" [ref=e1259] [cursor=pointer]:
              - /url: /Mohamed_Ghazal_CV.pdf
              - generic [ref=e1260]:
                - heading "Download CV" [level=4] [ref=e1261]
                - paragraph [ref=e1262]: PDF document
      - paragraph [ref=e1275]: Mohamed Ghazal
```

# Test source

```ts
  36  | test('STYLE-02 direct anonymous route has no horizontal overflow @mobile', async ({page}) => {
  37  |   const response = await page.goto('/apple-style/');
  38  |   expect(response?.status()).toBe(200);
  39  |   await expect(page.locator('main h1')).toHaveText(/Mohamed\s*Ghazal/);
  40  |   await expect(page.getByRole('link',{name:'Classic Portfolio',exact:true})).toHaveAttribute('href','/classic/');
  41  |   expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth + 1));
  42  | });
  43  | 
  44  | test('STYLE-03 browse the Store shelves and open a matching case study @mobile', async ({page}) => {
  45  |   await page.emulateMedia({reducedMotion:'reduce'});
  46  |   await page.goto('/');
  47  |   await expect(page.locator('.mg-store-emblem path[data-mark=mg]')).toBeVisible();
  48  |   await expect(page.getByRole('navigation',{name:'Browse by topic'}).getByRole('link')).toHaveCount(9);
  49  |   const highlights = page.locator('#mg-feature-rail');
  50  |   const next = page.getByRole('button',{name:'Next card: Highlights.'});
  51  |   const previous = page.getByRole('button',{name:'Previous card: Highlights.'});
  52  |   await expect(previous).toBeDisabled();
  53  |   await expect(next).toBeEnabled();
  54  |   await next.click();
  55  |   await expect.poll(() => highlights.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  56  |   await previous.click();
  57  |   await expect.poll(() => highlights.evaluate(el => el.scrollLeft)).toBe(0);
  58  |   await page.locator('#mg-project-shelf-rail').getByRole('button',{name:/SIMO Payment Switch/}).click();
  59  |   await expect(page.locator('#mg-shelf-case-5-details').getByRole('heading')).toHaveText('SIMO Payment Switch');
  60  |   await expect(page.locator('#projects .mg-project-tile')).toHaveCount(8);
  61  | });
  62  | 
  63  | test('STYLE-04 all eight projects are in one row and open their own case study @mobile', async ({page}) => {
  64  |   await page.emulateMedia({reducedMotion:'reduce'});
  65  |   await page.goto('/');
  66  |   const shelf = page.getByRole('region', {name:/^Projects\. Eight case studies/});
  67  |   const rail = shelf.locator('#mg-project-shelf-rail');
  68  |   const cards = rail.locator('.mg-project-tile');
  69  |   const projects = [
  70  |     [5, 'SIMO Payment Switch'], [2, 'Ria Money Transfer'], [7, 'Sybase-to-Oracle Migration'],
  71  |     [4, 'Piraeus Bank'], [1, 'Selenium-to-Playwright Migration'], [3, 'epay Green Card'],
  72  |     [6, 'OMV Payment System'], [8, 'RBL Bank UAT'],
  73  |   ] as const;
  74  |   await expect(cards).toHaveCount(projects.length);
  75  |   const previous = shelf.getByRole('button', {name:'Previous card: Projects.'});
  76  |   const next = shelf.getByRole('button', {name:'Next card: Projects.'});
  77  |   await expect(previous).toBeDisabled();
  78  |   for (let i = 0; i < projects.length && await next.isEnabled(); i++) {
  79  |     const before = await rail.evaluate(el => el.scrollLeft);
  80  |     await next.click();
  81  |     await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(before);
  82  |   }
  83  |   await expect(next).toBeDisabled();
  84  |   await expect(cards.last()).toBeInViewport({ratio:0.85});
  85  |   for (let i = 0; i < projects.length && await previous.isEnabled(); i++) {
  86  |     const before = await rail.evaluate(el => el.scrollLeft);
  87  |     await previous.click();
  88  |     await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeLessThan(before);
  89  |   }
  90  |   await expect(previous).toBeDisabled();
  91  |   const details = rail.locator('.mg-project-slot-details:visible');
  92  |   const numbered = ['Selenium-to-Playwright Migration','Ria Money Transfer','epay Green Card','Piraeus Bank Card Management System','SIMO Payment Switch','OMV Payment System','Sybase-to-Oracle Migration','RBL Bank UAT'];
  93  |   for (const [index, [id, title]] of projects.entries()) {
  94  |     const card = cards.nth(index);
  95  |     await expect(card.locator('.mg-project-tile-title')).toHaveText(title);
  96  |     await expect(card).toHaveAttribute('id',`mg-shelf-case-${id}`);
  97  |     await card.scrollIntoViewIfNeeded();
  98  |     const y = await page.evaluate(() => scrollY);
  99  |     await card.click();
  100 |     await expect(card).toHaveAttribute('aria-expanded','true');
  101 |     await expect(cards.and(rail.locator('[aria-expanded=true]'))).toHaveCount(1);
  102 |     await expect(details.getByRole('heading')).toHaveText(numbered[id-1]);
  103 |     await expect(card).toBeHidden();
  104 |     expect(await details.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.parentElement!.getBoundingClientRect();return Math.abs(a.top-b.top)<1&&Math.abs(a.left-b.left)<1&&Math.abs(a.width-b.width)<1})).toBe(true);
  105 |     await expect(details.getByRole('button',{name:'Close case study'})).toBeFocused();
  106 |     await expect(details.locator('dt')).toHaveText(['Problem','Work','Tools','Result']);
  107 |     expect(await details.locator('dd').evaluateAll(xs=>xs.every(x=>x.textContent?.trim()))).toBe(true);
  108 |     expect(Math.abs(await page.evaluate(() => scrollY) - y)).toBeLessThan(4);
  109 |   }
  110 |   const open = cards.last();
  111 |   const close = details.getByRole('button',{name:'Close case study'});
  112 |   await close.click();
  113 |   await expect(details).toBeHidden();
  114 |   await expect(open).toBeFocused();
  115 |   await open.press('Space');
  116 |   await expect(details).toBeVisible();
  117 |   await open.press('Escape');
  118 |   await expect(details).toBeHidden();
  119 |   await page.getByRole('button', {name:'Auf Deutsch wechseln'}).click();
  120 |   await expect(shelf).toHaveCount(0);
  121 |   const germanShelf=page.getByRole('region', {name:/^Projekte\. Acht Fallstudien/});
  122 |   await expect(germanShelf.locator('.mg-project-tile')).toHaveCount(8);
  123 |   await germanShelf.locator('#mg-shelf-case-1').click();
  124 |   await expect(germanShelf.locator('#mg-shelf-case-1-details h3')).toHaveText('Selenium-zu-Playwright-Migration');
  125 |   await expect(germanShelf.locator('#mg-shelf-case-1-details dt')).toHaveText(['Ausgangslage','Arbeit','Werkzeuge','Ergebnis']);
  126 | });
  127 | 
  128 | test('STYLE-05 Career shows six working role cards and links skill evidence @mobile', async ({page}) => {
  129 |   await page.emulateMedia({reducedMotion:'reduce'});
  130 |   await page.goto('/');
  131 |   const career = page.locator('#career');
  132 |   const cards = career.locator('#mg-career-rail .mg-role-card');
  133 |   const reveals = career.locator('.mg-role-reveal:visible');
  134 |   const visibleCards = career.locator('#mg-career-rail .mg-role-slot:not([hidden]) .mg-role-card');
  135 |   const order = await page.locator('.mg-content section[id]').evaluateAll(els => els.map(el => el.id).filter(id => !id.startsWith('mg-highlight-content')));
> 136 |   expect(order).toEqual(['mg-feature','projects','career','approaches','skills','ai','domain','more','tests','perf','languages-contact']);
      |                 ^ Error: expect(received).toEqual(expected) // deep equality
  137 |   expect(await career.evaluate(el => el.previousElementSibling?.id)).toBe('projects');
  138 |   await expect(cards).toHaveCount(6);
  139 |   await expect(reveals).toHaveCount(0);
  140 |   const colors = await cards.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).backgroundColor));
  141 |   expect(new Set(colors).size).toBe(1);
  142 |   const allSameSize = async () => new Set(await visibleCards.evaluateAll(nodes => nodes.map(node => {
  143 |     const el=node as HTMLElement; return `${el.offsetWidth}×${el.offsetHeight}`;
  144 |   }))).size;
  145 |   await expect.poll(allSameSize).toBe(1);
  146 |   await expect(career.getByRole('button',{name:'Previous card: Career'})).toBeDisabled();
  147 |   for (let i = 0; i < 6; i++) {
  148 |     const card = cards.nth(i);
  149 |     const title = await card.locator('.mg-role-title').innerText();
  150 |     const id = (await card.getAttribute('aria-controls'))!;
  151 |     const details = career.locator(`#${id}`);
  152 |     await card.click();
  153 |     await expect(card).toHaveAttribute('aria-expanded','true');
  154 |     await expect(reveals).toHaveCount(1);
  155 |     await expect(details.getByRole('heading')).toHaveText(title);
  156 |     await expect(details.getByRole('listitem').first()).toBeVisible();
  157 |     await expect(card).toBeHidden();
  158 |     await expect(visibleCards).toHaveCount(5);
  159 |     const ids = await visibleCards.evaluateAll(nodes => nodes.map(node => node.id));
  160 |     expect(ids).toEqual(['r6','r5','r4','r3','r2','r1'].filter((_, n) => n !== i).map(id => `mg-career-role-${id}`));
  161 |     expect(await details.evaluate((el) => {
  162 |       const panel = el.getBoundingClientRect();
  163 |       const area = el.parentElement!.getBoundingClientRect();
  164 |       const rail = el.parentElement!.querySelector('#mg-career-rail')!.getBoundingClientRect();
  165 |       return Math.abs(panel.width - area.width) < 1 && panel.bottom <= rail.top + 1;
  166 |     })).toBe(true);
  167 |   }
  168 |   const lastClose = reveals.getByRole('button',{name:'Close role details'});
  169 |   await expect(lastClose).toBeFocused();
  170 |   await lastClose.press('Escape');
  171 |   await expect(reveals).toHaveCount(0);
  172 |   await expect(cards.last()).toBeFocused();
  173 |   await expect(career.getByRole('button',{name:'Next card: Career'})).toBeDisabled();
  174 |   await cards.last().press('Enter');
  175 |   await expect(reveals).toHaveCount(1);
  176 |   await lastClose.click();
  177 |   await expect(reveals).toHaveCount(0);
  178 |   await expect(career.getByRole('heading',{name:'Time by focus'})).toBeVisible();
  179 |   await expect(career.getByRole('heading',{name:'Years by country'})).toBeVisible();
  180 |   await page.getByRole('searchbox',{name:'Search skills'}).or(page.getByRole('textbox',{name:'Search skills'})).fill('Oracle DB');
  181 |   await page.getByRole('button',{name:'Oracle DB',exact:true}).click();
  182 |   const oracleEvidence = page.getByRole('region',{name:'Oracle DB',exact:true});
  183 |   await expect(oracleEvidence.getByRole('button',{name:/^Open Career card:/})).toHaveCount(1);
  184 |   await expect(reveals).toHaveCount(0);
  185 |   await oracleEvidence.getByRole('button',{name:'Open Career card: Senior Software Test Engineer',exact:true}).click();
  186 |   await expect(career.locator('#mg-career-role-r3')).toHaveAttribute('aria-expanded','true');
  187 |   await expect(reveals.getByText('Matching experience',{exact:true})).toBeInViewport();
  188 |   await expect(reveals).toContainText('International Turnkey Systems');
  189 |   await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  190 |   await expect(career.getByRole('button',{name:'Nächste Karte: Karriere'})).toBeVisible();
  191 |   await expect(cards.first().locator('.mg-role-years')).toHaveText(/2022–heute/);
  192 |   await expect(career.getByText('Passende Erfahrung',{exact:true})).toBeVisible();
  193 |   await expect.poll(allSameSize).toBe(1);
  194 | });
  195 | 
  196 | test('STYLE-06 Career cards show locally bundled employer marks @mobile', async ({page}) => {
  197 |   await page.goto('/#career');
  198 |   const logos = page.locator('#mg-career-rail .mg-role-brand');
  199 |   await expect(logos).toHaveCount(6);
  200 |   expect(await logos.evaluateAll(nodes => nodes.map(el => el.getAttribute('data-company')))).toEqual(['epay','epay','its','its','its','aboul-fotouh']);
  201 |   await expect.poll(() => logos.locator('img').evaluateAll(nodes => nodes.every(el => {
  202 |     const img = el as HTMLImageElement;
  203 |     return img.complete && img.naturalWidth > 0 && img.src.startsWith('data:image/png');
  204 |   }))).toBe(true);
  205 |   await expect(page.locator('#mg-career-role-r4 .mg-role-org')).toHaveText('ITS, Republic Bank (client)');
  206 |   await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  207 |   await expect(logos).toHaveCount(6);
  208 | });
  209 | 
  210 | test('STYLE-07 AI workflow preserves its five illustrated cards in both languages @mobile', async ({page}) => {
  211 |   await page.goto('/#ai');
  212 |   const tiles = page.locator('#ai .mg-ai-card');
  213 |   await expect(tiles.locator('h3')).toHaveText(['Draft','Review before merge','Triage','Guidelines','Guardrails']);
  214 |   await expect(tiles.locator('svg[aria-hidden=true]')).toHaveCount(5);
  215 |   await expect(tiles.last().locator('p')).toContainText('without a human review');
  216 |   await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  217 |   await expect(tiles.locator('h3')).toHaveText(['Entwurf','Review vor dem Merge','Fehleranalyse','Richtlinien','Leitplanken']);
  218 |   await expect(tiles.last().locator('p')).toContainText('ohne menschliches Review');
  219 |   expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  220 | });
  221 | 
  222 | test('STYLE-08 Projects navigation targets the single illustrated shelf @mobile', async ({page}) => {
  223 |   await page.emulateMedia({reducedMotion:'reduce'});
  224 |   await page.goto('/#projects');
  225 |   const shelf = page.getByRole('region', {name:/^Projects\. Eight case studies/});
  226 |   await expect(shelf).toHaveAttribute('id','projects');
  227 |   await expect(shelf.getByRole('heading')).toBeInViewport();
  228 |   await expect(page.locator('[id="projects"]')).toHaveCount(1);
  229 |   await expect(page.locator('.mg-case-grid, .mg-case-card')).toHaveCount(0);
  230 |   await page.getByRole('button',{name:'Sections'}).click();
  231 |   const menu = page.locator('#mg-section-list');
  232 |   await menu.getByRole('link',{name:'Projects'}).click();
  233 |   await expect(menu).toBeHidden();
  234 |   await expect(shelf.getByRole('heading')).toBeFocused();
  235 |   await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  236 |   const germanShelf = page.getByRole('region', {name:/^Projekte\. Acht Fallstudien/});
```