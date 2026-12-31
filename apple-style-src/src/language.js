// Original production English to German labels and dynamic translations.
var D={
"Selenium to Playwright: migrating 1,500 regression tests":"Selenium zu Playwright: Migration von 1.500 Regressionstests",
"Our regression suite had grown to 1,500 Selenium scripts built on SHAFT ENGINE, which we had chosen for its built-in reporting, screenshots and video recording. On Jenkins with a dedicated runner that kept Maven dependencies warm, it ran fast. When the company moved to GitHub Actions, every run landed on a fresh runner, dependency downloads pushed a full run to three hours, and Selenium's wait handling kept producing synchronization failures. We needed a newer, faster framework that solved both problems without infrastructure workarounds.":"Unsere Regressionssuite war auf 1.500 Selenium-Skripte angewachsen, aufgebaut auf SHAFT ENGINE, das wir wegen der eingebauten Reports, Screenshots und Videoaufzeichnungen gew\u00e4hlt hatten. Auf Jenkins mit einem dedizierten Runner, der die Maven-Dependencies warm hielt, lief sie schnell. Als das Unternehmen zu GitHub Actions wechselte, landete jeder Lauf auf einem frischen Runner, das Herunterladen der Dependencies trieb einen kompletten Lauf auf drei Stunden, und Seleniums Wait-Handling produzierte immer wieder Synchronisationsfehler. Wir brauchten ein neueres, schnelleres Framework, das beide Probleme ohne Infrastruktur-Workarounds l\u00f6st.",
"I started with a proof of concept on the most critical payment flows to demonstrate Playwright's speed and stability. With buy-in secured, I built the full Page Object Model framework first: page objects, fixtures, test data handling and Allure reporting, so migration became filling, not designing. Scripts migrated risk-first, critical payment workflows and high-risk changes before everything else, while the old suite kept running in parallel until the new coverage proved itself. The suite was wired into CI to run on every pull request, flaky tests were tracked, isolated and fixed, and I coached our manual testers into automation with continuous code reviews.":"Ich begann mit einem Proof of Concept auf den kritischsten Payment-Flows, um Playwrights Geschwindigkeit und Stabilit\u00e4t zu zeigen. Nach der Zustimmung baute ich zuerst das vollst\u00e4ndige Page-Object-Model-Framework: Page Objects, Fixtures, Testdatenverwaltung und Allure-Reporting, sodass die Migration zum Ausf\u00fcllen wurde, nicht zum Entwerfen. Die Skripte migrierten risikobasiert: kritische Payment-Workflows und risikoreiche \u00c4nderungen zuerst, w\u00e4hrend die alte Suite parallel weiterlief, bis die neue Abdeckung sich bewiesen hatte. Die Suite wurde in die CI eingebunden und l\u00e4uft bei jedem Pull Request, flaky Tests wurden verfolgt, isoliert und behoben, und ich coachte unsere manuellen Tester in die Automatisierung, mit kontinuierlichen Code-Reviews.",
"Runtime dropped from three hours to 45 minutes (-75%), the flaky-test rate fell to 3%, and all 1,500 scripts now run on every pull request.":"Die Laufzeit fiel von drei Stunden auf 45 Minuten (-75 %), die Flaky-Test-Quote sank auf 3 %, und alle 1.500 Skripte laufen jetzt bei jedem Pull Request.",
"QA · FINTECH · PAYMENTS":"QA · FINTECH · ZAHLUNGSVERKEHR",
"Impact":"Ergebnisse","Career":"Karriere","Skills":"Skills","Live test":"Live-Test","Domain":"Fachgebiet","Projects":"Projekte","Credentials":"Qualifikationen",
"Senior QA Engineer, Test Automation Lead. Fintech and payments.":"Senior QA Engineer, Test Automation Lead. Fintech und Zahlungsverkehr.",
"1,500 tests migrated \u00b7 3 h \u2192 45 min":"1.500 Tests migriert \u00b7 3 Std. \u2192 45 Min.",
"ISTQB-certified, with 14+ years testing banking and payment systems. Hands-on in manual testing and Playwright automation, while leading a team of five. Based in Munich, German citizen, no visa sponsorship required.":"ISTQB-zertifiziert, mit \u00fcber 14 Jahren Erfahrung im Testen von Bank- und Zahlungssystemen. Praxiserfahrung in manuellem Testen und Playwright-Automatisierung, dazu F\u00fchrung eines F\u00fcnferteams. Wohnhaft in M\u00fcnchen, deutscher Staatsb\u00fcrger, keine Visa-Unterst\u00fctzung n\u00f6tig.",
"See the impact":"Ergebnisse ansehen","Explore the career":"Karriere ansehen","Contact":"Kontakt",
"LinkedIn profile":"LinkedIn-Profil","GitHub profile":"GitHub-Profil","Send an email":"E-Mail senden","Replay":"Wiederholen","Replay pipeline":"Pipeline wiederholen","QA pipeline summary":"Zusammenfassung der QA-Pipeline",
"JavaScript / TypeScript":"JavaScript / TypeScript","100% automated":"zu 100 % automatisiert","80% automated":"zu 80 % automatisiert","every pull request":"bei jedem Pull Request","built into the framework":"im Framework integriert","API regression":"API-Regression","UI regression":"UI-Regression","Runs in CI":"L\u00e4uft in der CI","Allure reports":"Allure-Reports","Performance":"Performance","Playwright suites":"Playwright-Suites",
"running\u2026":"l\u00e4uft\u2026","\u2713 passed":"\u2713 bestanden","1,500 scripts migrated, 3 h \u2192 45 min":"1.500 Skripte migriert, 3 Std. \u2192 45 Min.",
"years in QA":"Jahre in der QA","scripts migrated":"migrierte Skripte","shorter regression runtime":"k\u00fcrzere Regressionslaufzeit","engineers led":"gef\u00fchrte Engineers","releases a year tested":"getestete Releases pro Jahr",
"Headline result":"Kernergebnis","1,500 regression scripts, three hours down to 45 minutes":"1.500 Regressionsskripte: von drei Stunden auf 45 Minuten",
"The suite was moved from Selenium/SHAFT to Playwright in JavaScript and TypeScript. Press run to replay both suites side by side, sped up. The clock shows simulated minutes.":"Die Suite wurde von Selenium/SHAFT auf Playwright in JavaScript und TypeScript umgezogen. Mit dem Button laufen beide Suiten im Vergleich im Zeitraffer ab. Die Uhr zeigt simulierte Minuten.",
"Run both suites":"Beide Suiten starten","Run again":"Erneut starten","Before: Selenium/SHAFT":"Vorher: Selenium/SHAFT","After: Playwright":"Nachher: Playwright",
"flaky-test rate after the migration":"Flaky-Test-Quote nach der Migration","runtime, 3 h to 45 min":"Laufzeit, 3 Std. auf 45 Min.","Flaky-test rate 3 percent":"Flaky-Test-Quote 3 Prozent","Runtime reduced by 75 percent":"Laufzeit um 75 Prozent reduziert",
"Three countries, one steady path into QA leadership":"Drei L\u00e4nder, ein stetiger Weg in die QA-F\u00fchrung",
"Highlighted: roles for ":"Hervorgehoben: Rollen f\u00fcr ",
"Selected SHAFT ENGINE (Selenium ecosystem) for the first UI automation implementation at epay.":"SHAFT ENGINE (Selenium-Ökosystem) für die erste UI-Automatisierungsimplementierung bei epay ausgewählt.","Migrated 1,500 regression scripts from Selenium/SHAFT to Playwright (JavaScript/TypeScript), cutting runtime by 75%, from three hours to 45 minutes, and lowering the flaky-test rate to 3%.":"1.500 Regressionsskripte von Selenium/SHAFT auf Playwright (JavaScript/TypeScript) migriert; Laufzeit um 75 % gesenkt, von drei Stunden auf 45 Minuten, und die Flaky-Test-Quote auf 3 % reduziert.",
"Led testing of the admin controls API and maker-checker approval workflows, verifying role-based access (admin, checker, editor) so each user can see and do only what their role allows.":"Tests der Admin-Controls-API und der Maker-Checker-Genehmigungsworkflows geführt und rollenbasierte Zugriffsrechte (Admin, Checker, Editor) geprüft, sodass jeder Benutzer nur sieht und tut, was seine Rolle erlaubt.",
"Tested a credit card issuing feature, including fee, recurring-charge and interest calculations and the business rules for when a fee is charged or waived.":"Test einer Kreditkarten-Issuing-Funktion, einschließlich der Berechnung von Gebühren, wiederkehrenden Entgelten und Zinsen sowie der Regeln, wann eine Gebühr erhoben oder erlassen wird.",
"Lead five engineers, review test code and coach manual testers in automation.":"Leite f\u00fcnf Engineers, reviewe Testcode und coache manuelle Tester in der Automatisierung.",
"Define risk-based regression scope and release criteria for the REN card management platform.":"Lege den risikobasierten Regressionsumfang und die Release-Kriterien f\u00fcr die Kartenmanagement-Plattform REN fest.",
"Prepare quarterly Visa and Mastercard testing guidelines.":"Erstelle viertelj\u00e4hrlich die Test-Richtlinien f\u00fcr Visa und Mastercard.",
"Integrate automated regression suites into Jenkins and GitHub Actions.":"Integriere automatisierte Regressionssuiten in Jenkins und GitHub Actions.",
"Report results and release risks through Jira and TestRail.":"Berichte Ergebnisse und Release-Risiken \u00fcber Jira und TestRail.",
"Built the test automation framework myself, including page objects, fixtures, test data handling and Allure reporting; the tests run in CI on every pull request.":"Das Test-Automatisierungs-Framework selbst aufgebaut, inklusive Page Objects, Fixtures, Testdatenverwaltung und Allure-Reporting; die Tests laufen bei jedem Pull Request in der CI.",
"Automated 80% of UI regression and 100% of API regression; API tests also run in Playwright alongside an in-house transaction-testing tool. Automated regression catches defects before release.":"80 % der UI-Regression und 100 % der API-Regression automatisiert; die API-Tests laufen ebenfalls in Playwright, zusammen mit einem hausinternen Tool f\u00fcr Transaktionstests. Die automatisierte Regression findet Fehler vor dem Release.",
"Run performance tests with JMeter and visualize the results in Grafana.":"F\u00fchre Performance-Tests mit JMeter durch und visualisiere die Ergebnisse in Grafana.",
"Supported database servers, backups, terminal systems and networks.":"Betreuung von Datenbankservern, Backups, Terminalsystemen und Netzwerken.",
"Managed source code baselines, version control and release builds, tracing approved changes into delivered software.":"Verwaltung von Quellcode-Baselines, Versionskontrolle und Release-Builds; freigegebene \u00c4nderungen bis in die ausgelieferte Software nachverfolgt.",
"Coordinated release packaging, configuration records and pre-delivery audits to support controlled, reproducible releases.":"Koordination von Release-Paketierung, Konfigurationsunterlagen und Audits vor der Auslieferung f\u00fcr kontrollierte, reproduzierbare Releases.",
"Resolved build issues and configuration discrepancies with development and QA teams; prepared evidence for CMMI audits.":"Build-Probleme und Konfigurationsabweichungen gemeinsam mit Entwicklungs- und QA-Teams gel\u00f6st; Nachweise f\u00fcr CMMI-Audits vorbereitet.",
"Developed verification and validation plans, scenarios and test cases for banking applications under CMMI Maturity Level 5 processes.":"Verifikations- und Validierungspl\u00e4ne, Szenarien und Testf\u00e4lle f\u00fcr Bankanwendungen nach CMMI-Reifegrad-5-Prozessen entwickelt.",
"Translated business and functional requirements into test conditions and expected results for critical banking workflows.":"Fachliche und funktionale Anforderungen in Testbedingungen und erwartete Ergebnisse f\u00fcr kritische Bank-Workflows \u00fcbersetzt.",
"Executed functional, integration, regression and post-release tests; used recurring defect patterns to extend regression coverage.":"Funktions-, Integrations-, Regressions- und Post-Release-Tests durchgef\u00fchrt; wiederkehrende Fehlermuster genutzt, um die Regressionsabdeckung zu erweitern.",
"Sole onsite QA engineer for Republic Bank's core banking rollout: UAT for ACI money transfer and automatic signature verification applications.":"Einziger QA Engineer vor Ort beim Core-Banking-Rollout der Republic Bank: UAT f\u00fcr ACI-Geldtransfer- und automatische Unterschriftspr\u00fcfungsanwendungen.",
"Validated ACH and SWIFT payment workflows through functional and integration testing.":"ACH- und SWIFT-Zahlungsworkflows durch Funktions- und Integrationstests validiert.",
"Investigated POS and ATM failures through ISO 8583 log analysis and reported test progress and release risks to client stakeholders.":"POS- und ATM-St\u00f6rungen durch Analyse von ISO-8583-Logs untersucht und Teststand sowie Release-Risiken an Stakeholder des Kunden berichtet.",
"Built automation proofs of concept with Selenium and Microsoft Coded UI.":"Automatisierungs-Prototypen (Proofs of Concept) mit Selenium und Microsoft Coded UI aufgebaut.",
"Manually tested the Ria Money Transfer and epay Green Card mobile apps, then automated their test workflows with Appium.":"Die mobilen Apps Ria Money Transfer und epay Green Card manuell getestet und die Test-Workflows anschlie\u00dfend mit Appium automatisiert.",
"Designed and executed functional and regression tests for 12 releases per year.":"Funktions- und Regressionstests f\u00fcr 12 Releases pro Jahr entworfen und durchgef\u00fchrt.",
"Validated card management REST APIs with Postman and REST Assured.":"REST-APIs des Kartenmanagements mit Postman und REST Assured validiert.",
"Executed Visa, Mastercard, AMEX and Diners certification tests with payment simulators; led POS terminal pilot testing and UAT at OMV fuel stations.":"Zertifizierungstests f\u00fcr Visa, Mastercard, AMEX und Diners mit Zahlungssimulatoren durchgef\u00fchrt; Pilottests f\u00fcr POS-Terminals und UAT an OMV-Tankstellen geleitet.",
"Contributed to JMeter performance tests; verified database migrations and data consistency.":"Zu JMeter-Performance-Tests beigetragen; Datenbankmigrationen und Datenkonsistenz verifiziert.",
"Time by focus":"Zeitanteil nach Schwerpunkt","Share of career time by focus":"Anteil der Karrierezeit nach Schwerpunkt",
"IT support":"IT-Support","Release management":"Release-Management","QA engineering":"QA-Engineering","QA and automation lead":"QA- und Automatisierungsleitung",
"Computed from the role dates on the CV. QA and lead roles together span":"Berechnet aus den Zeitr\u00e4umen der Stationen im Lebenslauf. QA- und F\u00fchrungsrollen zusammen umfassen",
"Years by country":"Jahre nach Land","Cairo and Alexandria, Port of Spain, Munich.":"Kairo und Alexandria, Port of Spain, M\u00fcnchen.",
"Toolbox":"Werkzeugkasten","Skills, grouped the way the work is done":"Skills, gruppiert nach der Art der Arbeit",
"All":"Alle","Web automation":"Web-Automatisierung","Manual testing":"Manuelles Testen","Database":"Datenbanken","CI/CD and tools":"CI/CD und Tools","Performance and monitoring":"Performance und Monitoring","AI coding tools":"KI-Coding-Tools",
"Search a tool, for example Jenkins":"Tool suchen, z. B. Jenkins","Search skills":"Skills durchsuchen","Nothing on the CV matches that search.":"Dazu steht nichts im Lebenslauf.",
"Functional":"Funktional","Exploratory":"Explorativ","Risk-based design":"Risikobasiertes Testdesign","Ria Money Transfer app":"Ria-Money-Transfer-App","epay Green Card app":"epay-Green-Card-App","Data validation":"Datenvalidierung","Migration testing":"Migrationstests","Linux (basic)":"Linux (Grundkenntnisse)","End-to-end":"End-to-End","SHAFT Engine":"SHAFT Engine",
"Project on the CV: Sybase-to-Oracle Migration. Database migration testing, data validation and application regression testing.":"Projekt im Lebenslauf: Sybase-to-Oracle-Migration. Datenbank-Migrationstests, Datenvalidierung und Anwendungs-Regressionstests.",
"See it on the timeline":"In der Zeitleiste ansehen","See matching career cards":"Passende Karrierekarten ansehen",
"AI in the work":"KI in der Arbeit","AI helps draft. A person decides.":"KI entwirft. Ein Mensch entscheidet.",
"Draft":"Entwurf","Claude Code and GitHub Copilot draft Playwright specs, page objects and test data from a requirement or a bug report. The draft is a starting point.":"Claude Code und GitHub Copilot entwerfen Playwright-Specs, Page Objects und Testdaten aus einer Anforderung oder einem Bug-Report. Der Entwurf ist ein Ausgangspunkt.",
"Review before merge":"Review vor dem Merge","Each generated test is read like any pull request. Does it assert a business outcome and not just that a page loaded? Are the locators stable? Is any data hard-coded? Does it pass repeatedly, not once?":"Jeder generierte Test wird wie jeder Pull Request gelesen. Pr\u00fcft er ein fachliches Ergebnis und nicht nur, dass eine Seite geladen wurde? Sind die Locators stabil? Gibt es fest einkodierte Daten? Besteht er wiederholt, nicht nur einmal?",
"Triage":"Fehleranalyse","AI summarises failing logs and traces to find the likely cause faster. A person decides if it is a product bug, a test bug or an environment problem.":"KI fasst fehlgeschlagene Logs und Traces zusammen, um die wahrscheinliche Ursache schneller zu finden. Ein Mensch entscheidet, ob es ein Produktfehler, ein Testfehler oder ein Umgebungsproblem ist.",
"Guidelines":"Richtlinien","The team writes testing guidelines with AI assistance.":"Das Team schreibt Test-Richtlinien mit KI-Unterst\u00fctzung.",
"Guardrails":"Leitplanken","No card numbers or customer data go into prompts. Nothing AI-written reaches the regression suite without a human review.":"Keine Kartennummern oder Kundendaten gelangen in Prompts. Nichts von der KI Geschriebenes erreicht die Regressionssuite ohne menschliches Review.",
"Real checks, run in your browser":"Echte Pr\u00fcfungen, in Ihrem Browser ausgef\u00fchrt",
"Ten checks run in your browser. They read this page and fetch both CV PDFs and the other portfolio view from this site. They never open your email or contact external profiles.":"Zehn Pr\u00fcfungen laufen in Ihrem Browser. Sie pr\u00fcfen diese Seite und laden beide Lebenslauf-PDFs sowie die andere Portfolio-Ansicht von dieser Website. E-Mail-Programme und externe Profile werden nicht ge\u00f6ffnet.",
"checks: cv-site":"checks: cv-site","Playwright spec":"Playwright-Spec","runs in CI":"l\u00e4uft in der CI","Each check links to a related Playwright spec from the repository (e2e/tests). Playwright runs in CI on every push, not in your browser.":"Jede Pr\u00fcfung verlinkt auf eine passende Playwright-Spec im Repository (e2e/tests). Playwright l\u00e4uft bei jedem Push in der CI, nicht in Ihrem Browser.","Latest CI report (Allure)":"Aktueller CI-Bericht (Allure)","All specs on GitHub":"Alle Specs auf GitHub","Run tests":"Tests starten","Running...":"L\u00e4uft...",
"CV links serve the expected PDFs":"Lebenslauf-Links liefern die erwarteten PDFs","Recruiter contact links are correct":"Kontakt-Links f\u00fcr Recruiter sind korrekt","Key navigation targets exist":"Wichtige Navigationsziele sind vorhanden","Other portfolio view is reachable":"Andere Portfolio-Ansicht ist erreichbar","Active language matches the page":"Aktive Sprache passt zur Seite","Active theme matches the rendered page":"Aktive Darstellung passt zur Seite","Lifecycle tabs and stages are wired":"Lebenszyklus-Registerkarten und -Phasen sind verkn\u00fcpft","No page-level horizontal overflow":"Kein horizontaler Seiten\u00fcberlauf","No recorded browser errors":"Keine Browserfehler aufgezeichnet","Phone number stays off the web page":"Telefonnummer bleibt von der Webseite fern","checks run on this site":"Pr\u00fcfungen laufen auf dieser Website",
"not run yet":"noch nicht ausgef\u00fchrt",
"no download link found":"kein Download-Link gefunden","no link found":"kein Link gefunden","https, /in/ profile path":"https, /in/-Profilpfad","https, user profile path":"https, Nutzerprofil-Pfad","#contact found, button points to it":"#contact gefunden, Button verweist darauf","none since page load":"keine seit dem Laden der Seite","none in text or links":"keine in Text oder Links","possible phone number found":"m\u00f6gliche Telefonnummer gefunden",
"Payments, from the terminal to the switch":"Zahlungsverkehr, vom Terminal bis zum Switch",
"Card management":"Kartenmanagement","Money transfer":"Geldtransfer","POS terminals":"POS-Terminals",
"Tap a topic to see where it shows up in the work.":"Thema antippen, um zu sehen, wo es in der Arbeit vorkommt.",
"Analysed ISO 8583 logs to investigate POS and ATM failures at Republic Bank.":"ISO-8583-Logs analysiert, um POS- und ATM-St\u00f6rungen bei der Republic Bank zu untersuchen.",
"Validated ACH payment workflows in banking projects at ITS.":"ACH-Zahlungsworkflows in Bankprojekten bei ITS validiert.",
"Validated SWIFT payment workflows in banking projects at ITS.":"SWIFT-Zahlungsworkflows in Bankprojekten bei ITS validiert.",
"Certification tests at epay; prepares quarterly Visa testing guidelines.":"Zertifizierungstests bei epay; erstellt viertelj\u00e4hrlich die Visa-Test-Richtlinien.",
"Certification tests at epay; prepares quarterly Mastercard testing guidelines.":"Zertifizierungstests bei epay; erstellt viertelj\u00e4hrlich die Mastercard-Test-Richtlinien.",
"Certification tests with payment simulators at epay.":"Zertifizierungstests mit Zahlungssimulatoren bei epay.",
"REN card management platform at epay; Piraeus Bank card management UAT.":"Kartenmanagement-Plattform REN bei epay; UAT des Kartenmanagements der Piraeus Bank.",
"Ria Money Transfer app testing and automation.":"Testen und Automatisieren der Ria-Money-Transfer-App.",
"Maestro to Detox: hands-on projects, built with AI assistance.":"Maestro bis Detox: praktische Projekte, mit KI-Unterstützung entwickelt.",
"Hands-on project: 8 flows on an Android emulator, with CI. Built with AI assistance.":"Praktisches Projekt: 8 Flows auf einem Android-Emulator, mit CI. Mit KI-Unterstützung entwickelt.",
"Hands-on project: 8 tests on an Android emulator, with CI. Built with AI assistance.":"Praktisches Projekt: 8 Tests auf einem Android-Emulator, mit CI. Mit KI-Unterstützung entwickelt.",
"Hands-on project: 11 Android tests, with CI. Built with AI assistance.":"Praktisches Projekt: 11 Android-Tests, mit CI. Mit KI-Unterstützung entwickelt.",
"Hands-on project: 9 iOS UI tests on a small SwiftUI app, run on a macOS runner in CI. Built with AI assistance.":"Praktisches Projekt: 9 iOS-UI-Tests an einer kleinen SwiftUI-App, in der CI auf einem macOS-Runner ausgeführt. Mit KI-Unterstützung entwickelt.",
"Hands-on project: 9 React Native tests on an Android emulator, with CI. Built with AI assistance.":"Praktisches Projekt: 9 React-Native-Tests auf einem Android-Emulator, mit CI. Mit KI-Unterstützung entwickelt.",
"View the repo on GitHub":"Repo auf GitHub ansehen",
"Personal API and payment QA projects, built with AI assistance.":"Persönliche API- und Payment-QA-Projekte, mit KI-Unterstützung entwickelt.","Payment QA demo":"Payment-QA-Demo","Personal project: verifies a synthetic payment in the browser, HTTP API and SQLite. Playwright detects a one-cent API discrepancy and a stale UI status. No real transactions or bank data.":"Persönliches Projekt: Prüft eine synthetische Zahlung im Browser, in der HTTP-API und in SQLite. Playwright erkennt eine Abweichung von einem Cent in der API und einen veralteten Status in der Oberfläche. Keine echten Transaktionen oder Bankdaten.","Postman, REST Assured and Playwright: personal projects built with AI assistance.":"Postman, REST Assured und Playwright: persönliche Projekte, mit KI-Unterstützung entwickelt.",
"Personal project: runs a Postman collection against a local mock Products API, with response checks and schema validation.":"Persönliches Projekt: Eine Postman-Collection testet eine lokale simulierte Produkt-API. Die Tests prüfen Antworten und das Schema.",
"Personal project: tests a local mock Products API in Java with REST Assured and JUnit, including CRUD and error responses.":"Persönliches Projekt: Java-Tests mit REST Assured und JUnit gegen eine lokale simulierte Produkt-API, einschließlich CRUD und Fehlerantworten.",
"Personal project: tests a local mock Products API in TypeScript with Playwright, including CRUD and error responses, without launching a browser.":"Persönliches Projekt: TypeScript-Tests mit Playwright gegen eine lokale simulierte Produkt-API, einschließlich CRUD und Fehlerantworten. Die Tests starten keinen Browser.",
"View the Allure report":"Allure-Report ansehen","View the Allure reports":"Allure-Reports ansehen","Cypress, Robot Framework and UiPath: hands-on projects, built with AI assistance.":"Cypress, Robot Framework und UiPath: praktische Projekte, mit KI-Unterstützung entwickelt.","Hands-on project: the same 5 scenarios on the same site in Selenium, Playwright, Cypress and Robot Framework, timed in CI (median of 3 runs): Playwright 9.7 s, Selenium 9.9 s, Robot Framework 10.7 s, Cypress 13.9 s. Built with AI assistance.":"Praktisches Projekt: dieselben 5 Szenarien auf derselben Website mit Selenium, Playwright, Cypress und Robot Framework, in der CI gemessen (Median von 3 Läufen): Playwright 9,7 s, Selenium 9,9 s, Robot Framework 10,7 s, Cypress 13,9 s. Mit KI-Unterstützung entwickelt.","Hands-on project: 5 web test cases built with UiPath Studio, packed and checked with the Workflow Analyzer in CI. Built with AI assistance.":"Praktisches Projekt: 5 Web-Testfälle mit UiPath Studio, in der CI gepackt und mit dem Workflow Analyzer geprüft. Mit KI-Unterstützung entwickelt.",
"Separate from the role above, a personal project: 4 Android tests with Appium, WebdriverIO and TypeScript, with CI and a live Allure report.":"Getrennt von der Rolle oben, ein persönliches Projekt: 4 Android-Tests mit Appium, WebdriverIO und TypeScript, mit CI und einem Live-Allure-Report.",
"Led POS terminal pilot testing and UAT at OMV fuel stations.":"Pilottests f\u00fcr POS-Terminals und UAT an OMV-Tankstellen geleitet.",
"POS and ATM failure investigation through ISO 8583 log analysis.":"Untersuchung von POS- und ATM-St\u00f6rungen durch Analyse von ISO-8583-Logs.",
"Selenium-to-Playwright Migration":"Selenium-zu-Playwright-Migration","Problem":"Ausgangslage","Work":"Arbeit","Tools":"Werkzeuge","Result":"Ergebnis","to confirm":"zu best\u00e4tigen","A regression suite was required before every merge.":"Vor jedem Merge war eine Regressionssuite erforderlich.","Picked the edge cases first and automated them. The automated cases run in the pipeline, and more cases are added gradually. Manual mobile application testing, then automation of the test workflows. Functional and regression tests for 12 releases per year.":"Zuerst wurden die Randfälle ausgewählt und automatisiert. Die automatisierten Fälle laufen in der Pipeline, und weitere Fälle kommen schrittweise hinzu. Manuelles mobiles Anwendungstesten, danach Automatisierung der Testabläufe. Funktions- und Regressionstests für 12 Releases pro Jahr.","The project now has an approved pipeline.":"Das Projekt hat jetzt eine freigegebene Pipeline.","Picked the edge cases first and automated them. The automated cases run in the pipeline, and more cases are added gradually. Manual mobile application testing and Appium test automation. Web automation with Playwright.":"Zuerst wurden die Randfälle ausgewählt und automatisiert. Die automatisierten Fälle laufen in der Pipeline, und weitere Fälle kommen schrittweise hinzu. Manuelles mobiles Anwendungstesten und Appium-Testautomatisierung. Web-Automatisierung mit Playwright.","Card management functionality had to be accepted against the business workflows.":"Die Kartenverwaltungsfunktionen mussten gegen die Geschäftsabläufe abgenommen werden.","User acceptance testing (UAT) of the card management functionality and the business workflows.":"Abnahmetests (UAT) der Kartenverwaltungsfunktionen und der Geschäftsabläufe.","We were able to deliver after UAT and implementing a test automation framework.":"Wir konnten nach der UAT und der Einführung eines Test-Automatisierungs-Frameworks liefern.","The release time was tight and UAT had to be done quickly, but on OMV's own software.":"Die Release-Zeit war knapp, und die UAT musste schnell erfolgen, allerdings auf der eigenen Software von OMV.","Loaded OMV's software onto our POS and tested all scenarios in-house. Functional testing and UAT, including POS terminal pilots at fuel stations.":"Die Software von OMV wurde auf unser POS geladen und alle Szenarien intern getestet. Funktionstests und UAT, einschließlich POS-Terminal-Piloten an Tankstellen.","A database had to be migrated from Sybase to Oracle without breaking the data or the application.":"Eine Datenbank musste von Sybase auf Oracle migriert werden, ohne die Daten oder die Anwendung zu beschädigen.","Real POS machines connected to our switch.":"Echte POS-Geräte, die an unseren Switch angebunden sind.","Project successfully delivered after UAT, pilot testing and defect fixes.":"Projekt nach UAT, Pilottests und Fehlerbehebungen erfolgreich abgeschlossen.","Regression on Selenium/SHAFT took three hours per run.":"Die Regression auf Selenium/SHAFT dauerte drei Stunden pro Lauf.","Migrated 1,500 regression scripts to Playwright. Automated 80% of UI regression and 100% of API regression. API tests also run in Playwright, next to an in-house transaction-testing tool.":"1.500 Regressionsskripte auf Playwright migriert. 80 % der UI-Regression und 100 % der API-Regression automatisiert. Die API-Tests laufen ebenfalls in Playwright, neben einem hausinternen Tool f\u00fcr Transaktionstests.","Playwright, JavaScript, TypeScript, Selenium/SHAFT (before), Allure reports, CI on every pull request":"Playwright, JavaScript, TypeScript, Selenium/SHAFT (vorher), Allure-Berichte, CI bei jedem Pull Request","Runtime cut by 75%, from three hours to 45 minutes. Flaky-test rate 3%.":"Laufzeit um 75 % gesenkt, von drei Stunden auf 45 Minuten. Flaky-Test-Quote 3 %.","Manual mobile application testing, then automation of the test workflows. Functional and regression tests for 12 releases per year.":"Manuelles Testen der mobilen App, danach Automatisierung der Test-Workflows. Funktions- und Regressionstests f\u00fcr 12 Releases pro Jahr.","Appium":"Appium","Migration of 1,500 automated regression scripts using JavaScript and TypeScript.":"Migration von 1.500 automatisierten Regressionsskripten mit JavaScript und TypeScript.",
"Ria Money Transfer":"Ria Money Transfer","Manual mobile application testing and automation of test workflows using Appium.":"Manuelles Testen mobiler Anwendungen und Automatisierung von Test-Workflows mit Appium.",
"Manual mobile application testing and Appium test automation.":"Manuelles Testen mobiler Anwendungen und Testautomatisierung mit Appium.",
"UAT of card management functionality and business workflows.":"UAT der Kartenmanagement-Funktionen und Gesch\u00e4ftsprozesse.",
"Functional and integration testing of payment transaction processing.":"Funktions- und Integrationstests der Zahlungstransaktionsverarbeitung.",
"Functional testing and UAT, including POS terminal pilots at fuel stations.":"Funktionstests und UAT, einschlie\u00dflich Pilotprojekten mit POS-Terminals an Tankstellen.",
"Sybase-to-Oracle Migration":"Sybase-zu-Oracle-Migration","Database migration testing, data validation and application regression testing.":"Datenbank-Migrationstests, Datenvalidierung und Anwendungs-Regressionstests.",
"Acceptance testing against banking business requirements.":"Abnahmetests gegen fachliche Bankanforderungen.",
"Engineering degree":"Ingenieurstudium","Migration award":"Auszeichnung für Datenmigration","CMMI audit preparation":"Vorbereitung des CMMI-Audits",
"Qualifications and recognition":"Qualifikationen und Anerkennung","Certifications and education":"Zertifizierungen und Ausbildung",
"Location":"Standort","Email":"E-Mail","Download CV":"Lebenslauf herunterladen","PDF document":"PDF-Dokument",
"ITIL v3 Foundation Certificate in IT Service Management":"ITIL-v3-Foundation-Zertifikat im IT-Service-Management",
"B.Sc. Mechanical Power Engineering, Alexandria University, Dec 2004":"B.Sc. Maschinenbau (Energietechnik), Universit\u00e4t Alexandria, Dez. 2004",
"Core Banking":"Core Banking","UAT for the Republic Bank core banking rollout and for core banking at RBL Bank, including a proof of concept for automating a desktop core banking app.":"UAT für die Core-Banking-Einführung bei der Republic Bank und für Core Banking bei der RBL Bank, einschließlich eines Proof of Concept zur Automatisierung einer Desktop-Core-Banking-Anwendung.","American Express":"American Express","UAT had to be done on the bank's POS, and the bank shipped only one POS.":"Das UAT musste auf dem POS der Bank durchgef\u00fchrt werden, und die Bank lieferte nur ein einziges POS-Ger\u00e4t.","Connected the POS to the system, ran the tests and fixed the configurations.":"POS-Ger\u00e4t an das System angebunden, die Tests ausgef\u00fchrt und die Konfigurationen korrigiert.","Real POS machines, JMeter, Mastercard and Visa simulators.":"Echte POS-Ger\u00e4te, JMeter, Mastercard- und Visa-Simulatoren.","Resolved the issues and delivered on time.":"Die Probleme wurden gel\u00f6st und p\u00fcnktlich geliefert.","The bank had 6,500 test cases to run manually in UAT for core banking.":"Die Bank hatte 6.500 Testf\u00e4lle, die im UAT f\u00fcr das Kernbankensystem manuell auszuf\u00fchren waren.","Helped filter the test cases and run them manually. Also helped test third-party apps and did test design for a SWIFT solution and an automatic signature verification solution.":"Beim Filtern der Testf\u00e4lle und bei der manuellen Ausf\u00fchrung unterst\u00fctzt. Au\u00dferdem beim Testen von Drittanbieter-Apps geholfen und das Testdesign f\u00fcr eine SWIFT-L\u00f6sung und eine automatische Unterschriftenpr\u00fcfung erstellt.","Delivered a proof of concept for automating a desktop core banking app built with C# and Coded UI.":"Ein Proof of Concept zur Automatisierung einer Desktop-Kernbankanwendung auf Basis von C# und Coded UI geliefert.","Hands-on project: 13 Gherkin scenarios in 5 feature files, run with Playwright and playwright-bdd using page objects, with Allure reports in CI. Built with AI assistance.":"Praktisches Projekt: 13 Gherkin-Szenarien in 5 Feature-Dateien, ausgef\u00fchrt mit Playwright und playwright-bdd mit Page Objects, mit Allure-Reports in der CI. Mit KI-Unterst\u00fctzung entwickelt.","Card issuing":"Kartenausgabe (Issuing)","Acquiring":"Acquiring","Worked on card issuing at epay for the whole time there.":"Bei epay die gesamte Zeit über an der Kartenausgabe (Issuing) gearbeitet.","Worked on acquiring at epay for the whole time there.":"Bei epay die gesamte Zeit über am Acquiring gearbeitet.","Recognition":"Auszeichnungen","Honor Award for completing the Sybase-to-Oracle database migration project.":"Ehrenauszeichnung f\u00fcr den Abschluss des Datenbank\u00admigrations\u00adprojekts Sybase zu Oracle.",
"Coordinated CMMI audit preparation, supporting progression from Maturity Level 3 to Level 5.":"CMMI-Audit-Vorbereitung koordiniert und den Aufstieg von Reifegrad 3 auf Reifegrad 5 unterst\u00fctzt.",
"Arabic":"Arabisch","English":"Englisch","German":"Deutsch","Native":"Muttersprache","Advanced":"Fortgeschritten","Intermediate (B1)":"Mittelstufe (B1)",
"Munich, Germany (CET / CEST)":"M\u00fcnchen, Deutschland (MEZ / MESZ)","Download CV (PDF)":"Lebenslauf (PDF)","LinkedIn: mohamed-ghazal-309595194":"LinkedIn: mohamed-ghazal-309595194",
"Munich":"M\u00fcnchen","Cairo":"Kairo","Egypt":"\u00c4gypten","Germany":"Deutschland","Trinidad and Tobago":"Trinidad und Tobago","Alexandria":"Alexandria",
"Sections":"Bereiche","System and IT Engineer":"System- und IT-Engineer","Senior Configuration Controller and Release Manager":"Senior Configuration Controller und Release Manager"
};
var MON={Jan:"Jan.",Feb:"Feb.",Mar:"M\u00e4rz",Apr:"Apr.",May:"Mai",Jun:"Juni",Jul:"Juli",Aug:"Aug.",Sep:"Sep.",Oct:"Okt.",Nov:"Nov.",Dec:"Dez."};
function num(s){return s.replace(/(\d)\.(\d)/g,"$1,$2")}
function tr(s){
 var t=s.trim();if(!t)return s;
 var lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0];
 var core=t, out=null;
 if(D.hasOwnProperty(t))out=D[t];
 else if(t==="Languages")out="Programmiersprachen";
 else if(t==="min")out="Min.";
 else if(/^([A-Z][a-z]{2}) (\d{4}) - (Present|[A-Z][a-z]{2} \d{4})$/.test(t)){out=t.replace(/([A-Z][a-z]{2}) (\d{4})/g,function(m,a,b){return (MON[a]||a)+" "+b}).replace("Present","heute")}
 else if(/^[\d.]+ yrs$/.test(t))out=num(t.replace(" yrs"," Jahre"));
 else if(/^(.*) \((\d{4})\u2013(\d{4}|present)\)$/.test(t)){out=t.replace(/^(.*) \((\d{4})\u2013(\d{4}|present)\)$/,function(m,a,b,c){return (D[a]||a)+" ("+b+"\u2013"+(c==="present"?"heute":c)+")"})}
 else if(/^Done, (\d+) min earlier$/.test(t))out=t.replace(/^Done, (\d+) min earlier$/,"Fertig, $1 Min. fr\u00fcher");
 else if(/^(\d+) min$/.test(t))out=t.replace(" min"," Min.");
 else if(/^(\d+) unique role cards \(needs 6\)$/.test(t))out=t.replace(/^(\d+) unique role cards \(needs 6\)$/,"$1 unterschiedliche Karrierekarten (6 erforderlich)");
 else if(/^(\d+) roles drawn \(needs 6 or more\)$/.test(t))out=t.replace(/^(\d+) roles drawn \(needs 6 or more\)$/,"$1 Rollen gezeichnet (mind. 6 n\u00f6tig)");
 else if(/^(\d+) skills in (\d+) groups \(needs 30 or more\)$/.test(t))out=t.replace(/^(\d+) skills in (\d+) groups \(needs 30 or more\)$/,"$1 Skills in $2 Gruppen (mind. 30 n\u00f6tig)");
 else if(/^(\d+) px content in a (\d+) px window$/.test(t))out=t.replace(/^(\d+) px content in a (\d+) px window$/,"$1 px Inhalt in $2 px Fenster");
 else if(/^(\d+) ms to load \(limit 3000\)$/.test(t))out=t.replace(/^(\d+) ms to load \(limit 3000\)$/,"$1 ms Ladezeit (Limit 3000)");
 else if(/^(\d+) error\(s\) since page load$/.test(t))out=t.replace(/^(\d+) error\(s\) since page load$/,"$1 Fehler seit dem Laden der Seite");
 else if(/^\u2717 (\d+) failed, (\d+) passed$/.test(t))out=t.replace(/^\u2717 (\d+) failed, (\d+) passed$/,"\u2717 $1 fehlgeschlagen, $2 bestanden");
 else if(/^\u2713 (\d+) of (\d+) passed$/.test(t))out=t.replace(/^\u2713 (\d+) of (\d+) passed$/,"\u2713 $1 von $2 bestanden");
 else if(/^\d+, real PDF, [\d.]+ MB$/.test(t))out=num(t.replace("real PDF","echtes PDF").replace(" MB"," MB"));
 else if(/^(\d+)$/.test(t)||/^T \+$/.test(t))out=null;
 if(out===null){ if(/1,500/.test(t)&&!D[t]) out=t.replace(/1,500/g,"1.500"); else return s;}
 return lead+out+trail;
}
var AT=["placeholder","aria-label","title"];
var lang="en";
var content=null;
function walk(root){
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!p)return 2;var tg=p.nodeName;if(tg==="SCRIPT"||tg==="STYLE"||tg==="TITLE")return 2;if(p.closest&&p.closest("#cv-lang"))return 2;return 1}});
 var n;while(n=w.nextNode())fix(n);
 if(root.querySelectorAll)[].forEach.call(root.querySelectorAll("[placeholder],[aria-label],[title]"),fixAttr);
}
function fix(n){
 if(n.parentNode&&n.parentNode.closest&&n.parentNode.closest("#cv-lang"))return;
 if(n.__t!==undefined&&n.nodeValue===n.__t)return;
 var o=n.nodeValue;
 if(lang==="de"){
  var ctx=n.parentNode;var r=tr(o);
  if(r!==o){n.__o=o;n.__t=r;n.nodeValue=r;}
  else{n.__o=undefined;n.__t=undefined}
  if(o==="Languages"&&ctx&&ctx.nodeName==="H3"){n.__t="Sprachen";n.__o=o;n.nodeValue="Sprachen"}
 }
}
function fixAttr(e){
 AT.forEach(function(a){
  if(!e.hasAttribute(a))return;
  var v=e.getAttribute(a);var k="__o_"+a;
  if(e[k]===undefined||(e["__t_"+a]!==v)){e[k]=v}
  if(lang==="de"){var r=tr(e[k]);e["__t_"+a]=r;if(r!==v)e.setAttribute(a,r)}
  else if(e["__t_"+a]!==undefined&&e.getAttribute(a)===e["__t_"+a]){e.setAttribute(a,e[k]);e["__t_"+a]=undefined}
 });
}
function restore(){
 var w=document.createTreeWalker(content,NodeFilter.SHOW_TEXT),n;
 while(n=w.nextNode()){if(n.__t!==undefined&&n.nodeValue===n.__t&&n.__o!==undefined){n.nodeValue=n.__o}n.__o=undefined;n.__t=undefined}
}
var busy=false;
var mo=typeof MutationObserver!=="undefined" ? new MutationObserver(function(ms){
 if(busy||lang!=="de")return;busy=true;
 try{ms.forEach(function(m){
  if(m.type==="characterData")fix(m.target);
  else if(m.type==="childList")m.addedNodes.forEach(function(a){if(a.nodeType===3)fix(a);else if(a.nodeType===1&&a.id!=="cv-lang")walk(a)});
  else if(m.type==="attributes")fixAttr(m.target);
 })}finally{busy=false}
}) : null;
var root=function(){return content};
function swapPdf(l){
 [].forEach.call(content.querySelectorAll("a[download]"),function(a){
  if(a.__href===undefined){a.__href=a.getAttribute("href");a.__dl=a.getAttribute("download")}
  if(l==="de"){a.setAttribute("href",a.__href.replace("Mohamed_Ghazal_CV.pdf","Mohamed_Ghazal_CV_DE.pdf"));a.setAttribute("download","Mohamed_Ghazal_CV_DE.pdf")}
  else{a.setAttribute("href",a.__href);a.setAttribute("download",a.__dl)}
 });
}
function setLang(l){
 busy=true;lang=l;swapPdf(l);

 if(l==="de"){walk(root());document.title="Mohamed Ghazal | Senior QA Engineer, Test Automation Lead"}
 else{restore();[].forEach.call(content.querySelectorAll("[placeholder],[aria-label],[title]"),fixAttr)}
 busy=false;

}

export function installLanguage(node){content=node;mo.observe(node,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT});return ()=>{mo.disconnect();content=null}};
export function applyLanguage(value){if(content) setLang(value)};

export function translateProjectText(text, german){return german?tr(text):text;}
