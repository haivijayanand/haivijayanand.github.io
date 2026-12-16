#!/usr/bin/env python3
"""
TOOL:    diploma-mech/_src/build.py — builds the lesson pages and the hub of the Diploma Mechanical Course from the _src/s1-*.txt to s7-*.txt sources
FAMILY:  diploma-mech
VERSION: 1.4.0
DATE:    2026-12-16
CHAT:    Diploma mechanical syllabus summary and GitHub course
CHANGES: 1.4.0 - first year added (Semesters I and II, lessons F1-F59 = numbers 110-168) and industrial training (lesson 109); lessons 1-108 keep
                 their numbers and links; teaching order in ORDER; each page loads only the lab files it needs
         1.3.0 - Semester VI added (lessons 75-108) with all three electives; the map of later semesters is removed
         1.2.0 - Semester V added (lessons 41-74) with all three electives; certificate counts one elective
         1.1.0 - Semester IV added (lessons 21-40); exam and certificate per semester
         1.0.0 - first version, page shell adapted from machine-design/_src/build.py 1.1.0; Semester III (20 lessons),
                 hub with the subject map of Semesters III-VI and links to pages already on the site
STATUS:  working

Source format (one block per lesson, starts with "@@ n" or, in the first year, "@@ Fn"):
  summary: / goals: a | b      ## section     - bullet     1. step     | table | row     $ formula     > worked example
  |= between two tables
  ! warning    lab: name       Qm: question || answer (m marks, 0 = viva)
  ? quiz question | right answer | wrong | wrong | wrong || explanation      (the page shuffles the options)
Run:  python3 diploma-mech/_src/build.py
"""
import html, json, os, re
__version__ = "1.4.0"
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(HERE); ROOT = os.path.dirname(OUT)
DATE = "2026-12-16"; CHAT = "Diploma mechanical syllabus summary and GitHub course"; COURSE = "Diploma Mechanical Course"
SUBJ = [("40011", "Communicative English I", "Theory", "Grammar and usage, vocabulary, situational English, creative English, prose and poetry"),
        ("40012", "Engineering Mathematics I", "Theory, revised syllabus of 2021-22", "Algebra, complex numbers, trigonometry, differential calculus"),
        ("40013", "Engineering Physics I", "Theory", "Units and statics, properties of matter, motion, rotation and gravitation, sound and magnetism"),
        ("40014", "Engineering Chemistry I", "Theory", "Atoms, bonding and pH, colloids and catalysts, metallurgy, cement and nuclear chemistry, polymers and composites"),
        ("40015", "Engineering Graphics I", "Drawing", "Lettering and dimensioning, conics, projection of points and lines, special curves, orthographic views"),
        ("LAB1", "Semester I practicals", "Practical", "Computer applications, physics experiments 1 to 8, volumetric and water analysis"),
        ("EXAM1", "Semester I revision, exam and certificate", "Assessment", "Formula sheet, a 30-question mixed exam and the Semester I certificate"),
        ("40021", "Communicative English II", "Theory", "Modals, conditionals and reported speech, word games, emails and proverbs, notices and slogans, prose and poetry"),
        ("40022", "Engineering Mathematics II", "Theory, revised syllabus of 2021-22", "Circles and conics, vectors, integral calculus, areas, volumes and differential equations"),
        ("40023", "Engineering Physics II", "Theory", "Heat, thermodynamics and liquefaction, light, laser and radar, electricity, electronics"),
        ("40024", "Engineering Chemistry II", "Theory", "Electrochemistry and batteries, corrosion, fuels and propellants, water, environment"),
        ("40025", "Engineering Graphics II", "Drawing", "Polygons and planes, solids and sections, development of surfaces, missing views and isometric drawing"),
        ("40028", "Basics of Industries and Workshop Practical", "Theory and practical", "Industries, safety, quality, basic engineering, Industry 4.0; fitting, carpentry, wiring and plumbing"),
        ("LAB2", "Semester II practicals", "Practical", "Physics experiments 9 to 16, salt and effluent analysis"),
        ("EXAM2", "Semester II revision, exam and certificate", "Assessment", "Formula sheet, a 30-question mixed exam and the Semester II certificate"),
        ("TRAIN", "Industrial training", "Sandwich course", "MEN48 and MEN74: diary, report, reviews and viva, with the semester order for sandwich and part-time students"),
        ("MEN31", "Strength of Materials", "Theory", "Materials and testing, stress and strain, sections and shells, torsion and springs, beams"),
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
SEMS = {"Semester I": ["40011", "40012", "40013", "40014", "40015", "LAB1", "EXAM1"], "Semester II": ["40021", "40022", "40023", "40024", "40025", "40028", "LAB2", "EXAM2"],
        "Semester III": ["MEN31", "MEN32", "MEN33", "LAB", "EXAM"], "Semester IV": ["MEN41", "MEN42", "MEN43", "LAB4", "EXAM4"], "Semester V": ["MEN51", "MEN52", "MEN53", "MEN54", "MEN55", "MEN56", "LAB5", "EXAM5"],
        "Semester VI": ["MEN61", "EEN44", "MEN62", "MEN63", "MEN64", "MEN65", "LAB6", "EXAM6"], "Sandwich and part-time": ["TRAIN"]}
ELECT = {"Semester V": ["MEN54", "MEN55", "MEN56"], "Semester VI": ["MEN63", "MEN64", "MEN65"]}     # one of these is studied; the certificate counts the best one
SEM_OF = {c: k for k, v in SEMS.items() for c in v}
CERT = {"Semester I": "Communicative English I, Engineering Mathematics I, Physics I, Chemistry I, Graphics I and the Semester I practicals",
        "Semester II": "Communicative English II, Engineering Mathematics II, Physics II, Chemistry II, Graphics II, Basics of Industries and Workshop Practical, and the Semester II practicals",
        "Semester III": "Strength of Materials, Manufacturing Technology I, Fluid Mechanics and Fluid Power, and the four Semester III practicals",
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
 # ---- permanent numbers 109-168: industrial training, then the first year (shown as F1-F59) ----
 ("TRAIN", "MEN48, MEN74", "industrial-training", "Industrial Training I and II, and the Semester Order", "Training plan and marks", ["/manufacturing/day-19-lean-5s.html", "/manufacturing/day-13-quality-systems.html"]),
 ("40011", "Unit I", "grammar-usage", "Functional Grammar and Usage", "Tense, question and voice builder", []),
 ("40011", "Unit II", "vocabulary", "Vocabulary Enrichment", "Match the words", []),
 ("40011", "Unit III", "situational-english", "Situational English", "Letter builder", []),
 ("40011", "Unit IV", "creative-english", "Creative English", "Passage to pie or bar chart", []),
 ("40011", "Unit V", "prose-poetry-1", "Prose and Poetry I", "50-word answer checker", []),
 ("40012", "Unit I", "algebra", "Algebra: Matrices and Binomial Theorem", "Inverse, rank and Cramer’s rule", ["/eigen/"]),
 ("40012", "Unit II", "complex-numbers", "Complex Numbers", "Argand diagram, powers and roots", []),
 ("40012", "Unit III", "trigonometry", "Trigonometry", "Identities checked on a circle", []),
 ("40012", "Unit IV", "differentiation", "Differential Calculus I: Limits and Derivatives", "Chord becomes tangent", []),
 ("40012", "Unit V", "successive-partial", "Differential Calculus II: Successive and Partial", "Partial slopes of a surface", []),
 ("40013", "Unit I", "units-statics", "SI Units and Statics", "Resultant, Lami and moments", []),
 ("40013", "Unit II", "properties-matter", "Properties of Matter", "Capillary rise, Stokes, bending", []),
 ("40013", "Unit III", "dynamics-1", "Dynamics I: Projectiles and Circular Motion", "Projectile and banked curve", []),
 ("40013", "Unit IV", "dynamics-2", "Dynamics II: Rotation, Gravitation and Satellites", "Orbits and a spinning skater", []),
 ("40013", "Unit V", "sound-magnetism", "Sound and Magnetism", "Sonometer, hall, Doppler, hysteresis", []),
 ("40014", "Unit I", "basic-chemistry", "Atoms, Bonding, Periodic Table, Acids and Bases", "Electron shells and pH", []),
 ("40014", "Unit II", "surface-chemistry", "Colloids, Nanotechnology and Catalysis", "Surface of nanoparticles", []),
 ("40014", "Unit III", "metallurgy", "Minerals, Iron, Steel and Powder Metallurgy", "Furnace charge, heat treatment", []),
 ("40014", "Unit IV", "industrial-chemistry", "Nuclear Chemistry, Cement, Ceramics and Glass", "Radioactive decay", []),
 ("40014", "Unit V", "engineering-materials", "Polymers, Abrasives and Composites", "Scratch test on Moh’s scale", []),
 ("40015", "Unit I", "drawing-practice", "Drawing Office Practice and Dimensioning", "Pick the sheet and scale", []),
 ("40015", "Unit II", "conics-construction", "Geometric Constructions and Conics", "Conics point by point", []),
 ("40015", "Unit III", "points-lines-curves", "Projection of Points and Lines, Special Curves", "Quadrants, rolling curves", []),
 ("40015", "Unit IV", "orthographic", "Orthographic Projections", "Views in first and third angle", []),
 ("LAB1", "40002", "computer-lab", "Computer Applications Practical", "Working spreadsheet", []),
 ("LAB1", "40006", "physics-lab-1", "Engineering Physics Practical: Experiments 1 to 8", "Reading trainer and checker", []),
 ("LAB1", "40007", "chemistry-lab-1", "Engineering Chemistry Practical: Volumetric Analysis", "Virtual titration", []),
 ("EXAM1", "Semester I", "semester-1-exam", "Semester I Revision, Exam and Certificate", "30-question exam and certificate", []),
 ("40021", "Unit I", "grammar-usage-2", "Grammar II: Modals, Conditionals, Reported Speech", "Conditional builder", []),
 ("40021", "Unit II", "english-enrichment", "English for Enrichment", "Word hexagon", []),
 ("40021", "Unit III", "situational-english-2", "Situational English II", "Find the wrong word", []),
 ("40021", "Unit IV", "creative-english-2", "Creative English II", "Word grid of opposites", []),
 ("40021", "Unit V", "prose-poetry-2", "Prose and Poetry II", "50-word answer checker", []),
 ("40022", "Unit I", "circles-conics", "Analytical Geometry: Circles and Conics", "Two circles, name the conic", []),
 ("40022", "Unit II", "vector-algebra", "Vector Algebra", "Dot and cross products", []),
 ("40022", "Unit III", "integration-1", "Integral Calculus I: Methods and Standard Integrals", "Area by strips", []),
 ("40022", "Unit IV", "integration-2", "Integral Calculus II: By Parts and Definite Integrals", "Bernoulli’s formula table", []),
 ("40022", "Unit V", "integration-uses", "Areas, Volumes and Differential Equations", "Solids of revolution, cooling", ["/differential-equations/"]),
 ("40023", "Unit I", "heat", "Heat and Kinetic Theory", "Molecular speeds, conduction", []),
 ("40023", "Unit II", "thermodynamics-energy", "Thermodynamics, Liquefaction and Renewable Energy", "Gas processes and Carnot cycle", []),
 ("40023", "Unit III", "light-laser-radar", "Light, Laser and Remote Sensing", "Prism and total reflection", []),
 ("40023", "Unit IV", "electricity", "Electricity and Measuring Instruments", "Bridge, capacitors, meters", []),
 ("40023", "Unit V", "electronics", "Semiconductors, Diodes and Logic Gates", "Diode curve and gates", []),
 ("40024", "Unit I", "electrochemistry", "Electrochemistry and Batteries", "Plating thickness, cell voltage", []),
 ("40024", "Unit II", "corrosion", "Corrosion and Its Prevention", "Which metal corrodes?", []),
 ("40024", "Unit III", "fuels-propellants", "Fuels, Combustion and Rocket Propellants", "Air for combustion", []),
 ("40024", "Unit IV", "water-technology", "Technology of Water", "Hardness by EDTA", []),
 ("40024", "Unit V", "environment", "Environmental Chemistry", "Waste balance of a town", []),
 ("40025", "Unit I", "polygons-planes", "Polygons and Projection of Planes", "Tilt a plane", []),
 ("40025", "Unit II", "solids-sections", "Projection and Section of Solids", "True shape of a cut", []),
 ("40025", "Unit III", "developments", "Development of Surfaces", "Flat pattern maker", []),
 ("40025", "Unit IV", "missing-views-isometric", "Missing Views and Isometric Projection", "Find the missing view", []),
 ("40028", "Units I to III", "industries-safety-quality", "Industries, Safety, Maintenance and Quality", "MSME class, maintenance cost", ["/manufacturing/day-19-lean-5s.html", "/manufacturing/day-22-safety.html"]),
 ("40028", "Units IV and V", "basic-engineering", "Basic Engineering and Industry 4.0", "Fits, concrete and rain water", ["/vijay-wiki/iso-286-fits-and-tolerances.html", "/manufacturing/day-27-industry40.html"]),
 ("40028", "Practical A", "fitting-carpentry", "Workshop: Fitting and Carpentry", "Exercises step by step", []),
 ("40028", "Practical B", "wiring-plumbing", "Workshop: Electrical Wiring and Plumbing", "Staircase circuit, water meter", ["/vijay-wiki/earthing-and-lightning-protection.html"]),
 ("LAB2", "40006", "physics-lab-2", "Engineering Physics Practical: Experiments 9 to 16", "Reading checker", []),
 ("LAB2", "40007", "chemistry-lab-2", "Engineering Chemistry Practical: Salt and Effluent", "Unknown salt", []),
 ("EXAM2", "Semester II", "semester-2-exam", "Semester II Revision, Exam and Certificate", "30-question exam and certificate", []),
]
N = len(SYL); NAME = {s[0]: s[1] for s in SUBJ}
F0 = 109                                                    # first-year lesson Fk has the permanent number F0 + k
def lab(n): return "F%d" % (n - F0) if n > F0 else str(n)    # the number the reader sees
def fn(n): return ("first-%02d-%s.html" % (n - F0, SYL[n - 1][2])) if n > F0 else "lesson-%02d-%s.html" % (n, SYL[n - 1][2])
ORDER = list(range(F0 + 1, N + 1)) + list(range(1, F0 + 1))  # teaching order: Semesters I to VI, then industrial training
def theory(code): return not code.startswith(("LAB", "EXAM", "TRAIN"))
E = html.escape
def plain(s): return re.sub("<[^>]+>", "", s)

def title_of(url):
    p = os.path.join(ROOT, url.strip("/"), "index.html") if url.endswith("/") else os.path.join(ROOT, url.strip("/"))
    assert os.path.exists(p), "missing link target " + url
    t = html.unescape(re.search(r"<title>(.*?)</title>", open(p, encoding="utf-8").read(), re.S).group(1))
    return re.split(r"\s+[—|]\s+", t)[0].strip()
def course_of(url):
    return {"machine-design": "Machine Design", "manufacturing": "Manufacturing", "solidworks": "SolidWorks", "creo": "Creo", "tools": "Tool", "business-admin": "Business Administration", "vijay-wiki": "Wiki", "eigen": "Eigenvalues", "differential-equations": "Differential Equations"}[url.split("/")[1]]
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
DAYS_JS = "<script>window.SW_DAYS=" + json.dumps([[fn(i + 1), s[3], lab(i + 1)] for i, s in enumerate(SYL)], ensure_ascii=False) + ";window.SW_NAV=" + json.dumps({"order": ORDER, "sems": [[k, span(k)[0], span(k)[-1]] for k in SEMS]}, ensure_ascii=False) + ";</script>"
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
    for f in ("s1-eng.txt", "s1-math.txt", "s1-phy.txt", "s1-chem.txt", "s1-gra.txt", "s1-lab.txt", "s2-eng.txt", "s2-math.txt", "s2-phy.txt", "s2-chem.txt", "s2-gra.txt", "s2-ind.txt", "s2-lab.txt", "s7-train.txt", "s3-som.txt", "s3-mt1.txt", "s3-fm.txt", "s3-lab.txt", "s4-te1.txt", "s4-mt2.txt", "s4-edc.txt", "s4-lab.txt", "s5-dme.txt", "s5-te2.txt", "s5-auto.txt", "s5-pqm.txt", "s5-mat.txt", "s5-smart.txt", "s5-lab.txt", "s6-iem.txt", "s6-ev.txt", "s6-cim.txt", "s6-green.txt", "s6-tool.txt", "s6-mech.txt", "s6-lab.txt"):
        raw = open(os.path.join(HERE, f), encoding="utf-8").read()
        for m in re.finditer(r"^@@ (F?)(\d+)\n(.*?)(?=^@@ |\Z)", raw, re.S | re.M):
            # an answer may run over several lines inside a <span class="mono"> block
            body = re.sub(r'<span class="mono">.*?</span>', lambda k: k.group(0).replace("\n", "\x01"), m[3], flags=re.S)
            out[int(m[2]) + (F0 if m[1] else 0)] = [l.rstrip() for l in body.split("\n") if l.strip()]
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
        sp = span(sem); key = {"Semester I": "exam1", "Semester II": "exam2", "Semester III": "exam", "Semester IV": "exam4", "Semester V": "exam5"}.get(sem, "exam6"); assert len(quiz) == 30, len(quiz)
        body = body.replace("@@EXAM@@", json.dumps(quiz, ensure_ascii=False)).replace("@@KEY@@", key).replace("@@CERT@@", 'data-from="%d" data-to="%d" data-key="%s" data-title="%s: %s" data-topics="%s"%s' % (sp[0], sp[-1], key, COURSE, sem, CERT[sem], el)); qh = ""
    else: qh = '<section id="quiz"><h2><span class="n">%d</span>Quick quiz</h2><p>Five questions. Click an answer to see the explanation.</p><div class="quizbox" data-src="quiz-data"></div><script type="application/json" id="quiz-data">%s</script></section>' % (len(secs) + 2, json.dumps(quiz, ensure_ascii=False))
    body = body.replace("\x01", "\n")
    k = ORDER.index(n); p, q = (ORDER[k - 1] if k else 0), (ORDER[k + 1] if k + 1 < N else 0)
    pv = f'<a class="pv" href="{fn(p)}"><small>← Lesson {lab(p)}</small>{E(SYL[p-1][3])}</a>' if p else '<a class="pv" href="./"><small>← Course home</small>All lessons</a>'
    nx = f'<a class="nx" href="{fn(q)}"><small>Lesson {lab(q)} →</small>{E(SYL[q-1][3])}</a>' if q else '<a class="nx" href="./"><small>Course home →</small>All lessons</a>'
    nav = (f'<a href="{fn(p)}" title="Previous lesson ([)">◀ {lab(p)}</a>' if p else "") + (f'<a href="{fn(q)}" title="Next lesson (])">{lab(q)} ▶</a>' if q else "")
    where = NAME[sub] + " · " + unit if theory(sub) else unit + (" · Practical" if sub.startswith("LAB") else "")
    num = lab(n) if n > F0 else "%02d" % n
    extra = '\n<script src="assets/dm5.js"></script>' if sem in ("Semester V", "Semester VI") else ""
    if sem == "Semester VI": extra += '\n<script src="assets/dm6.js"></script>\n<script src="assets/dm6b.js"></script>'
    if n >= F0:                                              # first year and training: only the files that hold this page's labs
        use = re.findall(r'data-w="(\w+)"', body); fs = [f for f in ("dm1.js", "dm1b.js", "dm2.js", "dm2b.js") if any("W.%s = " % w in JSF[f] for w in use)]
        if "iso" in use: fs = ["dm1b.js"] + fs
        extra = "".join('\n<script src="assets/%s"></script>' % f for f in fs)
    return header(fn(n), f"{COURSE}, Lesson {num}: {title}") + f'''
<html lang="en" data-theme="light">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Lesson {lab(n)}: {E(title)} — {COURSE} — K Vijay Anand</title>
<meta name="description" content="{E(plain(summ))}">
{FONTS}
  <script type="module" src="/assets/js/site-progress.js"></script>
</head>
<body data-day="{n}">
{TOOLBAR.format(extra=nav)}
<header class="hero">
  <div class="series">{COURSE} · {sem} · Lesson {num}</div>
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
<div class="donebar"><button>Mark Lesson {lab(n)} as complete</button><span class="hint">Progress is kept in this browser (and in your account when signed in).</span></div>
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
        cards = "".join(f'<a class="dcard" data-day="{i+1}" href="{fn(i+1)}"><div class="no">Lesson {lab(i+1) if i >= F0 else "%02d" % (i+1)} · {s[1]}</div><b>{E(s[3])}</b><span>🧪 {E(s[4])}</span></a>' for i, s in enumerate(SYL) if s[0] == code)
        blocks[SEM_OF[code]] += f'<div class="week"><h2>{E(name)}</h2><p>{kind}{" · " + code if theory(code) else ""}. {E(txt)}.</p><div class="dgrid">{cards}</div></div>'
    nt = sum(theory(s[0]) and not s[1].startswith("Practical") for s in SYL); np = sum(s[0].startswith("LAB") or s[1].startswith("Practical") for s in SYL)
    nl = len(re.findall(r'data-w="(?!exam|cert)', "".join(page(i, L[i]) for i in L)))
    return header("index.html", COURSE + ": hub page with the subject map and progress") + f'''
<html lang="en" data-theme="light">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{COURSE}: theory and practicals — K Vijay Anand</title>
<meta name="description" content="Free interactive course for diploma mechanical engineering students, arranged to the Tamil Nadu N-Scheme topics. Semesters I to VI: first-year English, mathematics, physics, chemistry and graphics, then strength of materials, manufacturing, fluid power, thermal engineering, electrical drives, machine design, automobiles, electric vehicles, CNC, six electives and the practicals, with labs, solved exam questions and viva answers.">
{FONTS}
  <script type="module" src="/assets/js/site-progress.js"></script>
</head>
<body>
{TOOLBAR.format(extra='')}
<header class="hero">
  <div class="series">Free · interactive · N-Scheme topics</div>
  <h1>{COURSE}</h1>
  <p>Theory and practicals for diploma mechanical students. Each theory lesson covers one unit of the syllabus: the ideas, the formulas, worked sums, a lab to try and exam questions with answers. Each practical lesson covers procedures, safety, the marks split and viva questions. All six semesters are here, from the first year to the final project.</p>
  <div class="meta"><span>Semesters I to VI: {N} lessons</span><span>{nl} interactive labs</span><span>{nt} theory lessons · {np} practical lessons</span><span>An exam and certificate for each semester</span></div>
</header>
<div class="hubw">
<div id="hubprog"></div>
<div class="cols" style="margin-top:18px">
<div class="box"><b class="t">How to use a lesson</b>Read the unit, follow the worked example with a calculator, change the lab values, then open the exam answers only after you have tried them. Finish with the quiz and mark the lesson complete.</div>
<div class="box"><b class="t">For practical classes</b>Read the lesson the day before. Note the aim, formula and safety points, then use the calculators to check your own readings after the class.</div>
<div class="box"><b class="t">Keyboard</b><kbd>M</kbd> contents · <kbd>F</kbd> full screen · <kbd>T</kbd> light/dark · <kbd>P</kbd> play · <kbd>S</kbd> step · <kbd>X</kbd> pause · <kbd>[</kbd> <kbd>]</kbd> previous / next lesson.</div>
</div>
<div class="cols" style="margin-top:18px"><div class="box"><b class="t">Jump to a semester</b>{" · ".join(f'<a href="#{i}">{t}</a>' for i, t in (("sem1", "I"), ("sem2", "II"), ("sem3", "III"), ("sem4", "IV"), ("sem5", "V"), ("sem6", "VI"), ("sandwich", "Sandwich and part-time")))}</div></div>
<div class="part" id="sem1"><h2>Semester I</h2><p>Lessons F1 to F28. Common to all branches; mathematics follows the revised syllabus of 2021-22.</p></div>
{blocks["Semester I"]}
<div class="part" id="sem2"><h2>Semester II</h2><p>Lessons F29 to F59. The physics and chemistry practical examinations come at the end of this semester.</p></div>
{blocks["Semester II"]}
<div class="part" id="sem3"><h2>Semester III</h2><p>Lessons 1 to 20</p></div>
{blocks["Semester III"]}
<div class="part" id="sem4"><h2>Semester IV</h2><p>Lessons 21 to 40</p></div>
{blocks["Semester IV"]}
<div class="part" id="sem5"><h2>Semester V</h2><p>Lessons 41 to 74. Study the three core subjects and any one of the three electives.</p></div>
{blocks["Semester V"]}
<div class="part" id="sem6"><h2>Semester VI</h2><p>Lessons 75 to 108. Study the three core subjects and any one of the three electives.</p></div>
{blocks["Semester VI"]}
<div class="part" id="sandwich"><h2>Sandwich and part-time students</h2><p>Lesson 109. The subjects are the same; their order and the six-month training spells differ.</p></div>
{blocks["Sandwich and part-time"]}
<p style="margin-top:30px" class="hint">Subject names and unit topics follow the N-Scheme diploma syllabus: the first year from the State Board of Technical Education and Training, Tamil Nadu (2020-21, mathematics revised for 2021-22), Semesters III to VI from the Regulations 2021 mechanical syllabus. Colleges revise their syllabus, so check the current copy with yours.</p>
<p class="hint">Your progress, ticks and quiz scores are stored in this browser. <button class="btn" onclick="SW.resetProgress()">Reset my progress</button></p>
</div>
{FOOT}
{DAYS_JS}
<script src="assets/dm.js"></script>
</body>
</html>
'''

if __name__ == "__main__":
    JSF = {f: open(os.path.join(OUT, "assets", f), encoding="utf-8").read() for f in ("dm.js", "dm5.js", "dm6.js", "dm6b.js", "dm1.js", "dm1b.js", "dm2.js", "dm2b.js")}
    L = load(); assert sorted(L) == list(range(1, N + 1)), sorted(L)
    js = "".join(JSF.values())
    for n in range(1, N + 1):
        h = page(n, L[n])
        for w in re.findall(r'data-w="(\w+)"', h): assert "W.%s = " % w in js, (n, w)
        open(os.path.join(OUT, fn(n)), "w", encoding="utf-8").write(h)
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(hub())
    print("built %d lessons + index" % N)
