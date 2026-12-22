/* V2 additions and overrides. Loaded after content.js. Only documented facts; no invented clients, results or prices. */
(function(){
var A={ // per service index: accent (r,g,b), use cases, related project ids
 sa:["227,75,101","203,166,173","217,138,99","180,90,138","217,184,143","194,65,93"],
 pr:[["sa","ub","nf"],["ss"],["sa","ub","nf","ss"],["fr","sa","ub"],["fr"],[]]};
var en=C.en,de=C.de;
en.hstat=[["~2 yrs","Power BI"],["~1 yr","SAP Analytics Cloud"],["2026","SAP certified"]];
de.hstat=[["~2 Jahre","Power BI"],["~1 Jahr","SAP Analytics Cloud"],["2026","SAP-zertifiziert"]];
en.chip2={b:"Microsoft Power BI",t:"About two years"};de.chip2={b:"Microsoft Power BI",t:"Seit etwa zwei Jahren"};
en.pc={k:"Based in",v:"Düsseldorf, Germany",s:"Working languages: German and English"};
de.pc={k:"Standort",v:"Düsseldorf, Deutschland",s:"Arbeitssprachen: Deutsch und Englisch"};
en.focus=["Business Intelligence","Data Analytics","Artificial Intelligence","SQL basics","Python (in development)","Continuous learning","International outlook"];
de.focus=["Business Intelligence","Data Analytics","Künstliche Intelligenz","SQL-Grundkenntnisse","Python (in Entwicklung)","Kontinuierliche Weiterbildung","Internationale Ausrichtung"];
en.aboutP.splice(3,0,"I want to work internationally: in Germany, Switzerland, the United States, Canada and the UAE, in German or English, on site where it fits or remote.");
de.aboutP.splice(3,0,"Ich möchte international arbeiten: in Deutschland, der Schweiz, den USA, Kanada und den Vereinigten Arabischen Emiraten, auf Deutsch oder Englisch, vor Ort, wo es passt, oder remote.");
/* services */
en.svL=Object.assign(en.svL,{use:"Typical use cases",proj:"Related projects",valL:"Potential value",cta:"Discuss this service"});
de.svL=Object.assign(de.svL,{use:"Typische Einsatzbereiche",proj:"Passende Projekte",valL:"Möglicher Mehrwert",cta:"Service besprechen"});
en.svRel="Related projects";de.svRel="Passende Projekte";
var UEN=[["Monthly sales and KPI reporting","What-if scenarios for pricing or discounts","Cleaning up the data model of an existing report"],
 ["Management reporting stories","KPI overviews for sales and finance","Taking over and extending existing SAC stories"],
 ["Defining KPIs together with business teams","Trend and performance analysis","Preparing results for a decision meeting"],
 ["Redesign of a crowded dashboard","A clear structure for management reports","Telling the story behind the numbers"],
 ["A prototype of an AI-assisted analysis step","Prompt design with a human review","Exploring where automation is worth testing"],
 ["Extra capacity for dashboard development","Reporting support inside an existing BI team","Subcontracting for consulting firms"]];
var UDE=[["Monatliches Vertriebs- und KPI-Reporting","Was-wäre-wenn-Szenarien für Preise oder Rabatte","Aufräumen des Datenmodells eines bestehenden Berichts"],
 ["Stories für das Management-Reporting","KPI-Übersichten für Vertrieb und Finanzen","Bestehende SAC-Stories übernehmen und erweitern"],
 ["KPIs gemeinsam mit Fachbereichen definieren","Trend- und Performanceanalysen","Ergebnisse für eine Entscheidungsrunde aufbereiten"],
 ["Überarbeitung eines überladenen Dashboards","Klare Struktur für Management-Berichte","Die Geschichte hinter den Zahlen erzählen"],
 ["Prototyp eines KI-gestützten Analyseschritts","Prompt-Design mit menschlicher Prüfung","Prüfen, wo sich Automatisierung zu testen lohnt"],
 ["Zusätzliche Kapazität für Dashboard-Entwicklung","Reporting-Unterstützung in einem bestehenden BI-Team","Subcontracting für Beratungshäuser"]];
for(var i=0;i<6;i++){["en","de"].forEach(function(l){var s=C[l].services[i];s.sa=A.sa[i];s.pr=A.pr[i]});en.services[i].use=UEN[i];de.services[i].use=UDE[i]}
en.services[4].scope=["Concepts for AI-assisted workflows","Prototyping of AI applications","Experimental AI integrations","Prompt engineering","Human-in-the-loop concepts","AI-assisted data analysis","Exploring local AI workflows"];
de.services[4].scope=["Konzepte für KI-gestützte Workflows","Prototyping von KI-Anwendungen","Experimentelle KI-Integrationen","Prompt Engineering","Human-in-the-Loop-Konzepte","KI-gestützte Datenanalyse","Erkundung lokaler KI-Workflows"];
/* projects */
var P={fr:{lay:"a",bar:"dashboard-analytics · demo"},sa:{lay:"b",bar:"sales-analytics · what-if"},ub:{lay:"h6",bar:"uber-ride-analytics"},nf:{lay:"h6",bar:"netflix-titles-analytics"},ss:{lay:"a",bar:"sac-sales-dashboard"},wm:{lay:"h6",bar:"walmart-sales-analytics"},sac:{lay:"h6",bar:"sac-reporting"}};
["en","de"].forEach(function(l){C[l].projects.forEach(function(p){Object.assign(p,P[p.id])})});
en.projects[0].ctx="Freight forwarders look at revenue, delivery quality and customer concentration side by side. This demo shows how one dashboard can bring those views together.";
de.projects[0].ctx="Speditionen betrachten Umsatz, Liefertreue und Kundenkonzentration nebeneinander. Die Demo zeigt, wie ein Dashboard diese Sichten zusammenbringt.";
en.projects[1].ctx="Discount decisions change sales, profit and margin at the same time. The what-if parameter lets the report show that trade-off directly.";
de.projects[1].ctx="Rabattentscheidungen verändern Umsatz, Gewinn und Marge gleichzeitig. Der What-if-Parameter zeigt diesen Zielkonflikt direkt im Bericht.";
en.projects[1].ins=["In the four documented states, adjusted sales fall from 2.57M (0%) to 1.87M (27%).","Adjusted profit falls from 1.94M to 1.24M, and the adjusted margin from 0.75 to 0.66.","These are the values shown in the dashboard states. They illustrate how the scenario works."];
de.projects[1].ins=["In den vier dokumentierten Zuständen sinkt der bereinigte Umsatz von 2,57 Mio. (0 %) auf 1,87 Mio. (27 %).","Der bereinigte Gewinn sinkt von 1,94 auf 1,24 Mio., die bereinigte Marge von 0,75 auf 0,66.","Das sind die in den Dashboard-Zuständen angezeigten Werte. Sie zeigen, wie das Szenario funktioniert."];
en.pjSpot="Highlight: what-if scenario analysis";de.pjSpot="Schwerpunkt: What-if-Szenarioanalyse";
en.pjPend="Screenshots pending";de.pjPend="Screenshots folgen";
en.pjPendT="No original screenshots are available yet. None are shown instead of mock-ups.";de.pjPendT="Originale Screenshots liegen noch nicht vor. Es werden keine Nachbauten gezeigt.";
en.pjDisc="Adjusted sales";de.pjDisc="Bereinigter Umsatz";
en.pjKp=["Sales","Profit","Margin"];de.pjKp=["Umsatz","Gewinn","Marge"];
en.pjFull="Open full size";de.pjFull="Vollbild öffnen";
/* AI flow – based on how Dashboard Analytics was built */
en.aiFH="How Dashboard Analytics was built";
de.aiFH="So entstand Dashboard Analytics";
en.aiFN="A prototype workflow with a person in charge. Not a productive enterprise AI system.";
de.aiFN="Ein Prototyp-Ablauf mit Mensch in der Verantwortung. Kein produktives Enterprise-KI-System.";
en.flow=[{w:"hu",k:"Human",t:"Requirements",d:"I define what the dashboard should answer and give ongoing feedback."},
 {w:"ai",k:"AI",t:"Draft and code",d:"The model drafts code and text for the first version and each revision."},
 {w:"au",k:"Automated check",t:"Data audit",d:"A data audit ran over 72 views (36 months × 2 comparison modes)."},
 {w:"hu",k:"Human",t:"Feedback",d:"I look at the result and the audit findings and say what needs to change."},
 {w:"au",k:"Fix and re-check",t:"Verified",d:"The audit found one data error, which was fixed. After the fix: 0 violations and no page errors."}];
de.flow=[{w:"hu",k:"Mensch",t:"Anforderungen",d:"Ich lege fest, was das Dashboard beantworten soll, und gebe laufend Feedback."},
 {w:"ai",k:"KI",t:"Entwurf und Code",d:"Das Modell entwirft Code und Texte für die erste Version und jede Überarbeitung."},
 {w:"au",k:"Automatische Prüfung",t:"Daten-Audit",d:"Ein Daten-Audit lief über 72 Ansichten (36 Monate × 2 Vergleichsmodi)."},
 {w:"hu",k:"Mensch",t:"Feedback",d:"Ich sehe mir Ergebnis und Audit-Funde an und sage, was sich ändern soll."},
 {w:"au",k:"Korrektur und Nachprüfung",t:"Geprüft",d:"Das Audit fand einen Datenfehler, der behoben wurde. Danach: 0 Verstöße und keine Seitenfehler."}];
/* skills V2 */
en.skL=[{lv:"Hands-on",h:"Practical skills",d:"Used in my own projects and practice.",k:"k1",c:["Microsoft Power BI","SAP Analytics Cloud","DAX","Power Query","Data modeling","KPI analytics","Business reporting","Data visualization","IBCS","Microsoft Excel"]},
 {lv:"Experimental",h:"AI and automation",d:"Some in practice, some still being explored.",k:"k2",c:["Generative AI","Prompt engineering","AI-assisted development","Human-in-the-loop (concept)","AI automation (exploring)","Agentic AI (learning)","Responsible AI (learning)","Local AI (learning)"]},
 {lv:"Basics",h:"Foundations",d:"Working knowledge, still growing.",c:["SQL (basics)","Python (in development)"]},
 {lv:"Completed",h:"SAP course completions",d:"Completion certificates, 2026.",c:["SAP Business Data Cloud","SAP Joule Studio","SAP Business AI Platform"]},
 {lv:"Ongoing",h:"Currently learning",d:"Ongoing professional development.",c:["SAP Datasphere","SAP Joule","Python","SQL"]}];
de.skL=[{lv:"Praxis",h:"Praktische Kompetenzen",d:"In eigenen Projekten und in der Praxis eingesetzt.",k:"k1",c:["Microsoft Power BI","SAP Analytics Cloud","DAX","Power Query","Datenmodellierung","KPI-Analytik","Business Reporting","Datenvisualisierung","IBCS","Microsoft Excel"]},
 {lv:"Experimentell",h:"KI und Automatisierung",d:"Teils in der Praxis, teils noch in der Erkundung.",k:"k2",c:["Generative KI","Prompt Engineering","KI-gestützte Entwicklung","Human-in-the-Loop (Konzept)","KI-Automatisierung (Erkundung)","Agentic AI (Lernphase)","Responsible AI (Lernphase)","Lokale KI (Lernphase)"]},
 {lv:"Grundlagen",h:"Grundkenntnisse",d:"Arbeitswissen, wächst weiter.",c:["SQL (Grundkenntnisse)","Python (in Entwicklung)"]},
 {lv:"Abgeschlossen",h:"SAP-Kursabschlüsse",d:"Abschlussnachweise, 2026.",c:["SAP Business Data Cloud","SAP Joule Studio","SAP Business AI Platform"]},
 {lv:"Laufend",h:"Aktuelle Weiterbildung",d:"Kontinuierliche Weiterbildung.",c:["SAP Datasphere","SAP Joule","Python","SQL"]}];
en.wmH="Working methods";de.wmH="Arbeitsweise";
en.wmC=["Agile project management","Jira","Presentation skills","MS Office"];de.wmC=["Agiles Projektmanagement","Jira","Präsentationstechniken","MS Office"];
/* certs */
en.ce.official="Official SAP certification";de.ce.official="Offizielle SAP-Zertifizierung";
en.ce.enlarge="Enlarge certificate";de.ce.enlarge="Zertifikat vergrößern";
/* global */
en.glRemote="+ International remote projects";de.glRemote="+ Internationale Remote-Projekte";
en.glMap="Map of target markets: Germany, Switzerland, United States, Canada, United Arab Emirates";
de.glMap="Karte der Zielmärkte: Deutschland, Schweiz, USA, Kanada, Vereinigte Arabische Emirate";
en.glNote="Markets I am aiming for. Not existing offices or clients.";de.glNote="Märkte, die ich anstrebe. Keine bestehenden Büros oder Kunden.";
/* contact */
en.ctH="Let’s Build Something Meaningful.";de.ctH="Lass uns etwas Sinnvolles bauen.";
en.ctP="Whether you have a reporting problem, an open role or a partnership idea: a message on LinkedIn is the quickest way to reach me.";
de.ctP="Ob Reporting-Problem, offene Stelle oder Partnerschaftsidee: Am schnellsten erreichst du mich per Nachricht auf LinkedIn.";
en.ctC=[{t:"Project inquiries",d:"Dashboards, reporting and analytics for your team.",b:"Discuss a Project"},{t:"Job opportunities",d:"Full-time roles in BI and data analytics, from January 2027.",b:"Get in Touch"},{t:"Consulting partnerships",d:"Support and subcontracting for SAP and Microsoft consulting firms.",b:"Let’s Collaborate"}];
de.ctC=[{t:"Projektanfragen",d:"Dashboards, Reporting und Analytics für dein Team.",b:"Projekt besprechen"},{t:"Berufliche Möglichkeiten",d:"Vollzeitstellen in BI und Data Analytics, ab Januar 2027.",b:"Kontakt aufnehmen"},{t:"Beratungspartnerschaften",d:"Unterstützung und Subcontracting für SAP- und Microsoft-Beratungshäuser.",b:"Zusammenarbeiten"}];
en.ctB1="Connect on LinkedIn";de.ctB1="Auf LinkedIn vernetzen";
/* theme + footer */
en.thm={l:"Dark mode"};de.thm={l:"Dunkler Modus"};
en.ft.tag="From Data to Intelligence.";de.ft.tag="From Data to Intelligence.";
en.ft.pos="SAP Certified Data Analyst · Business Intelligence · Data Analytics & AI";de.ft.pos="SAP Certified Data Analyst · Business Intelligence · Data Analytics & AI";
})();
