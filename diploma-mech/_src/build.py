#!/usr/bin/env python3
"""
TOOL:    diploma-mech/_src/build.py — builds the lesson pages and the hub of the Diploma Mechanical Course from the _src/s3-*.txt, s4-*.txt, s5-*.txt and s6-*.txt sources
FAMILY:  diploma-mech
VERSION: 1.3.0
DATE:    2026-12-16
CHAT:    Diploma mechanical syllabus summary and GitHub course
CHANGES: 1.3.0 - Semester VI added (lessons 75-108) with all three electives; the map of later semesters is removed
         1.2.0 - Semester V added (lessons 41-74) with all three electives; certificate counts one elective
         1.1.0 - Semester IV added (lessons 21-40); exam and certificate per semester
         1.0.0 - first version, page shell adapted from machine-design/_src/build.py 1.1.0; Semester III (20 lessons),
                 hub with the subject map of Semesters III-VI and links to pages already on the site
STATUS:  working

Source format (one block per lesson, starts with "@@ n"):
  summary: / goals: a | b      ## section     - bullet     1. step     | table | row     $ formula     > worked example
  |= between two tables
  ! warning    lab: name       Qm: question || answer (m marks, 0 = viva)
  ? quiz question | right answer | wrong | wrong | wrong || explanation      (the page shuffles the options)
Run:  python3 diploma-mech/_src/build.py
"""
import html, json, os, re
__version__ = "1.3.0"
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(HERE); ROOT = os.path.dirname(OUT)
DATE = "2026-12-16"; CHAT = "Diploma mechanical syllabus summary and GitHub course"; COURSE = "Diploma Mechanical Course"
SUBJ = [("MEN31", "Strength of Materials", "Theory", "Materials and testing, stress and strain, sections and shells, torsion and springs, beams"),
        ("MEN32", "Manufacturing Technology I", "Theory", "Casting, welding, forming and heat treatment, plastics and powder metallurgy, centre lathe and measurement"),
        ("MEN33", "Fluid Mechanics and Fluid Power", "Theory", "Fluid pressure, flow and meters, turbines and pumps, hydraulic and pneumatic systems"),
        ("LAB", "Semester III practicals", "Practical", "Solid modelling and 3D printing, metrology, strength of materials and fluid mechanics laboratory, lathe, foundry and welding"),
        ("EXAM", "Revision, exam and certificate", "Assessment", "Formula sheet, a 30-question mixed exam and the Semester III certificate"),
        ("MEN41", "Thermal Engineering I", "Theory", "Gas processes, air cycles and the flow equation, compressors and gas turbines, fuels and IC engines, engine testing and heat transfer"),
        ("MEN42", "Manufacturing Technology II", "Theory", "Cutting, drilling and grinding, reciprocating machines, milling and gears, unconventional machining, semi-automatic and automatic lathes"),
        ("MEN43", "Electrical Drives and Control", "Theory", "DC and AC machines, special motors and drives, power supplies and safety, displays, logic gates and PLC"),
        ("LAB4", "Semester IV practicals", "Practical", "Machine drawing in 3D, thermal laboratory, electrical drives laboratory, shaping, milling and grinding"),
        ("EXAM4", "Semester IV revision, exam and certificate", "Assessment", "Formula sheet, a 30-question mixed exam and the Semester IV certificate"),
        ("MEN51", "Design of Machine Elements", "Theory", "Joints, shafts, keys and couplings, belts, bearings and brakes, clutches and gears"),
        ("MEN52", "Thermal Engineering II", "Theory", "Steam, boilers, power plant and condensers, refrigeration and air conditioning, hydel, diesel and nuclear plants"),
        ("MEN53", "Automobile Engineering", "Theory", "Engines, fuel systems, transmission, steering, suspension and brakes, electrical equipment and pollution control"),
        ("MEN54", "Production and Quality Management", "Elective theory", "Process planning, total quality management, quality tools, control charts, lean manufacturing"),
        ("MEN55", "Material Science and Engineering", "Elective theory", "Crystals and failure, phase diagrams, metals and alloys, polymers and ceramics, composites"),
        ("MEN56", "Smart Technologies", "Elective theory", "Industry 4.0 and IoT, blockchain and AI, metal printing, AR and VR, digital twins, smart manufacturing"),
        ("LAB5", "Semester V practicals", "Practical", "Automobile workshop, pneumatics, hydraulics and PLC, robot programming"),
        ("EXAM5", "Semester V revision, exam and certificate", "Assessment", "Formula sheet, a 30-question mixed exam and the Semester V certificate"),
        ("MEN61", "Industrial Engineering and Management", "Theory", "Plant layout and safety, method study and quality control, management and wages, entrepreneurship, ethics"),
        ("EEN44", "E-Vehicle Technology and Policy", "Theory", "Types of electric vehicle, propulsion, batteries and charging, national policy, Tamil Nadu policy"),
        ("MEN62", "Computer Integrated Manufacturing", "Theory", "CAD, CAM and planning, CNC machines and programs, FMS, AGV and robots, QFD, FMEA and DFMA"),
        ("MEN63", "Green Energy and Energy Conservation", "Elective theory", "Wind, solar heat, photovoltaics, biogas and geothermal, energy conservation"),
        ("MEN64", "Tool Engineering", "Elective theory", "Cutting forces, location and clamping, jigs and fixtures, press tools, drawing and forging dies, moulds"),
        ("MEN65", "Mechatronics", "Elective theory", "Sensors, actuators, system models and interfacing, PLC, design examples"),
        ("LAB6", "Semester VI practicals and project", "Practical", "CNC programming and CAM, welding processes and testing, project work and internship"),
        ("EXAM6", "Semester VI revision, exam and certificate", "Assessment", "Formula sheet, a 30-question mixed exam and the Semester VI certificate")]
SEMS = {"Semester III": ["MEN31", "MEN32", "MEN33", "LAB", "EXAM"], "Semester IV": ["MEN41", "MEN42", "MEN43", "LAB4", "EXAM4"], "Semester V": ["MEN51", "MEN52", "MEN53", "MEN54", "MEN55", "MEN56", "LAB5", "EXAM5"],
        "Semester VI": ["MEN61", "EEN44", "MEN62", "MEN63", "MEN64", "MEN65", "LAB6", "EXAM6"]}
ELECT = {"Semester V": ["MEN54", "MEN55", "MEN56"], "Semester VI": ["MEN63", "MEN64", "MEN65"]}     # one of these is studied; the certificate counts the best one
SEM_OF = {c: k for k, v in SEMS.items() for c in v}
CERT = {"Semester III": "Strength of Materials, Manufacturing Technology I, Fluid Mechanics and Fluid Power, and the four Semester III practicals",
        "Semester IV": "Thermal Engineering I, Manufacturing Technology II, Electrical Drives and Control, and the four Semester IV practicals",
        "Semester V": "Design of Machine Elements, Thermal Engineering II, Automobile Engineering and the three Semester V practicals",
        "Semester VI": "Industrial Engineering and Management, E-Vehicle Technology and Policy, Computer Integrated Manufacturing and the Semester VI practicals and project"}
def span(sem): return [i + 1 for i, x in enumerate(SYL) if SEM_OF[x[0]] == sem]
# subject, unit label, slug, title, lab shown on the card, deeper links
SYL = [
 ("MEN31", "Unit I", "materials-forces", "Engineering Materials, Forces and Friction", "Virtual tensile test, force resultant", ["/machine-design/day-02-materials.html"]),
 ("MEN31", "Unit II", "stress-strain", "Stress, Strain and Elastic Constants", "Simple, composite, heated and struck bars", ["/machine-design/day-04-stresses.html"]),
 ("MEN31", "Unit III", "sections-shells", "Properties of Sections and Thin Shells", "Centroid and moment of inertia", ["/machine-design/day-27-cylinders.html"]),
 ("MEN31", "Unit IV", "torsion-springs", "Torsion of Shafts and Springs", "Shaft and spring calculator", ["/machine-design/day-13-shafts.html", "/machine-design/day-16-springs.html", "/tools/spring-rate-calculator.html"]),
 ("MEN31", "Unit V", "beams", "Shear Force, Bending Moment and Bending Stress", "SFD and BMD plotter", ["/tools/frame-modes-explorer.html"]),
 ("MEN32", "Unit I", "casting", "Casting Processes", "Pattern allowance calculator", ["/machine-design/day-03-manufacturing-cost.html"]),
 ("MEN32", "Unit II", "joining", "Joining Processes", "Arc heat input and gas flames", ["/machine-design/day-11-welded-riveted.html"]),
 ("MEN32", "Unit III", "forming-heat-treatment", "Forming, Press Work and Heat Treatment", "Iron–carbon diagram", ["/machine-design/day-02-materials.html"]),
 ("MEN32", "Unit IV", "plastics-powder", "Plastics, Powder Metallurgy and 3D Printing", "Injection moulding cycle", []),
 ("MEN32", "Unit V", "lathe-measurement", "Centre Lathe, Force and Torque Measurement", "Speed, taper and thread calculator", []),
 ("MEN33", "Unit I", "fluid-pressure", "Properties of Fluids and Fluid Pressure", "Manometer and immersed plate", []),
 ("MEN33", "Unit II", "fluid-flow", "Fluid Flow, Pipes and Impact of Jet", "Venturi, orifice and pipe friction", []),
 ("MEN33", "Unit III", "turbines-pumps", "Hydraulic Turbines and Pumps", "Pump slip, power and flow", []),
 ("MEN33", "Unit IV", "hydraulics", "Hydraulic Systems", "Working cylinder circuit", []),
 ("MEN33", "Unit V", "pneumatics", "Pneumatic Systems", "5/2 valve and air consumption", []),
 ("LAB", "MEN34", "solid-modeling-lab", "Solid Modeling and 3D Printing Practical", "Gear profile and print estimate", ["/tools/spur-gear-explorer.html"]),
 ("LAB", "MEN35", "metrology-lab", "Metrology and Measurements Practical", "Vernier and micrometer trainer, sine bar", ["/tools/gdt-academy.html", "/manufacturing/day-16-msa-sampling.html"]),
 ("LAB", "MEN36", "strength-fluid-lab", "Strength of Materials and Fluid Mechanics Practical", "Tensile test and record checker", []),
 ("LAB", "MEN37", "workshop-lab", "Manufacturing Technology I Practical", "Lathe settings and job cost", ["/manufacturing/day-22-safety.html"]),
 ("EXAM", "Semester III", "semester-3-exam", "Semester III Revision, Exam and Certificate", "30-question exam and certificate", []),
 ("MEN41", "Unit I", "gas-processes", "Thermodynamics and Gas Processes", "p–V diagram, work, heat and entropy", []),
 ("MEN41", "Unit II", "air-cycles", "Air Cycles and the Steady Flow Equation", "Otto, Diesel, Joule and Carnot cycles", []),
 ("MEN41", "Unit III", "compressors-turbines", "Air Compressors and Gas Turbines", "One and two stage compression", ["/vijay-wiki/compressed-air-systems.html"]),
 ("MEN41", "Unit IV", "fuels-engines", "Fuels, Combustion and IC Engines", "Combustion sums, valve and port timing", []),
 ("MEN41", "Unit V", "engine-testing", "Engine Testing and Heat Transfer", "Engine trial and heat balance", ["/vijay-wiki/dynamometers.html"]),
 ("MEN42", "Unit I", "cutting-drilling-grinding", "Metal Cutting, Drilling and Grinding", "Tool life and drilling time", []),
 ("MEN42", "Unit II", "shaping-planing-broaching", "Planer, Shaper, Slotter and Broaching", "Moving quick return mechanism", ["/tools/linkage-workbench.html"]),
 ("MEN42", "Unit III", "milling-gears", "Milling and Gear Generating", "Simple and differential indexing", ["/tools/spur-gear-explorer.html", "/machine-design/day-21-gear-geometry.html"]),
 ("MEN42", "Unit IV", "unconventional-machining", "Unconventional Machining Processes", "Process chooser", []),
 ("MEN42", "Unit V", "automatic-lathes", "Capstan, Turret and Automatic Lathes", "Cost per piece against quantity", []),
 ("MEN43", "Unit I", "dc-machines", "DC Circuits and DC Machines", "Series–parallel circuit, shunt motor", []),
 ("MEN43", "Unit II", "ac-machines", "AC Circuits and AC Machines", "Sine wave, transformer, induction motor", ["/vijay-wiki/power-factor-correction.html", "/vijay-wiki/current-transformers-and-three-phase-power.html"]),
 ("MEN43", "Unit III", "special-motors-drives", "Special Motors and Industrial Drives", "Working stepper motor", []),
 ("MEN43", "Unit IV", "power-supplies-safety", "Power Supplies, Protection and Electrical Safety", "Rectifier, filter and regulator", ["/vijay-wiki/earthing-and-lightning-protection.html", "/vijay-wiki/temperature-sensors-thermocouples-rtds.html"]),
 ("MEN43", "Unit V", "displays-logic-plc", "Displays, Logic Gates and PLC", "Gates and a running ladder diagram", ["/vijay-wiki/plc-interlocks-and-test-rig-safety.html"]),
 ("LAB4", "MEN44", "machine-drawing-lab", "Computer Aided Machine Drawing Practical", "Fit and tolerance zones", ["/machine-design/day-09-fits.html", "/vijay-wiki/iso-286-fits-and-tolerances.html"]),
 ("LAB4", "MEN45", "thermal-lab", "Thermal Engineering Practical", "Timing diagrams, engine trial, record checker", []),
 ("LAB4", "MEN46", "electrical-lab", "Electrical Drives and Control Practical", "Motor test checker, gates and ladder", ["/vijay-wiki/electronics-for-mechanical-engineers.html"]),
 ("LAB4", "MEN47", "machine-shop-lab", "Manufacturing Technology II Practical", "Indexing, gear blanks, shaper stroke", ["/vijay-wiki/gdt-basics.html"]),
 ("EXAM4", "Semester IV", "semester-4-exam", "Semester IV Revision, Exam and Certificate", "30-question exam and certificate", []),
 ("MEN51", "Unit I", "design-joints", "Design Basics and Joints", "Cotter and knuckle joint designer", ["/machine-design/day-05-failure-theories.html", "/machine-design/day-07-fatigue.html", "/machine-design/day-11-welded-riveted.html"]),
 ("MEN51", "Unit II", "shafts-couplings", "Shafts, Keys and Couplings", "Shaft and flange coupling designer", ["/machine-design/day-13-shafts.html", "/machine-design/day-15-keys-couplings.html", "/vijay-wiki/shaft-couplings.html"]),
 ("MEN51", "Unit III", "belts", "Flat Belts and V-Belts", "Belt power against speed", ["/machine-design/day-19-belts.html", "/vijay-wiki/belt-and-chain-drives.html"]),
 ("MEN51", "Unit IV", "bearings-brakes", "Bearings and Brakes", "Bearing heat balance, block brake", ["/machine-design/day-25-rolling-bearings.html", "/machine-design/day-26-journal-bearings.html", "/machine-design/day-18-brakes.html", "/tools/bearing-explorer.html"]),
 ("MEN51", "Unit V", "clutches-gears", "Clutches and Gears", "Plate clutch and Lewis equation", ["/machine-design/day-17-clutches.html", "/machine-design/day-22-spur-gears.html", "/tools/spur-gear-explorer.html"]),
 ("MEN52", "Unit I", "steam", "Steam and Its Properties", "Steam states and expansion", []),
 ("MEN52", "Unit II", "boilers", "Steam Boilers", "Boiler trial and heat balance", []),
 ("MEN52", "Unit III", "power-plant-condensers", "Thermal Power Plant, Turbines and Condensers", "Condenser calculator", ["/vijay-wiki/cooling-towers.html"]),
 ("MEN52", "Unit IV", "refrigeration-ac", "Refrigeration and Air Conditioning", "Psychrometric chart and COP", ["/vijay-wiki/hvac-heat-load-estimation.html"]),
 ("MEN52", "Unit V", "hydel-nuclear", "Hydel, Diesel and Nuclear Power", "Chain reaction and control rods", ["/vijay-wiki/diesel-generator-sizing.html"]),
 ("MEN53", "Unit I", "auto-engines", "Automobile Engines", "Engine capacity and cooling system", []),
 ("MEN53", "Unit II", "fuel-systems", "Fuel Systems and Alternative Fuels", "Fuel comparison", []),
 ("MEN53", "Unit III", "transmission", "Transmission and Power Train", "Gears, differential and road speed", []),
 ("MEN53", "Unit IV", "chassis", "Steering, Suspension, Brakes and Tyres", "Ackermann geometry, stopping distance", []),
 ("MEN53", "Unit V", "auto-electrical", "Electrical Equipment and Pollution Control", "Battery state, catalytic converter", []),
 ("MEN54", "Unit I", "process-planning", "Process Planning and Selection", "Make or buy, line balancing", ["/manufacturing/day-04-bottlenecks.html", "/manufacturing/day-06-cost-breakeven.html"]),
 ("MEN54", "Unit II", "tqm", "Total Quality Management", "Cost of quality", ["/manufacturing/day-13-quality-systems.html"]),
 ("MEN54", "Unit III", "tqm-tools", "Quality Tools and Management Tools", "Pareto and scatter diagrams", ["/manufacturing/day-17-problem-solving.html", "/tools/plot-correlation-lab.html"]),
 ("MEN54", "Unit IV", "spc", "Statistics and Control Charts", "Live control chart and capability", ["/manufacturing/day-14-spc.html", "/manufacturing/day-15-capability.html"]),
 ("MEN54", "Unit V", "lean", "Lean Manufacturing", "OEE and kanban cards", ["/manufacturing/day-19-lean-5s.html", "/manufacturing/day-12-wip-kanban.html", "/manufacturing/day-02-value-stream.html"]),
 ("MEN55", "Unit I", "crystals-failure", "Crystals, Mechanical Behaviour and Failure", "Unit cells and density", ["/machine-design/day-07-fatigue.html"]),
 ("MEN55", "Unit II", "phase-diagrams", "Phase Diagrams and the Iron–Carbon System", "Lever rule and TTT diagram", []),
 ("MEN55", "Unit III", "metals-alloys", "Ferrous and Non-Ferrous Alloys", "Age hardening", ["/machine-design/day-02-materials.html"]),
 ("MEN55", "Unit IV", "polymers-ceramics", "Polymers and Ceramics", "Plastic chooser", []),
 ("MEN55", "Unit V", "composites", "Composite Materials", "Rule of mixtures", []),
 ("MEN56", "Unit I", "industry40-iot", "Industry 4.0 and the Internet of Things", "Live machine dashboard", ["/manufacturing/day-27-industry40.html", "/vijay-wiki/industrial-communication-modbus-rs485-can.html"]),
 ("MEN56", "Unit II", "blockchain-ai", "Blockchain and Artificial Intelligence", "Tamper with a chain, train a neuron", []),
 ("MEN56", "Unit III", "metal-printing-ar-vr", "Metal and 4D Printing, AR and VR", "Laser energy and build time", []),
 ("MEN56", "Unit IV", "digital-twins", "Digital Twins, Smart Sensors and Smart Factory", "Digital twin of a motor", ["/manufacturing/day-21-condition-monitoring.html"]),
 ("MEN56", "Unit V", "smart-manufacturing", "Smart Design and Smart Manufacturing", "Automated store cycle time", []),
 ("LAB5", "MEN57", "automobile-lab", "Automobile Engineering Practical", "Ratios, battery and shim checker", []),
 ("LAB5", "MEN58", "automation-lab", "Industrial Process Automation Practical", "Cylinder circuits, ladder and timers", ["/vijay-wiki/plc-interlocks-and-test-rig-safety.html"]),
 ("LAB5", "MEN59", "robotics-lab", "Robotics Practical", "Two-link robot with a program", ["/tools/linkage-workbench.html"]),
 ("EXAM5", "Semester V", "semester-5-exam", "Semester V Revision, Exam and Certificate", "30-question exam and certificate", []),
 ("MEN61", "Unit I", "plant-safety", "Plant Engineering and Plant Safety", "Arrange departments, accident rates", ["/manufacturing/day-05-layout-flow.html", "/manufacturing/day-20-maintenance.html", "/manufacturing/day-22-safety.html"]),
 ("MEN61", "Unit II", "method-study-qc", "Method Study, Quality Control and QC Tools", "Process chart, control chart, sampling plan", ["/manufacturing/day-23-work-study.html", "/manufacturing/day-14-spc.html", "/manufacturing/day-16-msa-sampling.html", "/manufacturing/day-17-problem-solving.html"]),
 ("MEN61", "Unit III", "management-wages", "Management, Personnel and Organisation", "Halsey, Rowan and Emerson wages", ["/business-admin/47-management-functions.html", "/business-admin/15-people-hr.html", "/business-admin/10-strategy-leadership.html"]),
 ("MEN61", "Unit IV", "entrepreneurship", "Entrepreneurship Development", "Break-even and cash flow", ["/business-admin/49-entrepreneurship.html", "/business-admin/42-break-even.html", "/business-admin/06-starting-a-business.html"]),
 ("MEN61", "Unit V", "ethics-values", "Engineering Ethics and Human Values", "Four ethics cases", ["/business-admin/08-ethics-csr.html"]),
 ("EEN44", "Unit I", "ev-types", "Environment, History and Types of Electric Vehicle", "Power flow in four vehicles", []),
 ("EEN44", "Unit II", "ev-propulsion", "Electric Vehicles and Propulsion", "Tractive effort and range", []),
 ("EEN44", "Unit III", "ev-batteries", "Batteries, Charging and Impacts", "Build a pack, CC–CV charging", ["/vijay-wiki/ups-and-battery-sizing.html"]),
 ("EEN44", "Unit IV", "ev-policy-india", "Electric Mobility Policy in India", "Cost of ownership", []),
 ("EEN44", "Unit V", "ev-policy-tamil-nadu", "Tamil Nadu E-Vehicle Policy 2019", "Grid load and station size", []),
 ("MEN62", "Unit I", "cad", "Computer Aided Design", "Transformations, Bresenham’s circle", []),
 ("MEN62", "Unit II", "cam-planning", "CAM, Group Technology and Planning", "MRP table and Opitz code", ["/manufacturing/day-08-sop-mrp.html", "/manufacturing/day-09-scheduling.html"]),
 ("MEN62", "Unit III", "cnc", "CNC Machines, Components and Programming", "G-code simulator", []),
 ("MEN62", "Unit IV", "fms-agv-robots", "FMS, AGV, AS/RS and Robotics", "AGV fleet and gripper force", ["/manufacturing/day-27-industry40.html"]),
 ("MEN62", "Unit V", "advanced-cim", "Concurrent Engineering, QFD, FMEA and DFMA", "FMEA and house of quality", ["/manufacturing/day-18-fmea.html", "/vijay-wiki/fmea-and-root-cause-analysis.html"]),
 ("MEN63", "Unit I", "wind-energy", "Energy and Wind Power", "Wind turbine output", []),
 ("MEN63", "Unit II", "solar-energy", "Solar Energy and Its Applications", "Sun angles, flat plate collector", []),
 ("MEN63", "Unit III", "photovoltaics", "Photovoltaics", "I–V curve, standalone plant", ["/vijay-wiki/ups-and-battery-sizing.html"]),
 ("MEN63", "Unit IV", "biogas-geothermal", "Biomass and Geothermal Energy", "Biogas plant, flash steam plant", []),
 ("MEN63", "Unit V", "energy-conservation", "Energy Conservation", "Pipe insulation, waste heat, solar bill", ["/manufacturing/day-24-energy-utilities.html", "/vijay-wiki/power-factor-correction.html"]),
 ("MEN64", "Unit I", "cutting-location", "Metal Cutting, Location and Clamping", "Merchant circle, Taylor tool life", []),
 ("MEN64", "Unit II", "jigs-fixtures", "Jigs and Fixtures", "3-2-1 location, drill bush", []),
 ("MEN64", "Unit III", "press-tools", "Press Working, Cutting and Bending Dies", "Blanking, strip layout, bending", []),
 ("MEN64", "Unit IV", "drawing-forging-dies", "Forming, Drawing and Forging Dies", "Cup drawing stages, forging force", []),
 ("MEN64", "Unit V", "moulds-die-casting", "Plastic Moulds and Die Casting Dies", "Clamping force and cooling time", []),
 ("MEN65", "Unit I", "sensors", "Introduction, Sensors and Transducers", "Calibrate a sensor", ["/vijay-wiki/temperature-sensors-thermocouples-rtds.html", "/vijay-wiki/pressure-transducers-and-4-20ma.html", "/vijay-wiki/calibration-and-traceability.html"]),
 ("MEN65", "Unit II", "actuation", "Actuation Systems", "Ratchet feed, servomotor, stepper", ["/vijay-wiki/planetary-gear-trains.html", "/tools/bearing-explorer.html"]),
 ("MEN65", "Unit III", "system-models-io", "System Models and Input/Output", "Step response, seven segment display", ["/vijay-wiki/spring-mass-damper-vibration.html", "/vijay-wiki/laplace-transforms-and-transfer-functions.html"]),
 ("MEN65", "Unit IV", "plc", "Programmable Logic Controller", "Ladder, timers, shift register", ["/vijay-wiki/plc-interlocks-and-test-rig-safety.html", "/vijay-wiki/pid-control-and-tuning.html"]),
 ("MEN65", "Unit V", "mechatronic-design", "Design Examples and Applications", "Washing machine, barrier, engine", ["/vijay-wiki/vibration-fundamentals.html", "/vijay-wiki/oil-analysis-and-wear-debris.html"]),
 ("LAB6", "MEN66", "cim-lab", "CIM Practical: CNC and CAM", "G-code simulator, six programs", []),
 ("LAB6", "MEN67", "welding-lab", "Welding Processes Practical", "Heat input, lap strength, ultrasonic test", ["/machine-design/day-11-welded-riveted.html"]),
 ("LAB6", "MEN68", "project-internship", "Project Work and Internship", "Project plan, carbon and rain water", ["/business-admin/07-business-models.html"]),
 ("EXAM6", "Semester VI", "semester-6-exam", "Semester VI Revision, Exam and Certificate", "30-question exam and certificate", []),
]
N = len(SYL); NAME = {s[0]: s[1] for s in SUBJ}
def fn(n): return "lesson-%02d-%s.html" % (n, SYL[n - 1][2])
E = html.escape
def plain(s): return re.sub("<[^>]+>", "", s)

def title_of(url):
    p = os.path.join(ROOT, url.strip("/"), "index.html") if url.endswith("/") else os.path.join(ROOT, url.strip("/"))
    assert os.path.exists(p), "missing link target " + url
    t = html.unescape(re.search(r"<title>(.*?)</title>", open(p, encoding="utf-8").read(), re.S).group(1))
    return re.split(r"\s+[—|]\s+", t)[0].strip()
def course_of(url):
    return {"machine-design": "Machine Design", "manufacturing": "Manufacturing", "solidworks": "SolidWorks", "creo": "Creo", "tools": "Tool", "business-admin": "Business Administration", "vijay-wiki": "Wiki"}[url.split("/")[1]]
def linkname(url): return course_of(url) + (": " + re.sub(r"^Day \d+: ", "", title_of(url)) if not url.endswith("/") else " course" if url != "/business-admin/" else " series")

FONTS = '''<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/dm.css">'''
def header(file, what):
    return f'''<!DOCTYPE html>
<!--
TOOL:    diploma-mech/{file} — {what}
FAMILY:  diploma-mech
VERSION: {__version__}
DATE:    {DATE}
CHAT:    {CHAT}
CHANGES: {__version__} - generated by _src/build.py
STATUS:  working
-->'''
TOOLBAR = '''<div class="toolbar">
  <a href="./">← All lessons</a>
  <button id="sbBtn" title="Show / hide contents (M)">☰ Contents</button>
  <button id="themeBtn" title="Light / dark (T)">◐ Theme</button>
  <button id="fsBtn" title="Full screen (F)">⤢ Full screen</button>
  <span class="sp"></span><span class="prog"></span>{extra}
</div>'''
DAYS_JS = "<script>window.SW_DAYS=" + json.dumps([[fn(i + 1), s[3]] for i, s in enumerate(SYL)], ensure_ascii=False) + ";</script>"
FOOT = '<footer>Diploma Mechanical Course · K Vijay Anand · <a href="/">haivijayanand.github.io</a> · Independent study notes arranged to the published N-Scheme topic list; not issued or approved by any college or board. Follow your teacher, the machine manual and your laboratory rules first.</footer>'

def quizline(s):
    q, e = s.split(" || "); p = [x.strip() for x in q.split(" | ")]
    assert len(p) == 5, s
    return {"q": p[0], "o": p[1:], "a": 0, "e": e.strip()}

def render(lines):
    """Source lines of one lesson → (meta, list of (heading, html), quiz)."""
    meta, secs, quiz, buf = {}, [], [], []; cur = None; state = None
    def flush():
        nonlocal state, buf
        if not buf: state = None; return
        if state == "ul": h = "<ul>" + "".join("<li>%s</li>" % b for b in buf) + "</ul>"
        elif state == "ol": h = '<ol class="steps">' + "".join("<li>%s</li>" % b for b in buf) + "</ol>"
        elif state == "fx": h = '<div class="fx" style="white-space:pre-wrap">' + "\n".join(buf) + "</div>"
        elif state == "eg": h = '<div class="eg"><b>%s</b><span class="mono">%s</span></div>' % (buf[0], "\n".join(buf[1:]))
        elif state == "tb":
            rows = [[c.strip() for c in b.split(" | ")] for b in buf]; w = len(rows[0])
            assert all(len(r) == w for r in rows), buf
            h = '<div class="wrapt"><table><tr>' + "".join("<th>%s</th>" % c for c in rows[0]) + "</tr>" + "".join("<tr>" + "".join("<td>%s</td>" % c for c in r) + "</tr>" for r in rows[1:]) + "</table></div>"
        cur[1].append(h); buf = []; state = None
    def push(st, s):
        nonlocal state
        if state != st: flush(); state = st
        buf.append(s)
    for ln in lines:
        m = re.match(r"(summary|goals): (.*)", ln)
        if m: meta[m[1]] = m[2]; continue
        if ln.startswith("## "): 
            if cur: flush()
            cur = [ln[3:], []]; secs.append(cur); continue
        if ln.startswith("? "): flush(); quiz.append(quizline(ln[2:])); continue
        if ln.startswith("- "): push("ul", ln[2:]); continue
        if re.match(r"\d+\. ", ln): push("ol", ln.split(". ", 1)[1]); continue
        if ln.startswith("$ "): push("fx", ln[2:]); continue
        if ln.startswith(">"): push("eg", ln[2:] if len(ln) > 1 else ""); continue
        if ln == "|=": flush(); continue                    # ends a table so that another can follow
        if ln.startswith("| "): push("tb", ln[1:]); continue
       
        flush()
        m = re.match(r"Q(\d+): (.*)", ln)
        if m:
            q, a = m[2].split(" || ", 1); mk = "viva" if m[1] == "0" else m[1] + (" mark" if m[1] == "1" else " marks")
            cur[1].append('<details class="qa"><summary>%s <i>(%s)</i></summary><div>%s</div></details>' % (q, mk, a)); continue
        if ln.startswith("! "): cur[1].append('<div class="warn"><b>⚠ Take care.</b> %s</div>' % ln[2:]); continue
        if ln.startswith("lab: "): cur[1].append('<h3>🧪 Interactive lab</h3><div class="widget" data-w="%s"></div>' % ln[5:].strip()); continue
        if ln.startswith("exam:"): cur[1].append('<script type="application/json" id="exam-data">@@EXAM@@</script><div class="widget" data-w="exam" data-src="exam-data" data-key="@@KEY@@"></div>'); continue
        if ln.startswith("cert:"): cur[1].append('<p>Type your name. The certificate counts the lessons you have marked complete and your best exam score. Print it or save it as PDF.</p><div class="widget" data-w="cert" @@CERT@@></div>'); continue
        cur[1].append("<p>%s</p>" % ln)
    flush()
    return meta, secs, quiz

def load():
    out = {}
    for f in ("s3-som.txt", "s3-mt1.txt", "s3-fm.txt", "s3-lab.txt", "s4-te1.txt", "s4-mt2.txt", "s4-edc.txt", "s4-lab.txt", "s5-dme.txt", "s5-te2.txt", "s5-auto.txt", "s5-pqm.txt", "s5-mat.txt", "s5-smart.txt", "s5-lab.txt", "s6-iem.txt", "s6-ev.txt", "s6-cim.txt", "s6-green.txt", "s6-tool.txt", "s6-mech.txt", "s6-lab.txt"):
        raw = open(os.path.join(HERE, f), encoding="utf-8").read()
        for m in re.finditer(r"^@@ (\d+)\n(.*?)(?=^@@ |\Z)", raw, re.S | re.M):
            # an answer may run over several lines inside a <span class="mono"> block
            body = re.sub(r'<span class="mono">.*?</span>', lambda k: k.group(0).replace("\n", "\x01"), m[2], flags=re.S)
            out[int(m[1])] = [l.rstrip() for l in body.split("\n") if l.strip()]
    return out

def page(n, lines):
    sub, unit, slug, title, labname, links = SYL[n - 1]; meta, secs, quiz = render(lines); exam = slug.endswith("exam"); sem = SEM_OF[sub]
    if not exam: assert len(quiz) == 5, (n, len(quiz))
    summ = meta["summary"]; goals = "".join("<li>%s</li>" % g.strip() for g in meta["goals"].split(" | "))
    if links: secs.append(("Go deeper on this site", ["<ul>" + "".join('<li><a href="%s">%s</a></li>' % (u, E(linkname(u))) for u in links) + "</ul>"]))
    body = "\n".join('<section><h2><span class="n">%d</span>%s</h2>\n%s</section>' % (i + 2, s[0], "\n".join(s[1])) for i, s in enumerate(secs))
    if exam:
        ep = [[NAME[c]] + [f([i + 1 for i, x in enumerate(SYL) if x[0] == c]) for f in (min, max)] for c in ELECT.get(sem, [])]
        el = " data-electives='%s'" % json.dumps(ep) if ep else ""
        sp = span(sem); key = {"Semester III": "exam", "Semester IV": "exam4", "Semester V": "exam5"}.get(sem, "exam6"); assert len(quiz) == 30, len(quiz)
        body = body.replace("@@EXAM@@", json.dumps(quiz, ensure_ascii=False)).replace("@@KEY@@", key).replace("@@CERT@@", 'data-from="%d" data-to="%d" data-key="%s" data-title="%s: %s" data-topics="%s"%s' % (sp[0], sp[-1], key, COURSE, sem, CERT[sem], el)); qh = ""
    else: qh = '<section id="quiz"><h2><span class="n">%d</span>Quick quiz</h2><p>Five questions. Click an answer to see the explanation.</p><div class="quizbox" data-src="quiz-data"></div><script type="application/json" id="quiz-data">%s</script></section>' % (len(secs) + 2, json.dumps(quiz, ensure_ascii=False))
    body = body.replace("\x01", "\n")
    pv = f'<a class="pv" href="{fn(n-1)}"><small>← Lesson {n-1}</small>{E(SYL[n-2][3])}</a>' if n > 1 else '<a class="pv" href="./"><small>← Course home</small>All lessons</a>'
    nx = f'<a class="nx" href="{fn(n+1)}"><small>Lesson {n+1} →</small>{E(SYL[n][3])}</a>' if n < N else '<a class="nx" href="./"><small>Course home →</small>All lessons</a>'
    nav = (f'<a href="{fn(n-1)}" title="Previous lesson ([)">◀ {n-1}</a>' if n > 1 else "") + (f'<a href="{fn(n+1)}" title="Next lesson (])">{n+1} ▶</a>' if n < N else "")
    where = NAME[sub] + " · " + unit if sub.startswith("MEN") else unit + (" · Practical" if sub.startswith("LAB") else "")
    extra = '\n<script src="assets/dm5.js"></script>' if sem in ("Semester V", "Semester VI") else ""
    if sem == "Semester VI": extra += '\n<script src="assets/dm6.js"></script>\n<script src="assets/dm6b.js"></script>'
    return header(fn(n), f"{COURSE}, Lesson {n:02d}: {title}") + f'''
<html lang="en" data-theme="light">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Lesson {n}: {E(title)} — {COURSE} — K Vijay Anand</title>
<meta name="description" content="{E(plain(summ))}">
{FONTS}
  <script type="module" src="/assets/js/site-progress.js"></script>
</head>
<body data-day="{n}">
{TOOLBAR.format(extra=nav)}
<header class="hero">
  <div class="series">{COURSE} · {sem} · Lesson {n:02d}</div>
  <h1>{E(title)}</h1>
  <p>{summ}</p>
  <div class="meta"><span>📘 {E(where)}</span><span>🧪 {E(labname)}</span><span>❓ {len(quiz)} questions</span></div>
</header>
<div class="wrap">
<aside id="toc"></aside>
<main>
<section id="goals"><h2><span class="n">1</span>What you will learn</h2><ul class="goals">{goals}</ul></section>
{body}
{qh}
<div class="donebar"><button>Mark Lesson {n} as complete</button><span class="hint">Progress is kept in this browser (and in your account when signed in).</span></div>
<div class="pager">{pv}{nx}</div>
</main>
</div>
{FOOT}
{DAYS_JS}
<script src="assets/dm.js"></script>{extra}
</body>
</html>
'''

def hub():
    blocks = {k: "" for k in SEMS}
    for code, name, kind, txt in SUBJ:
        cards = "".join(f'<a class="dcard" data-day="{i+1}" href="{fn(i+1)}"><div class="no">Lesson {i+1:02d} · {s[1]}</div><b>{E(s[3])}</b><span>🧪 {E(s[4])}</span></a>' for i, s in enumerate(SYL) if s[0] == code)
        blocks[SEM_OF[code]] += f'<div class="week"><h2>{E(name)}</h2><p>{kind}{" · " + code if code.startswith("MEN") else ""}. {E(txt)}.</p><div class="dgrid">{cards}</div></div>'
    nl = len(re.findall(r'data-w="(?!exam|cert)', "".join(page(i, L[i]) for i in L)))
    return header("index.html", COURSE + ": hub page with the subject map and progress") + f'''
<html lang="en" data-theme="light">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{COURSE}: theory and practicals — K Vijay Anand</title>
<meta name="description" content="Free interactive course for diploma mechanical engineering students, arranged to the Tamil Nadu N-Scheme topics. Semesters III to VI: strength of materials, manufacturing, fluid power, thermal engineering, electrical drives, machine design, automobiles, electric vehicles, CNC, six electives and the practicals, with labs, solved exam questions and viva answers.">
{FONTS}
  <script type="module" src="/assets/js/site-progress.js"></script>
</head>
<body>
{TOOLBAR.format(extra='')}
<header class="hero">
  <div class="series">Free · interactive · N-Scheme topics</div>
  <h1>{COURSE}</h1>
  <p>Theory and practicals for diploma mechanical students. Each theory lesson covers one unit of the syllabus: the ideas, the formulas, worked sums, a lab to try and exam questions with answers. Each practical lesson covers procedures, safety, the marks split and viva questions. Semesters III to VI are all here.</p>
  <div class="meta"><span>Semesters III to VI: {N} lessons</span><span>{nl} interactive labs</span><span>90 theory units · 14 practicals</span><span>An exam and certificate for each semester</span></div>
</header>
<div class="hubw">
<div id="hubprog"></div>
<div class="cols" style="margin-top:18px">
<div class="box"><b class="t">How to use a lesson</b>Read the unit, follow the worked example with a calculator, change the lab values, then open the exam answers only after you have tried them. Finish with the quiz and mark the lesson complete.</div>
<div class="box"><b class="t">For practical classes</b>Read the lesson the day before. Note the aim, formula and safety points, then use the calculators to check your own readings after the class.</div>
<div class="box"><b class="t">Keyboard</b><kbd>M</kbd> contents · <kbd>F</kbd> full screen · <kbd>T</kbd> light/dark · <kbd>P</kbd> play · <kbd>S</kbd> step · <kbd>X</kbd> pause · <kbd>[</kbd> <kbd>]</kbd> previous / next lesson.</div>
</div>
<div class="part" id="sem3"><h2>Semester III</h2><p>Lessons 1 to 20</p></div>
{blocks["Semester III"]}
<div class="part" id="sem4"><h2>Semester IV</h2><p>Lessons 21 to 40</p></div>
{blocks["Semester IV"]}
<div class="part" id="sem5"><h2>Semester V</h2><p>Lessons 41 to 74. Study the three core subjects and any one of the three electives.</p></div>
{blocks["Semester V"]}
<div class="part" id="sem6"><h2>Semester VI</h2><p>Lessons 75 to 108. Study the three core subjects and any one of the three electives.</p></div>
{blocks["Semester VI"]}
<p style="margin-top:30px" class="hint">Subject names and unit topics follow the N-Scheme (Regulations 2021) diploma syllabus. Colleges revise their syllabus, so check the current copy with yours.</p>
<p class="hint">Your progress, ticks and quiz scores are stored in this browser. <button class="btn" onclick="SW.resetProgress()">Reset my progress</button></p>
</div>
{FOOT}
{DAYS_JS}
<script src="assets/dm.js"></script>
</body>
</html>
'''

if __name__ == "__main__":
    L = load(); assert sorted(L) == list(range(1, N + 1)), sorted(L)
    js = "".join(open(os.path.join(OUT, "assets", f), encoding="utf-8").read() for f in ("dm.js", "dm5.js", "dm6.js", "dm6b.js"))
    for n in range(1, N + 1):
        h = page(n, L[n])
        for w in re.findall(r'data-w="(\w+)"', h): assert "W.%s = " % w in js, (n, w)
        open(os.path.join(OUT, fn(n)), "w", encoding="utf-8").write(h)
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(hub())
    print("built %d lessons + index" % N)
