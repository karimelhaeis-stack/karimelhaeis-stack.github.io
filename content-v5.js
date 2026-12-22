/* V5 copy layer: only the strings the new layout needs. Project, service and certificate data come from content*.js */
window.T={
en:{
 title:"From Data to Intelligence. | Business Intelligence, Data Analytics & AI",
 desc:"SAP Certified Data Analyst from Düsseldorf. Power BI and SAP Analytics Cloud dashboards, analytics and AI. From Data to Intelligence.",
 skip:"Skip to content",menu:"Menu",
 nav:[["home","Home"],["services","Services"],["work","Projects"],["about","About"],["contact","Contact"]],
 theme:["Switch to light mode","Switch to dark mode"],lang:"Language",close:"Close",
 svH:"What I Do.",svType:{i:"Independent",s:"Team support",x:"Experimental"},svTypeD:{i:"I deliver this on my own.",s:"I contribute as part of a team.",x:"Concepts and prototypes, not production systems."},
 svCh:"Challenge",svVal:"Value",svRel:"Related projects",svCta:"Discuss this service",
 wkH:"Intelligence in Action.",wkAll:"Explore All Projects",wkAllH:"All projects",open:"View project",full:"Open full size",disc:"Discount",
 kp:["Adj. sales","Adj. profit","Margin"],
 pj:{ov:"Overview",ch:"Business challenge",ap:"Analytical approach",so:"Solution",va:"Business value",tech:"Technologies",data:"Data",limits:"Scope & assumptions",prev:"Dashboard views",gh:"GitHub repository",ins:"Key insights",obj:"Objectives",feat:"Features"},
 abH:"Behind the Intelligence.",abTech:"Tools & technologies",
 techL:["Power BI","Microsoft Fabric","SAP Analytics Cloud","DAX","SQL","Python","PostgreSQL","n8n","Ollama","Artificial Intelligence"],
 certOff:"Official SAP certification",certMore:"More credentials",certCou:"Course completions",certDev:"Ongoing learning",certZoom:"Enlarge certificate",
 ctH:"Let’s Build Something Meaningful.",ctOpen:"Open to",ctMk:"Germany · Switzerland · United States · Canada · UAE",
 ctB:["Connect on LinkedIn","View GitHub"],
 sv5:["Generative AI","Agentic AI","Prompt Engineering","AI-assisted Analytics","Local AI","AI Workflow Concepts","Human-in-the-Loop"],
 ft:{note:"Projects are built on public, synthetic or sample datasets.",copy:"© 2026 · Düsseldorf, Germany",priv:"Privacy"},
 vidNote:"Recording of the dashboard, muted by default."
},
de:{
 title:"Von Daten zu Intelligenz. | Business Intelligence, Data Analytics & KI",
 desc:"SAP-zertifizierter Data Analyst aus Düsseldorf. Dashboards mit Power BI und SAP Analytics Cloud, Analytics und KI.",
 skip:"Zum Inhalt springen",menu:"Menü",
 nav:[["home","Start"],["services","Leistungen"],["work","Projekte"],["about","Über mich"],["contact","Kontakt"]],
 theme:["Zum hellen Modus wechseln","Zum dunklen Modus wechseln"],lang:"Sprache",close:"Schließen",
 svH:"Was ich tue.",svType:{i:"Eigenständig",s:"Teamunterstützung",x:"Experimentell"},svTypeD:{i:"Setze ich eigenständig um.",s:"Ich arbeite als Teil eines Teams mit.",x:"Konzepte und Prototypen, keine Produktivsysteme."},
 svCh:"Herausforderung",svVal:"Nutzen",svRel:"Passende Projekte",svCta:"Leistung besprechen",
 wkH:"Intelligenz in Aktion.",wkAll:"Alle Projekte ansehen",wkAllH:"Alle Projekte",open:"Projekt ansehen",full:"Vollbild öffnen",disc:"Rabatt",
 kp:["Ber. Umsatz","Ber. Gewinn","Marge"],
 pj:{ov:"Überblick",ch:"Geschäftliche Herausforderung",ap:"Analytischer Ansatz",so:"Lösung",va:"Geschäftlicher Nutzen",tech:"Technologien",data:"Daten",limits:"Umfang & Annahmen",prev:"Dashboard-Ansichten",gh:"GitHub-Repository",ins:"Kernaussagen",obj:"Ziele",feat:"Funktionen"},
 abH:"Hinter der Intelligenz.",abTech:"Werkzeuge & Technologien",
 techL:["Power BI","Microsoft Fabric","SAP Analytics Cloud","DAX","SQL","Python","PostgreSQL","n8n","Ollama","Künstliche Intelligenz"],
 certOff:"Offizielle SAP-Zertifizierung",certMore:"Weitere Nachweise",certCou:"Kursabschlüsse",certDev:"Laufende Weiterbildung",certZoom:"Zertifikat vergrößern",
 ctH:"Lass uns etwas Bedeutsames bauen.",ctOpen:"Offen für",ctMk:"Deutschland · Schweiz · USA · Kanada · VAE",
 ctB:["Auf LinkedIn vernetzen","GitHub ansehen"],
 sv5:["Generative KI","Agentische KI","Prompt Engineering","KI-gestützte Analytics","Lokale KI","KI-Workflow-Konzepte","Human-in-the-Loop"],
 ft:{note:"Projekte basieren auf öffentlichen, synthetischen oder Beispieldaten.",copy:"© 2026 · Düsseldorf, Deutschland",priv:"Datenschutz"},
 vidNote:"Aufnahme des Dashboards, standardmäßig stumm."
}};
/* AI skills belong to the services, not to a separate section */
["en","de"].forEach(function(l){var s=C[l].v.sv;for(var i=0;i<s.length;i++)if(s[i].ic==="ai")s[i].it=T[l].sv5.slice()});
/* V5.1 copy polish. Patches text only; layout, data structure and facts stay as in V5. Loaded after content-v5.js. */
(function(){
var C=window.C,T=window.T;
function P(l,id,o){var p=C[l].projects.filter(function(x){return x.id===id})[0];if(p)for(var k in o)p[k]=o[k]}
function S(l,i,o){var s=C[l].v.sv[i];for(var k in o)s[k]=o[k]}
/* ---------- EN ---------- */
T.en.svType={i:"Core service",s:"Team projects",x:"Prototyping"};
T.en.svTypeD={i:"From requirements to finished report.",s:"Working inside your team on clearly defined tasks.",x:"AI prototypes and workflow concepts, not production systems."};
S("en",0,{s:"Dashboards, data models and DAX measures.",it:["Dashboard Development & Reporting","KPI Visualization","Data Modeling","DAX","What-if Analysis"],val:"One consistent view of the key figures, ready for the next question."});
S("en",1,{s:"Stories and dashboards for management reporting.",ch:"Management reports that are hard to compare across teams.",val:"Standardized, readable reporting for planning and review."});
S("en",2,{s:"From business question to decision support.",val:"Shared KPI definitions and analyses that decisions can rest on."});
S("en",3,{s:"Dashboards that are clear and consistent.",val:"Faster understanding and stronger adoption by business users."});
S("en",4,{s:"AI prototypes and workflow concepts.",ch:"Teams that want to use AI without giving up control.",val:"Small, testable prototypes in which a person approves every result.",it:["AI Prototyping & Workflow Development","Generative AI","Agentic AI","Prompt Engineering","AI-assisted Analytics","Local AI","Human-in-the-Loop"]});
S("en",5,{s:"Hands-on support inside existing teams.",ch:"Teams that need extra capacity for reporting and dashboards.",val:"Dependable help on clearly defined tasks.",it:["BI Implementation Support","Reporting Assistance","Dashboard Development","Collaborative Analytics Solutions","Freelance Collaboration","Subcontracting","Consulting Partnerships"]});
T.en.sv5=C.en.v.sv[4].it.slice(1);
/* projects EN */
P("en","fr",{ch:"Freight forwarders weigh revenue, delivery quality and customer concentration together. How can one screen show all three?",ap2:"A synthetic 36-month dataset drives monthly KPIs, regional and service breakdowns, cohort retention and forecast sliders. Built with AI assistance; every version was reviewed by a person.",so:"An interactive single-page dashboard with monthly and comparison views, written in plain JavaScript and SVG.",va:"Illustrates how one management view can answer revenue and service-quality questions at a glance."});
P("en","sa",{ch:"Discount decisions move sales, profit and margin at once. How can a report show that trade-off before the decision is made?",ap2:"A What-if parameter drives DAX measures that recalculate adjusted sales, profit and margin for four documented discount levels.",so:"A Power BI dashboard with four discount states (0, 10, 18 and 27 %) that can be compared directly.",va:"Lets decision makers compare discount scenarios before they commit."});
P("en","ub",{ch:"Where and when does ride demand occur, and which vehicle types carry it?",ap2:"The public dataset is analyzed by month, hour, vehicle type and pickup location. Core KPIs are defined as DAX measures.",so:"An interactive Power BI dashboard with filters for time, vehicle type and location.",va:"Makes demand patterns by time and place visible, a starting point for capacity questions."});
P("en","nf",{ov:"A Power BI dashboard on the public Netflix Titles dataset. It explores movies and TV shows to show trends in content production and distribution. Built on public data; not affiliated with Netflix.",ap2:"The public Titles dataset is explored by genre, country, director and release year.",so:"An interactive Power BI dashboard with KPIs, a treemap, a country map and filters.",va:"Turns a raw catalog table into a data story anyone can explore."});
P("en","ss",{so:"An SAC story with an executive summary, a financial overview and regional analyses.",va:"Costs, profit and market performance at a glance, built for management review."});
P("en","wm",{ap2:"KPIs, trends and comparisons in one interactive report.",va:"One report for a quick read of retail performance."});
P("en","sac",{va:"One view for management reporting."});
/* about EN */
C.en.v.abP=["I’m a data analyst based in Düsseldorf. I’ve worked with Microsoft Power BI for about two years and with SAP Analytics Cloud for about one, and I earned the official SAP Certified Data Analyst certification in April 2026.","I turn complex data into reliable dashboards and decision support, and I test how AI can strengthen analytics with a person in charge. I’m open to roles and projects in Germany and abroad."];
C.en.v.abFacts[2]=["Apr 2026","SAP certified"];
/* ---------- DE ---------- */
T.de.svType={i:"Kernleistung",s:"Projektmitarbeit",x:"Prototyping"};
T.de.svTypeD={i:"Von den Anforderungen bis zum fertigen Bericht.",s:"Mitarbeit im bestehenden Team bei klar umrissenen Aufgaben.",x:"KI-Prototypen und Workflow-Konzepte, keine Produktivsysteme."};
S("de",0,{s:"Dashboards, Datenmodelle und DAX-Measures.",it:["Dashboard-Entwicklung & Reporting","KPI-Visualisierung","Datenmodellierung","DAX","What-if-Analyse"],val:"Eine einheitliche Sicht auf die Kennzahlen, bereit für die nächste Frage."});
S("de",1,{s:"Stories und Dashboards fürs Management-Reporting.",ch:"Management-Berichte, die sich teamübergreifend schwer vergleichen lassen.",val:"Einheitliches, gut lesbares Reporting für Planung und Review."});
S("de",2,{s:"Von der Fachfrage zur Entscheidungsgrundlage.",val:"Gemeinsame KPI-Definitionen und Analysen, auf die sich Entscheidungen stützen können."});
S("de",3,{s:"Dashboards, die klar und einheitlich sind.",val:"Schnelleres Verständnis und höhere Akzeptanz bei den Fachanwendern."});
S("de",4,{s:"KI-Prototypen und Workflow-Konzepte.",ch:"Teams, die KI nutzen wollen, ohne die Kontrolle abzugeben.",val:"Kleine, testbare Prototypen, bei denen ein Mensch jedes Ergebnis freigibt.",it:["KI-Prototyping & Workflow-Entwicklung","Generative KI","Agentische KI","Prompt Engineering","KI-gestützte Analytics","Lokale KI","Human-in-the-Loop"]});
S("de",5,{s:"Praktische Unterstützung in bestehenden Teams.",ch:"Teams, die zusätzliche Kapazität für Reporting und Dashboards brauchen.",val:"Verlässliche Hilfe bei klar definierten Aufgaben.",it:["BI-Umsetzungsunterstützung","Reporting-Unterstützung","Dashboard-Entwicklung","Gemeinsame Analytics-Lösungen","Freelance-Zusammenarbeit","Subcontracting","Beratungspartnerschaften"]});
T.de.sv5=C.de.v.sv[4].it.slice(1);
P("de","fr",{ch:"Speditionen betrachten Umsatz, Liefer­qualität und Kundenkonzentration gemeinsam. Wie zeigt ein einziger Bildschirm alle drei?",ap2:"Ein synthetischer 36-Monats-Datensatz speist Monats-KPIs, Aufschlüsselungen nach Region und Service, Kohorten-Kundenbindung und Prognose-Regler. Mit KI-Unterstützung entwickelt; jede Version wurde von einem Menschen geprüft.",so:"Ein interaktives Ein-Seiten-Dashboard mit Monats- und Vergleichsansichten, in reinem JavaScript und SVG geschrieben.",va:"Zeigt, wie eine Management-Ansicht Fragen zu Umsatz und Servicequalität auf einen Blick beantwortet."});
P("de","sa",{ch:"Rabattentscheidungen verändern Umsatz, Gewinn und Marge gleichzeitig. Wie zeigt ein Bericht diesen Zielkonflikt, bevor entschieden wird?",ap2:"Ein What-if-Parameter steuert DAX-Measures, die bereinigten Umsatz, Gewinn und Marge für vier dokumentierte Rabattstufen neu berechnen.",so:"Ein Power-BI-Dashboard mit vier Rabattstufen (0, 10, 18 und 27 %), die sich direkt vergleichen lassen.",va:"Entscheider vergleichen Rabattszenarien, bevor sie sich festlegen."});
P("de","ub",{ch:"Wo und wann entsteht die Nachfrage nach Fahrten, und welche Fahrzeugtypen tragen sie?",ap2:"Der öffentliche Datensatz wird nach Monat, Uhrzeit, Fahrzeugtyp und Abholort analysiert. Zentrale Kennzahlen sind als DAX-Measures definiert.",so:"Ein interaktives Power-BI-Dashboard mit Filtern für Zeit, Fahrzeugtyp und Ort.",va:"Macht Nachfragemuster nach Zeit und Ort sichtbar, ein Ausgangspunkt für Kapazitätsfragen."});
P("de","nf",{ov:"Ein Power-BI-Dashboard zum öffentlichen Netflix-Titles-Datensatz. Es untersucht Filme und Serien und zeigt Trends in Produktion und Verbreitung von Inhalten. Auf Basis öffentlicher Daten; keine Verbindung zu Netflix.",ap2:"Der öffentliche Titles-Datensatz wird nach Genre, Land, Regie und Erscheinungsjahr untersucht.",so:"Ein interaktives Power-BI-Dashboard mit KPIs, Treemap, Länderkarte und Filtern.",va:"Macht aus einer rohen Katalogtabelle eine Datengeschichte, die jeder erkunden kann."});
P("de","ss",{so:"Eine SAC-Story mit Executive Summary, Finanzübersicht und regionalen Analysen.",va:"Kosten, Gewinn und Marktentwicklung auf einen Blick, ausgelegt für das Management-Review."});
P("de","wm",{ap2:"KPIs, Trends und Vergleiche in einem interaktiven Bericht.",va:"Ein Bericht für den schnellen Überblick über die Retail-Performance."});
P("de","sac",{va:"Eine Ansicht für das Management-Reporting."});
C.de.v.abP=["Ich bin Data Analyst aus Düsseldorf. Seit etwa zwei Jahren arbeite ich mit Microsoft Power BI und seit etwa einem Jahr mit SAP Analytics Cloud. Im April 2026 habe ich die offizielle Zertifizierung zum SAP Certified Data Analyst erworben.","Ich verwandle komplexe Daten in verlässliche Dashboards und Entscheidungsgrundlagen und prüfe, wie KI Analytics unter menschlicher Verantwortung stärken kann. Ich bin offen für Aufgaben und Projekte in Deutschland und international."];
C.de.v.abFacts[2]=["Apr. 2026","SAP-zertifiziert"];
})();
(function(){
T.en.ft.priv="Privacy Policy";
T.en.lg2={miss:"To be added before publication.",
 p:{h:"Privacy Policy",s:"How personal data is handled on this site.",sec:[
  ["Controller","The controller is Karim El Haeis, Düsseldorf, Germany. You can reach me via LinkedIn."],
  ["Hosting","This site is hosted by Vercel Inc., USA. When you open it, Vercel’s servers process technically necessary data in server log files (IP address, date and time, requested URL, browser and device information) to deliver the site and keep it secure. Legal basis: Art. 6(1)(f) GDPR, my legitimate interest in a secure and reliable presentation. Vercel states that it relies on the EU-U.S. Data Privacy Framework and standard contractual clauses for transfers to the USA."],
  ["Cookies and tracking","This site sets no cookies and uses no analytics, tracking, advertising or external fonts and scripts. All fonts are served from this site."],
  ["Local storage","If you switch between light and dark mode, your choice is saved as “theme” in your browser’s local storage so the site can remember it. It contains no personal data, stays on your device and is not sent to a server. It is needed for the function you request (§ 25(2) TDDDG). You can delete it in your browser settings. The language is not stored."],
  ["External links","Links to LinkedIn and GitHub only open those services after you click. Nothing is transferred to them when this page loads. Their own privacy policies apply."],
  ["Contact","If you contact me, for example via LinkedIn, I process the data you send to answer your inquiry (Art. 6(1)(b) and (f) GDPR) and delete it when it is no longer needed."],
  ["Your rights","You have the right to access, rectification, erasure, restriction, data portability and objection (Art. 15–21 GDPR), and to lodge a complaint with a supervisory authority, for North Rhine-Westphalia the Landesbeauftragte für Datenschutz und Informationsfreiheit NRW."]]}};
T.de.lg2={miss:"Wird vor der Veröffentlichung ergänzt.",
 p:{h:"Datenschutz",s:"So werden personenbezogene Daten auf dieser Seite behandelt.",sec:[
  ["Verantwortlicher","Verantwortlich ist Karim El Haeis, Düsseldorf, Deutschland. Du erreichst mich über LinkedIn."],
  ["Hosting","Diese Seite wird bei Vercel Inc., USA, gehostet. Beim Aufruf verarbeiten die Server von Vercel technisch notwendige Daten in Server-Logfiles (IP-Adresse, Datum und Uhrzeit, aufgerufene URL, Browser- und Geräteinformationen), um die Seite auszuliefern und sicher zu betreiben. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, mein berechtigtes Interesse an einer sicheren und zuverlässigen Darstellung. Vercel gibt an, sich für Übermittlungen in die USA auf das EU-U.S. Data Privacy Framework und Standardvertragsklauseln zu stützen."],
  ["Cookies und Tracking","Diese Seite setzt keine Cookies und nutzt weder Analyse-, Tracking- oder Werbedienste noch externe Schriften oder Skripte. Alle Schriften werden von dieser Seite selbst ausgeliefert."],
  ["Local Storage","Wenn du zwischen hellem und dunklem Modus wechselst, wird deine Wahl als „theme“ im Local Storage deines Browsers gespeichert, damit die Seite sie sich merken kann. Sie enthält keine personenbezogenen Daten, bleibt auf deinem Gerät und wird nicht an einen Server gesendet. Sie ist für die von dir gewünschte Funktion erforderlich (§ 25 Abs. 2 TDDDG). Du kannst sie in den Browsereinstellungen löschen. Die Sprache wird nicht gespeichert."],
  ["Externe Links","Links zu LinkedIn und GitHub öffnen diese Dienste erst nach deinem Klick. Beim Laden dieser Seite wird nichts an sie übertragen. Es gelten deren eigene Datenschutzhinweise."],
  ["Kontakt","Wenn du mich kontaktierst, zum Beispiel über LinkedIn, verarbeite ich die von dir übermittelten Daten zur Beantwortung deiner Anfrage (Art. 6 Abs. 1 lit. b und f DSGVO) und lösche sie, wenn sie nicht mehr benötigt werden."],
  ["Deine Rechte","Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO) sowie auf Beschwerde bei einer Aufsichtsbehörde, für Nordrhein-Westfalen die Landesbeauftragte für Datenschutz und Informationsfreiheit NRW."]]}};
})();
(function(){
var C=window.C,T=window.T;function S(l,i,o){var s=C[l].v.sv[i];for(var k in o)s[k]=o[k]}
/* Personal-portfolio wording: skills and collaboration instead of commercial offers. */
T.en.nav[1]=["services","Expertise"];T.de.nav[1]=["services","Kompetenzen"];
T.en.svCta="Get in touch";T.de.svCta="Kontakt aufnehmen";
T.en.svType={i:"Core focus",s:"Team projects",x:"Prototyping"};T.de.svType={i:"Kernkompetenz",s:"Projektmitarbeit",x:"Prototyping"};
C.en.v.cta2="Discover Expertise";C.de.v.cta2="Kompetenzen ansehen";
C.en.v.svCta="Get in touch";C.de.v.svCta="Kontakt aufnehmen";
C.en.v.forms=["Full-time Opportunities","Project Collaboration","Remote Collaboration"];
C.de.v.forms=["Festanstellung","Projektzusammenarbeit","Remote-Zusammenarbeit"];
S("en",5,{it:["BI Implementation Support","Reporting Assistance","Dashboard Development","Collaborative Analytics Solutions"]});
S("de",5,{it:["BI-Umsetzungsunterstützung","Reporting-Unterstützung","Dashboard-Entwicklung","Gemeinsame Analytics-Lösungen"]});
})();

(function(){var T=window.T;T.en.svVal="What I work on";T.de.svVal="Woran ich arbeite"})();
(function(){var C=window.C;C.en.v.svI="Tools and topics I work with.";C.de.v.svI="Werkzeuge und Themen, mit denen ich arbeite."})();

(function(){var C=window.C,T=window.T;
C.en.v.abP[0]="I\u2019m a data analyst. I\u2019ve worked with Microsoft Power BI for about two years and with SAP Analytics Cloud for about one, and I earned the official SAP Certified Data Analyst certification in April 2026.";
C.en.v.abP[1]="I turn complex data into reliable dashboards and decision support, and I test how AI can strengthen analytics with a person in charge.";
C.de.v.abP[0]="Ich bin Data Analyst. Seit etwa zwei Jahren arbeite ich mit Microsoft Power BI und seit etwa einem Jahr mit SAP Analytics Cloud. Im April 2026 habe ich die offizielle Zertifizierung zum SAP Certified Data Analyst erworben.";
C.de.v.abP[1]="Ich verwandle komplexe Daten in verl\u00e4ssliche Dashboards und Entscheidungsgrundlagen und pr\u00fcfe, wie KI Analytics unter menschlicher Verantwortung st\u00e4rken kann.";
T.en.ft.copy="\u00a9 2026";T.de.ft.copy="\u00a9 2026";
var d1="SAP Certified Data Analyst. Power BI and SAP Analytics Cloud dashboards, analytics and AI. From Data to Intelligence.",d2="SAP-zertifizierter Data Analyst. Dashboards mit Power BI und SAP Analytics Cloud, Analytics und KI.";
if(T.en.desc)T.en.desc=d1;if(T.de.desc)T.de.desc=d2;if(C.en.desc)C.en.desc=d1;if(C.de.desc)C.de.desc=d2;
})();

(function(){var T=window.T;["en","de"].forEach(function(l){var n=T[l].nav,w=n[2],a=n[3];n[2]=a;n[3]=w});})();

(function(){var T=window.T;["en","de"].forEach(function(l){var n=T[l].nav,s=n[1],a=n[2];n[1]=a;n[2]=s});})();
(function(){var en=window.C.en.v,de=window.C.de.v;
en.abP=["I\u2019m a data analyst who likes turning complicated, messy data into dashboards people actually use. I\u2019ve worked with Microsoft Power BI for about two years and with SAP Analytics Cloud for about one, and I earned the SAP Certified Data Analyst certification in April 2026.","What I care about is the step after the chart: numbers that are clear, trustworthy and useful for the next decision. I also explore how AI can support analytics, with a person making the final call."];
de.abP=["Ich bin Data Analyst und verwandle komplizierte, un\u00fcbersichtliche Daten in Dashboards, die im Alltag wirklich genutzt werden. Mit Microsoft Power BI arbeite ich seit etwa zwei Jahren, mit SAP Analytics Cloud seit etwa einem Jahr, und im April 2026 habe ich die Zertifizierung SAP Certified Data Analyst erworben.","Mir geht es um den Schritt nach dem Diagramm: Zahlen, die klar und verl\u00e4sslich sind und bei der n\u00e4chsten Entscheidung helfen. Dazu probiere ich aus, wie KI die Analyse unterst\u00fctzen kann \u2013 die letzte Entscheidung trifft immer ein Mensch."];})();
(function(){var en=window.C.en.v,de=window.C.de.v;
en.abP=["I\u2019m a computer scientist and data analyst. I\u2019ve worked with Power BI for about two years and with SAP Analytics Cloud for about one, and in April 2026 I earned the SAP Certified Data Analyst certification.","What matters to me is what a report leads to: clear definitions, numbers you can rely on, and a clear view for the next decision. I build with DAX, SQL and Python, and I\u2019m testing where AI genuinely helps analytics \u2013 always with a person making the final call."];
de.abP=["Ich bin Informatiker und Data Analyst. Mit Power BI arbeite ich seit etwa zwei Jahren, mit SAP Analytics Cloud seit etwa einem Jahr, und im April 2026 habe ich die Zertifizierung SAP Certified Data Analyst erworben.","Mir ist wichtig, wozu ein Bericht f\u00fchrt: klare Definitionen, Zahlen, auf die man sich verlassen kann, und ein klarer Blick auf die n\u00e4chste Entscheidung. Ich arbeite mit DAX, SQL und Python und probiere aus, wo KI der Analyse wirklich hilft \u2013 die letzte Entscheidung trifft immer ein Mensch."];})();
(function(){var en=window.C.en.v,de=window.C.de.v;
en.abP=["Hi, I\u2019m Karim, a computer scientist and data analyst. I work with Power BI, which I\u2019ve used for about two years, and with SAP Analytics Cloud, for about one. In April 2026 I earned the SAP Certified Data Analyst certification.","I like data work that ends in something useful: a dashboard people understand at a glance, and numbers they can trust. I write DAX and SQL, use Python when it helps, and I\u2019m trying out how AI can make analysis faster, while a person always checks the result and decides."];
de.abP=["Hallo, ich bin Karim, Informatiker und Data Analyst. Ich arbeite mit Power BI, seit etwa zwei Jahren, und mit SAP Analytics Cloud, seit etwa einem Jahr. Im April 2026 habe ich die Zertifizierung SAP Certified Data Analyst erworben.","Mir gef\u00e4llt Datenarbeit, die am Ende etwas N\u00fctzliches ergibt: ein Dashboard, das man auf einen Blick versteht, und Zahlen, auf die man sich verlassen kann. Ich schreibe DAX und SQL, nehme Python dazu, wenn es hilft, und probiere aus, wie KI die Analyse schneller machen kann. Ein Mensch pr\u00fcft das Ergebnis dabei immer und entscheidet."];})();
(function(){var en=window.C.en.v,de=window.C.de.v;
en.abP=["I\u2019m Karim, a data analyst with a computer science background. I\u2019ve worked with Power BI for about two years and with SAP Analytics Cloud for about one, and in April 2026 I earned the SAP Certified Data Analyst certification.","I build dashboards and reports, model data, and turn the results into clear decision support. My toolkit includes DAX, SQL, Python and PostgreSQL, alongside Microsoft Fabric and n8n. I also evaluate how AI can make analysis faster, always with a person reviewing the result."];
de.abP=["Ich bin Karim, Data Analyst mit Informatik-Hintergrund. Mit Power BI arbeite ich seit etwa zwei Jahren, mit SAP Analytics Cloud seit etwa einem Jahr, und im April 2026 habe ich die Zertifizierung SAP Certified Data Analyst erworben.","Ich entwickle Dashboards und Berichte, modelliere Daten und mache aus den Ergebnissen klare Entscheidungsgrundlagen. Zu meinem Werkzeugkasten geh\u00f6ren DAX, SQL, Python und PostgreSQL sowie Microsoft Fabric und n8n. Au\u00dferdem pr\u00fcfe ich, wie KI die Analyse beschleunigen kann \u2013 immer mit einem Menschen, der das Ergebnis kontrolliert."];})();
(function(){var C=window.C,e=C.en.v.sv[0],d=C.de.v.sv[0];
e.h="Microsoft Power BI & Fabric";e.s="Dashboards, data models, DAX and Microsoft Fabric.";e.it=e.it.concat(["Microsoft Fabric"]);
d.h="Microsoft Power BI & Fabric";d.s="Dashboards, Datenmodelle, DAX und Microsoft Fabric.";d.it=d.it.concat(["Microsoft Fabric"]);})();
(function(){var C=window.C,E=C.en.v,D=C.de.v;
var en=[["Dashboards, data models and DAX measures, plus Microsoft Fabric.","One consistent view of the numbers that matter."],["Stories and dashboards for management reporting.","Reporting that is easy to read and easy to compare."],["From a business question to a number you can act on.","KPI definitions and analyses that a decision can rest on."],["Dashboards that are clear, consistent and pleasant to use.","Faster understanding for the people who read them."],["Prototypes and workflow ideas for AI-assisted analytics.","Small, testable prototypes where a person approves every result."],["Hands-on work on dashboards and reporting, together with a team.","Reliable work on clearly defined tasks."]];
var de=[["Dashboards, Datenmodelle und DAX-Measures, dazu Microsoft Fabric.","Eine einheitliche Sicht auf die Zahlen, auf die es ankommt."],["Stories und Dashboards f\u00fcr das Management-Reporting.","Berichte, die leicht lesbar und gut vergleichbar sind."],["Von der Business-Frage zu einer Zahl, mit der man handeln kann.","KPI-Definitionen und Analysen, auf die sich eine Entscheidung st\u00fctzen l\u00e4sst."],["Dashboards, die klar, einheitlich und angenehm zu bedienen sind.","Schnelleres Verst\u00e4ndnis bei allen, die sie lesen."],["Prototypen und Workflow-Ideen f\u00fcr KI-gest\u00fctzte Analysen.","Kleine, testbare Prototypen, bei denen ein Mensch jedes Ergebnis freigibt."],["Praktische Mitarbeit an Dashboards und Reporting im Team.","Verl\u00e4ssliche Arbeit an klar umrissenen Aufgaben."]];
en.forEach(function(x,i){E.sv[i].s=x[0];E.sv[i].val=x[1]});de.forEach(function(x,i){D.sv[i].s=x[0];D.sv[i].val=x[1]});
E.wkI="Selected projects: dashboards, analyses and prototypes.";D.wkI="Ausgew\u00e4hlte Projekte: Dashboards, Analysen und Prototypen.";
E.ctP="Want to talk about data, dashboards or a project? LinkedIn is the quickest way to reach me.";D.ctP="Du m\u00f6chtest \u00fcber Daten, Dashboards oder ein Projekt sprechen? \u00dcber LinkedIn erreichst du mich am schnellsten.";})();
(function(){window.T.en.ctH="Interested in my work? Let\u2019s connect.";window.T.de.ctH="Interesse an meiner Arbeit? Lass uns vernetzen.";})();
