<style>
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>

## Abstract

<p>No single file format preserves everything a CAD model holds: design intent lives only in the native file, exact geometry survives in kernel and STEP files, and everything else is an approximation. This article sorts the formats into five families — native files of commercial CAD (SolidWorks, Creo, CATIA, NX, Inventor, Solid Edge, Fusion, Onshape), geometric-kernel files (Parasolid, ACIS), open-source CAD files (FreeCAD, OpenSCAD, CadQuery/build123d, SolveSpace, LibreCAD, BRL-CAD), neutral exchange standards (IGES, STEP, JT, 3D PDF, QIF, DXF/DWG) and tessellated formats (STL, OBJ, PLY, 3MF, AMF, glTF, USD) — and explains what each stores and loses, with illustrations of the typical failures. Worked examples follow for FEM, CFD and CEM analysis models and for mechanical and aircraft assemblies. A measured benchmark of three test models exported to eleven formats shows STEP and IGES at 4 to 5 times the size of the kernel file, ASCII STL at 75 to 100 times, and IGES in its default mode delivering loose surfaces that had to be sewn back into solids, with an 11-part assembly collapsing into 7 shells. The article closes with a selection guide, archiving practice, trends, and appendices on reconstruction effort, export settings, a format reference, a glossary, a data exchange agreement template and free tools.</p>

<p><b>Index Terms</b>—CAD data exchange, B-rep, STEP AP242, Parasolid, IGES, JT, STL, 3MF, model-based definition, long-term archiving.</p>

## Key takeaways

<ul>
<li>Only the native file keeps the feature history; every export loses it, and rebuilding it costs a large share of the original modelling time.</li>
<li>For exact exchange between different CAD systems, send STEP AP242 (or AP214) with geometric validation properties on.</li>
<li>Between systems on the same kernel, Parasolid or ACIS files are the most reliable route.</li>
<li>Avoid IGES for solids: in its default mode it delivers loose surfaces and loses assembly structure (Appendix B).</li>
<li>Never send a mesh where an exact model exists, and set mesh tolerance deliberately; ASCII STL is 75 to 100 times larger than the kernel file.</li>
<li>Use JT or 3D PDF for viewing and reviews, QIF for inspection, and STEP AP242 for long-term archives (EN 9300 / LOTAR).</li>
<li>Agree format, units, tolerance and checks with each partner in writing before the first exchange (Appendix F).</li>
</ul>

## 1. Introduction

<p>A mechanical part spends most of its life outside the CAD system that created it. The same geometry is read by a supplier on a different CAD package, meshed by a CAE solver, toolpathed by CAM, inspected by a CMM program, printed by an additive machine, viewed in a design review and, decades later, retrieved for a repair or a modification. Each of these hand-offs is a file, and each file format decides what survives the trip.</p>
<p>The cost of getting this wrong is well documented. Interoperability studies commissioned by NIST in the late 1990s estimated that imperfect CAD data exchange cost the US automotive supply chain alone about US$1 billion a year, mostly in rework and re-modelling of translated parts. The problem has narrowed since then but not disappeared: failed sewing of imported surfaces, lost tolerances, unit mix-ups and “dumb” solids without features still consume engineering hours in every organisation that exchanges models.</p>
<p>The central trade-off runs through every format discussed here. The richer the content (feature history, parameters, constraints, tolerances), the more closely the file is tied to one vendor and one software release. The more open and durable the file, the less of the designer’s intent it carries. Choosing a format is therefore a choice of what to keep and what to give up, and it should be made deliberately for each use.</p>
<p>The article is organised as follows. Section 2 explains how geometry is represented inside a file. Sections 3 to 7 cover the five families of formats. Section 8 compares them side by side. Section 9 describes translation pitfalls and Section 10 gives a selection guide and archiving advice. Sections 11 and 12 work through examples — models for FEM, CFD and CEM analysis, and mechanical and aircraft assemblies — and Section 13 looks at trends. Appendix A estimates file sizes and the effort to rebuild a model after import, and Appendix B measures them on three test models. Appendices C to G give an export settings checklist, a format quick reference, a glossary, a data exchange agreement template and a list of free tools.</p>

## 2. How geometry is represented inside a file

<p>Every CAD file stores one or more of five layers of information, and the format’s value is decided by which layers it keeps.</p>
<ol type="1">
<li><strong>Design history (procedural model).</strong> The ordered list of features — sketch, extrude, revolve, fillet, shell, pattern — with their parameters, sketch constraints, equations and references to earlier geometry. Regenerating the history rebuilds the shape. Only the authoring system can replay it.</li>
<li><strong>Exact boundary representation (B-rep).</strong> The evaluated solid: a topology graph (body → shell → face → loop → edge → vertex) tied to exact geometry (planes, cylinders, cones, spheres, tori, NURBS surfaces and curves). This is what a modelling kernel computes and what every downstream exact operation (CAM, meshing, measurement) needs.</li>
<li><strong>Product structure.</strong> Assemblies, instances with placement matrices, part numbers, configurations, and mates or constraints between parts.</li>
<li><strong>Product and manufacturing information (PMI).</strong> Dimensions, geometric tolerances (GD&amp;T), datums, surface finish, weld symbols and notes attached to faces — the content that a 2D drawing traditionally carried. When PMI is machine-readable (“semantic”) a CMM or CAM program can act on it; when it is only “presentation” PMI it is just lines and text for a human to read.</li>
<li><strong>Tessellated (mesh) geometry.</strong> Triangles approximating the surfaces to a chord tolerance, sometimes with normals, colours and textures. Fast to display and print, but no longer exact: a 50 mm bore becomes a polygon whose true diameter can only be estimated.</li>
</ol>
<div class="figrow one"><figure id="fig-1"><a class="zoom" href="img/cad-geometry-file-formats/fig1.png" target="_blank" rel="noopener"><img src="img/cad-geometry-file-formats/fig1.png" alt="The same plate with a hole, exported four ways" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 1.</b> The same plate with a hole, exported four ways<span class="credit">Illustration by the author</span></figcaption></figure></div>
<p>Figure 1 follows one plate with a bore through four exports. Only the native file keeps the feature tree. Kernel and STEP files keep the exact solid. IGES often delivers loose faces with gaps (red dots). A mesh turns the bore into a polygon.</p>
<p>Two further schemes appear in specialised tools. <strong>Constructive solid geometry (CSG)</strong> stores a tree of Boolean operations on primitives (OpenSCAD, BRL-CAD) and is evaluated on demand. <strong>Implicit or field geometry</strong> stores the shape as a signed-distance or density function, used for lattices and generative design, and has no widely adopted exchange format yet.</p>
<p>The B-rep layer deserves a closer look because it is where most exchange problems arise. Each face is a surface trimmed by loops of edges, and adjacent faces must share edges within a modelling tolerance. Parasolid works to a default linear tolerance of 10⁻⁸ m (0.01 µm), whereas many other kernels and older systems work near 10⁻⁶ m or coarser. When a model built at one tolerance is read by a kernel expecting a tighter one, edges that were “closed” appear as gaps, and the solid opens into a set of surfaces. Most “import failed” errors trace back to this mismatch rather than to the file format itself.</p>
<div class="figrow one"><figure id="fig-2"><a class="zoom" href="img/cad-geometry-file-formats/fig2.png" target="_blank" rel="noopener"><img src="img/cad-geometry-file-formats/fig2.png" alt="Modelling tolerance and the shared edge" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 2.</b> Modelling tolerance and the shared edge<span class="credit">Illustration by the author</span></figcaption></figure></div>
<p>In Figure 2 the two faces carry their own copy of the shared edge, 0.5 µm apart. A sender working at 1 µm treats them as one edge. A receiver working at 0.01 µm sees two edges and a gap, so the solid opens. The 0.5 µm offset is illustrative.</p>
<table>
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr class="header">
<th>Layer</th>
<th>Exact?</th>
<th>Editable later?</th>
<th>Typical carriers</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Design history</td>
<td>Yes (regenerated)</td>
<td>Fully, in the authoring system</td>
<td>Native files only</td>
</tr>
<tr class="even">
<td>B-rep</td>
<td>Yes</td>
<td>Direct editing only</td>
<td>Native, Parasolid, ACIS, STEP, IGES, JT (optional)</td>
</tr>
<tr class="odd">
<td>Product structure</td>
<td>Not applicable</td>
<td>Yes</td>
<td>Native, STEP, JT, 3MF (basic), USD</td>
</tr>
<tr class="even">
<td>Semantic PMI</td>
<td>Not applicable</td>
<td>Partly</td>
<td>Native, STEP AP242, JT, QIF</td>
</tr>
<tr class="odd">
<td>Mesh</td>
<td>No (approximate)</td>
<td>Hardly</td>
<td>STL, OBJ, PLY, 3MF, glTF, JT, 3D PDF</td>
</tr>
</tbody>
</table>

## 3. Native formats of commercial CAD systems

<p>Native files are the only formats that keep all five layers, and they are readable in full only by the system (and usually the release) that wrote them. All of them are proprietary, undocumented binary containers; third-party readers rely on licensed toolkits or reverse engineering.</p>
<table>
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr class="header">
<th>System</th>
<th>Part / assembly / drawing</th>
<th>Kernel</th>
<th>Storage model</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>SolidWorks (Dassault Systèmes)</td>
<td>.sldprt / .sldasm / .slddrw</td>
<td>Parasolid</td>
<td>Files on disk; PDM optional</td>
</tr>
<tr class="even">
<td>Creo Parametric (PTC)</td>
<td>.prt / .asm / .drw, with numeric save suffix (.prt.1, .prt.2 …)</td>
<td>Granite (PTC)</td>
<td>Files on disk; Windchill PDM</td>
</tr>
<tr class="odd">
<td>CATIA V5 (Dassault Systèmes)</td>
<td>.CATPart / .CATProduct / .CATDrawing</td>
<td>CGM</td>
<td>Files on disk; ENOVIA/3DEXPERIENCE optional</td>
</tr>
<tr class="even">
<td>CATIA 3DEXPERIENCE</td>
<td>No files; objects in a database</td>
<td>CGM</td>
<td>Server database; export to .3dxml</td>
</tr>
<tr class="odd">
<td>Siemens NX</td>
<td>.prt for parts, assemblies and drawings</td>
<td>Parasolid</td>
<td>Files; Teamcenter PDM</td>
</tr>
<tr class="even">
<td>Autodesk Inventor</td>
<td>.ipt / .iam / .idw or .dwg; .ipn presentations</td>
<td>ShapeManager (ACIS-derived)</td>
<td>Files; Vault PDM</td>
</tr>
<tr class="odd">
<td>Solid Edge (Siemens)</td>
<td>.par / .psm (sheet metal) / .asm / .dft</td>
<td>Parasolid</td>
<td>Files; Teamcenter optional</td>
</tr>
<tr class="even">
<td>Autodesk Fusion</td>
<td>.f3d / .f3z archives</td>
<td>ShapeManager</td>
<td>Cloud-first; archives for exchange</td>
</tr>
<tr class="odd">
<td>Onshape (PTC)</td>
<td>No native file; documents live in the cloud</td>
<td>Parasolid</td>
<td>Cloud database with microversions</td>
</tr>
</tbody>
</table>

### 3.1 SolidWorks

<p>SolidWorks writes one file per part, assembly or drawing. The part file contains the FeatureManager history, sketches, configurations, equations, appearances, a Parasolid B-rep of the evaluated body and a preview mesh. Assemblies hold only references to part files by path, plus mates and placement.</p>
<p><strong>Merits:</strong> full parametric history and configurations; very wide support in suppliers and job shops; the Parasolid core gives clean exchange with NX, Solid Edge and Onshape; free viewers (eDrawings) and a lightweight .eprt/.easm format for review.</p>
<p><strong>Demerits:</strong> no backward compatibility — a file saved in a newer release cannot be opened in an older one (recent releases allow limited read-only opening of the next release only); assemblies break when referenced files are renamed or moved outside SolidWorks or PDM; file sizes grow with stored previews and display data; the format is undocumented, so long-term readability depends on Dassault.</p>

### 3.2 Creo Parametric

<p>Creo (formerly Pro/ENGINEER) introduced commercial history-based parametric modelling in 1988. Each save writes a new numbered file (part.prt.5, part.prt.6), so the working folder holds the save history until it is purged. Family tables store variants of a part within a single file.</p>
<p><strong>Merits:</strong> robust parametrics on large, complex assemblies; good upward compatibility (old files open in new releases); integrated Creo View formats (.pvz, .ol) for lightweight viewing; Creo Unite can open other vendors’ native files directly.</p>
<p><strong>Demerits:</strong> no backward compatibility; the numbered-save scheme confuses users and fills disks without PDM discipline; Granite is used by few other systems, so exact exchange outside the PTC world nearly always goes through STEP or IGES; file names are restricted (no spaces, limited length) in many installations.</p>

### 3.3 CATIA V5 and 3DEXPERIENCE

<p>CATIA V5 dominates aerospace and automotive OEMs. Its files are tied tightly to release and service-pack level, and suppliers to an OEM are often required to work in the OEM’s exact release. Its successor, CATIA on the 3DEXPERIENCE platform, stores data as objects in a server database rather than as files; exchange is by export (.3dxml, STEP, or V5 files through a compatibility path).</p>
<p><strong>Merits:</strong> strongest surface modelling (class-A) and very large assembly handling; rich PMI (Functional Tolerancing &amp; Annotation) that maps well to STEP AP242; database storage removes broken-reference problems.</p>
<p><strong>Demerits:</strong> expensive licences and tight release coupling for the supply chain; the CGM kernel is less common in mid-range tools, so exact exchange depends on translators; with 3DEXPERIENCE there is no file to archive without an export step.</p>

### 3.4 Siemens NX and Solid Edge

<p>NX uses one .prt extension for parts, assemblies and drawings, distinguished internally. It is the native home of Parasolid and of JT, which NX writes as its lightweight format. Solid Edge shares the Parasolid kernel and adds synchronous technology, which combines history with direct editing.</p>
<p><strong>Merits:</strong> Parasolid inside means near-lossless exact exchange with SolidWorks, Onshape and many CAM and CAE packages through .x_t; JT integration with Teamcenter for visualisation; synchronous editing handles imported “dumb” solids well.</p>
<p><strong>Demerits:</strong> the single .prt extension collides with Creo’s .prt and causes confusion when both appear in a supply chain; as with all native formats, history does not survive export.</p>

### 3.5 Autodesk Inventor and Fusion

<p>Inventor uses separate extensions for parts, assemblies, drawings and exploded presentations, on Autodesk’s ShapeManager kernel (forked from ACIS in 2001). Fusion stores designs in Autodesk’s cloud; .f3d and .f3z archives are used to move designs between accounts.</p>
<p><strong>Merits:</strong> strong DWG heritage for 2D drawings; Inventor’s iLogic rules are stored inside the file; Fusion combines CAD, CAM and simulation on one cloud model, so no exchange is needed between these steps.</p>
<p><strong>Demerits:</strong> ShapeManager is not ACIS any more, so SAT exchange with ACIS systems is not guaranteed lossless; Fusion data depends on the cloud account and subscription; archives are proprietary.</p>

### 3.6 Onshape and cloud-native systems

<p>Onshape has no native file at all. The model lives in a database that records every change as a microversion; branches and merges work as in software version control. Anything that leaves Onshape is an export (Parasolid, STEP, IGES, ACIS, STL, 3MF and others).</p>
<p><strong>Merits:</strong> no file versions, no broken references, no release compatibility problem; simultaneous editing by several users; full edit history kept for ever.</p>
<p><strong>Demerits:</strong> the organisation does not hold its own master data in a file it can read without the vendor; offline work is not possible; archiving means exporting to a neutral format on a schedule.</p>

### 3.7 Common merits and demerits of native formats

<ul>
<li><strong>Merits:</strong> complete design intent; smallest risk of geometric error; associativity between part, assembly and drawing; fastest to open in the authoring tool.</li>
<li><strong>Demerits:</strong> vendor and release lock-in; no published specification; no backward compatibility; licence needed to read in full; poor candidates for archives longer than about ten years, because the reading software may no longer run.</li>
</ul>

### 3.8 Version and cross-system compatibility of native files

<p>Native files open reliably only in the same or a newer release of the system that wrote them. Reading another vendor’s native file is possible through direct readers, but what comes across varies by pair of systems and by release, so test the actual pair before relying on it.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr class="header">
<th>Situation</th>
<th>What usually happens</th>
<th>What to do</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Same system, newer release opens older file</td>
<td>Opens with full history; file is converted on save</td>
<td>Keep a copy before saving; agree when partners upgrade</td>
</tr>
<tr class="even">
<td>Same system, older release opens newer file</td>
<td>Refused, or read-only in a limited case</td>
<td>Export STEP or a kernel file written to the older version</td>
</tr>
<tr class="odd">
<td>Same kernel, different system (e.g. SolidWorks to NX through Parasolid)</td>
<td>Exact solid, no history</td>
<td>Send Parasolid written to the receiver’s version</td>
</tr>
<tr class="even">
<td>Different vendor read directly (Creo Unite, SolidWorks 3D Interconnect, other CAD connectors)</td>
<td>Exact geometry, sometimes assembly structure; history usually not transferred</td>
<td>Check which source releases the reader supports</td>
</tr>
<tr class="odd">
<td>Cloud system (Onshape, Fusion, 3DEXPERIENCE)</td>
<td>No file to open; export only</td>
<td>Export STEP on a schedule for archives</td>
</tr>
<tr class="even">
<td>Native file kept for 10 years or more</td>
<td>Reader software may no longer run</td>
<td>Archive STEP AP242 beside it (Section 10.1)</td>
</tr>
</tbody>
</table>

## 4. Geometric kernel formats

<p>A kernel format is a dump of the modelling kernel’s own data structure. It carries the exact B-rep with no translation step when written and read by the same kernel, which makes it the most reliable route for exact geometry between two systems that share a kernel. It carries no feature history.</p>

### 4.1 Parasolid (.x_t, .x_b)

<p>Parasolid, owned by Siemens Digital Industries Software, is used by more than 200 software vendors in over 350 applications, including NX, Solid Edge, SolidWorks, Onshape, ANSYS SpaceClaim and many CAM and CAE packages. Its transmit files come in text (.x_t, .xmt_txt) and binary (.x_b, .xmt_bin) forms. Siemens publishes the XT format reference, so the structure is documented even though the kernel is proprietary. Geometry is stored in metres with a session precision of 10⁻⁸ m; each file is stamped with the Parasolid version that wrote it, and newer readers read older files.</p>
<ul>
<li><strong>Merits:</strong> exact solids, sheets and wireframe in one file; usually lossless between Parasolid-based systems (no healing needed); compact binary option; documented format; ideal hand-off to CAM and meshing tools built on Parasolid.</li>
<li><strong>Demerits:</strong> no history, no PMI semantics, limited assembly structure (instances and transforms, little metadata); files from a newer Parasolid release may need to be written “down” to an older version for a supplier; going to a non-Parasolid system still needs translation, with the same tolerance issues as STEP.</li>
</ul>

### 4.2 ACIS (.sat, .sab)

<p>ACIS, developed by Spatial Corp. (a Dassault Systèmes company), stores models in Standard ACIS Text (.sat) or Standard ACIS Binary (.sab), with .asat/.asab variants carrying assemblies. SAT is human-readable and versioned; units are declared in the header rather than fixed.</p>
<ul>
<li><strong>Merits:</strong> exact B-rep in a long-established, readable text format; supported by many mid-range CAD, CAM and simulation tools and by AutoCAD’s 3D solids.</li>
<li><strong>Demerits:</strong> ShapeManager (Autodesk) and older ACIS forks have diverged, so “SAT” from one source may need healing in another; version mismatches are a common failure; no history or semantic PMI.</li>
</ul>

### 4.3 Other kernels

<ul>
<li><strong>Open CASCADE Technology (.brep):</strong> the open-source kernel behind FreeCAD, CadQuery, build123d and many research tools. Its .brep text format is documented and free to read and write. Its main weakness is geometric robustness on complex fillets and Booleans compared with Parasolid or ACIS, which affects any export from it.</li>
<li><strong>C3D (.c3d), SMLib and others:</strong> licensed to niche CAD and CAM tools; their own formats are rarely used for exchange.</li>
<li><strong>Granite (Creo), CGM (CATIA) and ShapeManager (Autodesk):</strong> the kernels behind those systems. Their internal formats are not offered as public exchange files (Inventor can export ShapeManager .smt), so exchange from these systems normally goes through STEP, IGES or a translator to Parasolid or ACIS.</li>
</ul>

## 5. Formats of open-source CAD software

<p>Open-source CAD files are readable by anyone because both the file layout and the code that writes it are public. That makes them attractive for long-term ownership of data, but none of them is read natively by commercial CAD, so exchange with industry still runs through STEP, STL or DXF.</p>

### 5.1 FreeCAD (.FCStd)

<p>An .FCStd file is a ZIP archive. Inside are Document.xml (the feature tree, object properties, expressions and spreadsheet cells), GuiDocument.xml (colours, visibility, camera), one Open CASCADE .brp file per evaluated shape, and a thumbnail. Unzipping the file exposes everything in plain text and documented BREP.</p>
<ul>
<li><strong>Merits:</strong> complete parametric model in an open, inspectable container; geometry cached as exact OCCT BREP, so a file can be read even without regenerating; easy to version in Git when unpacked; good STEP, IGES, STL, DXF and SVG import/export through OCCT.</li>
<li><strong>Demerits:</strong> the historic “topological naming problem” — features referencing faces by index broke when upstream geometry changed — was largely addressed in FreeCAD 1.0 (2024), but older files and workbenches still show it; files from one workbench may not open fully without that add-on installed; no commercial CAD reads .FCStd.</li>
</ul>
<div class="figrow one"><figure id="fig-3"><a class="zoom" href="img/cad-geometry-file-formats/fig3.png" target="_blank" rel="noopener"><img src="img/cad-geometry-file-formats/fig3.png" alt="The topological naming problem during construction" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 3.</b> The topological naming problem during construction<span class="credit">Illustration by the author</span></figcaption></figure></div>
<p>Figure 3 shows the problem in any history-based modeller, not only FreeCAD. A feature that refers to a face by its internal name breaks when an earlier edit renumbers the faces. Commercial systems reduce this with persistent naming. Good modelling practice helps too: sketch on datum planes and reference stable features rather than generated faces.</p>

### 5.2 OpenSCAD (.scad)

<p>An OpenSCAD model is a plain-text program: primitives (cube, cylinder, sphere, polyhedron), transforms and CSG Booleans, with variables, loops and modules. The file is the design; geometry is computed when the script runs and is exported as a mesh (STL, 3MF, OFF, AMF) or 2D (DXF, SVG).</p>
<ul>
<li><strong>Merits:</strong> the smallest and most transparent design file possible; fully parametric; diff-able and reviewable like source code; popular for 3D printing and configurable parts.</li>
<li><strong>Demerits:</strong> no B-rep — every curved surface becomes facets, so exports cannot feed CAM or exact measurement; fillets and drafts are awkward; outputs are meshes only, with no route to an exact STEP.</li>
</ul>

### 5.3 CadQuery and build123d (Python scripts)

<p>These libraries describe parts as Python code on top of Open CASCADE. The script is the source; outputs include STEP, OCCT BREP, STL, 3MF, DXF, SVG and glTF.</p>
<ul>
<li><strong>Merits:</strong> exact B-rep (unlike OpenSCAD) with code-level parametrics; scripts can be versioned, tested and generated automatically, which suits design automation and families of parts; STEP export is direct from OCCT.</li>
<li><strong>Demerits:</strong> the design exists only as code, so non-programmers cannot edit it; results depend on the library and OCCT version, so the environment must be pinned to reproduce a part years later.</li>
</ul>

### 5.4 SolveSpace (.slvs)

<p>A compact text file holding sketches, constraints and extrude/revolve groups, solved by SolveSpace’s own constraint solver and NURBS kernel. It exports STEP (as surfaces), STL, DXF and SVG.</p>
<ul>
<li><strong>Merits:</strong> tiny, readable parametric files; fast constraint solving; good for simple mechanisms and 2D layouts.</li>
<li><strong>Demerits:</strong> limited modelling operations; its own kernel is less robust on complex solids; STEP output is surfaces rather than validated solids, so downstream tools may need to sew them.</li>
</ul>

### 5.5 LibreCAD and QCAD (DXF)

<p>These 2D drafting tools use DXF as their native format. LibreCAD reads DWG through the open libdxfrw library but writes DXF.</p>
<ul>
<li><strong>Merits:</strong> no proprietary format at all; DXF opens almost everywhere, including laser, plasma and waterjet cutting software.</li>
<li><strong>Demerits:</strong> 2D only; DWG round-trips are not guaranteed; DXF from different tools varies in version and in how splines and blocks are written.</li>
</ul>

### 5.6 BRL-CAD (.g)

<p>BRL-CAD began at the US Army Ballistic Research Laboratory in 1979 and is one of the oldest open CAD systems still developed. Its .g database stores CSG primitives and Boolean trees, with region and material attributes, for ray-tracing, vulnerability and survivability analysis.</p>
<ul>
<li><strong>Merits:</strong> exact implicit CSG primitives; region and material data suited to ray-tracing analysis; open and well documented.</li>
<li><strong>Demerits:</strong> a different paradigm from feature-based CAD; exchange with mainstream CAD is limited (STEP import exists, export is mostly meshes).</li>
</ul>

## 6. Neutral exchange formats

<p>Neutral formats are published standards that any vendor may read and write. They exist precisely because native formats cannot be shared, and they are the backbone of supply-chain exchange and archiving. Their quality in practice depends less on the standard than on how well each CAD system’s translator implements it.</p>

### 6.1 IGES (.igs, .iges)

<p>The Initial Graphics Exchange Specification was created in 1979–80 by the US National Bureau of Standards with Boeing, General Electric and others, and became ANSI Y14.26M. The final version, 5.3, appeared in 1996 and the standard has not been developed since. Files are 80-column ASCII records in five sections (Start, Global, Directory Entry, Parameter Data, Terminate), with numbered entity types such as 128 (rational B-spline surface) and 144 (trimmed surface).</p>
<ul>
<li><strong>Merits:</strong> read by virtually every CAD, CAM and CAE package ever written, including very old ones; good for free-form surfaces and wireframe; plain text, so damaged files can sometimes be repaired by hand.</li>
<li><strong>Demerits:</strong> in practice a surface format — solid entities (186, the manifold solid B-rep) exist but are poorly supported, so solids arrive as loose trimmed surfaces that must be re-sewn; each vendor writes its own “flavour”; no assembly structure, PMI or metadata worth relying on; verbose files several times larger than STEP; frozen standard.</li>
</ul>

### 6.2 STEP (.stp, .step, .stpZ, .stpx)

<p>STEP, the Standard for the Exchange of Product model data, is ISO 10303, first published in 1994 and still actively developed. Data models are written in the EXPRESS language and grouped into Application Protocols (APs); the common file is the Part 21 clear-text encoding (.stp), with an XML form (Part 28) and compressed .stpZ also in use.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr class="header">
<th>AP</th>
<th>Scope</th>
<th>Status in practice</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>AP203</td>
<td>Configuration-controlled 3D design (aerospace origin): solids, surfaces, assembly, configuration data</td>
<td>Widely supported; superseded by AP242</td>
</tr>
<tr class="even">
<td>AP214</td>
<td>Automotive design: adds colours, layers, validation properties</td>
<td>Widely supported; superseded by AP242</td>
</tr>
<tr class="odd">
<td>AP242</td>
<td>Managed model-based 3D engineering: merges AP203 and AP214, adds semantic PMI, tessellated geometry, kinematics, composites, long-term archiving support</td>
<td>The current target for new work; editions 2014, 2020 and 2022, a fourth in final approval</td>
</tr>
<tr class="even">
<td>AP209</td>
<td>Analysis: FE models and results with geometry</td>
<td>Niche</td>
</tr>
<tr class="odd">
<td>AP238 (STEP-NC)</td>
<td>Machining process data instead of G-code</td>
<td>Research and pilots</td>
</tr>
<tr class="even">
<td>AP239 (PLCS)</td>
<td>Product life-cycle support data</td>
<td>Defence logistics</td>
</tr>
</tbody>
</table>
<ul>
<li><strong>Merits:</strong> an ISO standard with independent conformance testing through the CAx Implementor Forum (CAx-IF); exact B-rep solids with assembly structure, colours, layers and validation properties (volume, area, centroid) that let the receiver check the translation; AP242 carries semantic GD&amp;T usable by CAM and CMM; the basis of the aerospace long-term archiving standard EN/NAS 9300 (LOTAR); readable as text.</li>
<li><strong>Demerits:</strong> no feature history in mainstream use (parametric parts of the standard exist but are barely implemented), so the receiver gets a “dumb” solid; translator quality varies between vendors and between APs; semantic PMI support is uneven, and many exports still carry presentation-only PMI; files are large for big assemblies; the AP choice matters and users often do not know which one they exported.</li>
</ul>

### 6.3 JT (.jt)

<p>JT was developed by Engineering Animation Inc. and Hewlett-Packard in the 1990s, later owned by Siemens, and published as ISO 14306 in 2012 (revised 2017). A JT file holds multiple levels of detail of tessellated geometry, optional exact B-rep (Parasolid XT-based or JT’s own), PMI and product structure, in a segmented, compressed binary that can be loaded partially.</p>
<ul>
<li><strong>Merits:</strong> very compact and fast for whole-vehicle or whole-aircraft visualisation; one file can serve viewing, digital mock-up, clash checking and, with B-rep included, exact measurement; ISO standard; strong in German automotive (VDA) and Siemens Teamcenter environments.</li>
<li><strong>Demerits:</strong> heavier implementation outside the Siemens ecosystem; exact B-rep is optional and often omitted, so a JT “model” may be mesh only; less suitable than STEP for CAM.</li>
</ul>

### 6.4 3D PDF (PRC and U3D)

<p>A PDF can embed 3D in two formats. U3D (ECMA-363) is mesh only. PRC (ISO 14739-1:2014) can hold exact B-rep, PMI and product structure with strong compression. The PDF opens in a free reader, with views, measurement and attached data.</p>
<ul>
<li><strong>Merits:</strong> the most accessible way to send a 3D model with PMI to a person who has no CAD (shop floor, purchasing, customer); supports technical data packages and PDF/E for engineering documents.</li>
<li><strong>Demerits:</strong> consumption is mainly visual — few CAD systems import PRC B-rep, and mesh-only U3D cannot be used downstream; 3D rendering depends on a capable viewer; authoring needs paid tools.</li>
</ul>

### 6.5 QIF (.qif)

<p>The Quality Information Framework, from the Dimensional Metrology Standards Consortium, became ANSI/DMSC QIF 3.0 in 2018 and ISO 23952 in 2020. It is an XML schema that links model geometry and semantic PMI to measurement plans, CMM programs, results and statistics.</p>
<ul>
<li><strong>Merits:</strong> designed for the inspection loop; full traceability from each characteristic on the model to its measured value; XML is open and validatable.</li>
<li><strong>Demerits:</strong> narrow scope (metrology, not design exchange); limited support in mainstream CAD export so far.</li>
</ul>

### 6.6 DXF and DWG (2D, with some 3D)

<p>DXF (Drawing Exchange Format) was published by Autodesk with AutoCAD in 1982 as a documented ASCII (or binary) mirror of the DWG database. DWG is AutoCAD’s proprietary binary; third-party access comes through the Open Design Alliance’s reverse-engineered libraries. Both can carry ACIS solids, but they are used overwhelmingly for 2D.</p>
<ul>
<li><strong>Merits:</strong> the universal language of 2D drawings, layouts and profiles for cutting machines; DXF is documented and text-based.</li>
<li><strong>Demerits:</strong> not a proper 3D exchange route; versioned by AutoCAD release, so older readers fail on newer files; splines, blocks, units and text fonts are interpreted differently by different readers; DWG is proprietary.</li>
</ul>

## 7. Tessellated, mesh and visualisation formats

<p>Mesh formats store triangles (sometimes quads or polygons), not surfaces. They are the end of the line for exact geometry: once a model is tessellated, the true radius, the tangent edge and the face identity are gone, and reverse engineering is the only way back. Their strength is simplicity and speed, which is why additive manufacturing, rendering, AR/VR and the web run on them.</p>
<p>The chord tolerance chosen at export decides both accuracy and size. For a circle of radius r approximated by chords with maximum deviation (sagitta) s, the angle per chord and the number of segments are:</p>
<p><p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>θ</mi><mo>=</mo><mn>2</mn><msup><mo>cos</mo><mrow><mo>−</mo><mn>1</mn></mrow></msup><mrow><mo stretchy="true" form="prefix">(</mo><mn>1</mn><mo>−</mo><mfrac><mi>s</mi><mi>r</mi></mfrac><mo stretchy="true" form="postfix">)</mo></mrow><mo>,</mo><mspace width="2.0em"></mspace><mi>n</mi><mo>=</mo><mrow><mo stretchy="true" form="prefix">⌈</mo><mfrac><mrow><mn>2</mn><mi>π</mi></mrow><mi>θ</mi></mfrac><mo stretchy="true" form="postfix">⌉</mo></mrow></mrow><annotation encoding="application/x-tex">
\theta = 2\cos^{-1}\left(1 - \frac{s}{r}\right), \qquad n = \left\lceil \frac{2\pi}{\theta} \right\rceil
</annotation></semantics></math></p></p>
<p>A 50 mm diameter bore exported at s = 0.01 mm needs about 112 segments around its circumference; tightening to s = 0.001 mm needs about 352. Since triangle count rises in both directions on a surface, file size grows roughly in inverse proportion to the tolerance.</p>
<div class="figrow one"><figure id="fig-4"><a class="zoom" href="img/cad-geometry-file-formats/fig4.png" target="_blank" rel="noopener"><img src="img/cad-geometry-file-formats/fig4.png" alt="Chord tolerance and faceting of a curved surface" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 4.</b> Chord tolerance and faceting of a curved surface<span class="credit">Illustration by the author</span></figcaption></figure></div>
<p>In Figure 4, s is the largest gap between each facet and the true surface (dashed red). Halving s adds facets on every curved face, which is why one global tolerance setting can change a mesh file from kilobytes to hundreds of megabytes.</p>

### 7.1 STL (.stl)

<p>STL was defined in 1987 by 3D Systems for its stereolithography machines. Each facet is a normal plus three vertices; the binary form is an 80-byte header, a 4-byte triangle count and 50 bytes per triangle, so a file of N triangles is 84 + 50N bytes (one million triangles is about 50 MB).</p>
<ul>
<li><strong>Merits:</strong> accepted by every slicer, mesh tool and 3D printer; trivial to write and parse; binary form is compact enough for most printed parts.</li>
<li><strong>Demerits:</strong> no units (millimetres versus inches is guessed by the reader), no standard colour, material or assembly; vertices are repeated for every triangle, so connectivity must be rebuilt and small gaps or flipped normals make non-manifold, unprintable meshes; no exact geometry.</li>
</ul>

### 7.2 OBJ (.obj + .mtl)

<p>Wavefront’s OBJ is a text format with a shared vertex list, faces that index it, normals and texture coordinates, and materials in a companion .mtl file. The specification also allows free-form curves and surfaces, but almost no software uses them.</p>
<ul>
<li><strong>Merits:</strong> human-readable; shared vertices keep topology; universal in rendering, scanning and graphics tools.</li>
<li><strong>Demerits:</strong> no units or scene hierarchy; large as text; the .mtl and texture files are easily separated from the .obj; no engineering metadata.</li>
</ul>

### 7.3 PLY (.ply)

<p>The Polygon File Format from Stanford (1994) stores vertices and faces with arbitrary per-element properties — colour, confidence, normals, intensity.</p>
<ul>
<li><strong>Merits:</strong> the usual output of 3D scanners and photogrammetry; flexible properties; ASCII or binary.</li>
<li><strong>Demerits:</strong> properties are not standardised between tools; mesh only; no units or assembly.</li>
</ul>

### 7.4 3MF (.3mf)

<p>The 3D Manufacturing Format was launched by the 3MF Consortium (founded by Microsoft with industry partners) in 2015 as a modern replacement for STL. It is a ZIP package of XML with indexed meshes, explicit units, multiple objects and their placement on the build plate, colours, materials and extensions for beam lattices, slices and production metadata.</p>
<ul>
<li><strong>Merits:</strong> unambiguous units and watertight indexed meshes; one file can carry a whole print job with settings; extensible; strong adoption in slicers and in CAD exports for additive manufacturing.</li>
<li><strong>Demerits:</strong> still a mesh, not exact geometry; extension support differs between slicers; older machines and service bureaus may still ask for STL.</li>
</ul>

### 7.5 AMF (.amf)

<p>The Additive Manufacturing File format (ISO/ASTM 52915) is XML with curved triangles, graded materials, lattices and colour.</p>
<ul>
<li><strong>Merits:</strong> technically richer than STL, including curved triangles that reduce faceting.</li>
<li><strong>Demerits:</strong> very low adoption; effectively overtaken by 3MF.</li>
</ul>

### 7.6 glTF (.gltf, .glb)

<p>glTF 2.0 from the Khronos Group (2017, published as ISO/IEC 12113 in 2022) is a JSON scene description with binary buffers, physically based materials, animation and a single-file .glb form, designed for fast loading in real-time engines and web browsers.</p>
<ul>
<li><strong>Merits:</strong> the de facto format for web and AR viewing of products; compact with mesh compression extensions; open royalty-free standard.</li>
<li><strong>Demerits:</strong> visual only; no exact geometry, tolerances or engineering units beyond metres by convention.</li>
</ul>

### 7.7 USD, FBX and X3D

<ul>
<li><strong>USD (.usd, .usda, .usdc, .usdz):</strong> Pixar’s Universal Scene Description, open-sourced in 2016 and now steered by the Alliance for OpenUSD (formed 2023 by Pixar, Adobe, Apple, Autodesk and NVIDIA). Layered composition lets many teams contribute to one large scene; it is becoming the base of industrial digital twins. Merit: scale and collaboration. Demerit: no exact B-rep yet; CAD-to-USD conversion is still tessellation.</li>
<li><strong>FBX:</strong> Autodesk’s proprietary animation and scene format; widely supported in games and visualisation but undocumented and unsuited to engineering.</li>
<li><strong>VRML / X3D:</strong> the ISO web-3D standards of the 1990s and 2000s (X3D is ISO/IEC 19775). Still found in older viewers and some scientific use; largely replaced by glTF for the web.</li>
</ul>

### 7.8 Point-cloud formats for scanning and reverse engineering

<p>A 3D scanner or laser tracker produces points, not surfaces. The points are the raw material for inspection against CAD and for reverse engineering (Appendix A.3).</p>
<ul>
<li><strong>E57 (.e57):</strong> an ASTM standard (E2807) for 3D imaging data from laser scanners, holding points, intensities, colours, images and scanner poses in one file. The usual neutral format for terrestrial laser scans.</li>
<li><strong>LAS / LAZ (.las, .laz):</strong> the ASPRS format for airborne and mobile LiDAR; LAZ is its compressed form. Common in surveying and plant scanning.</li>
<li><strong>PLY, XYZ, PTS (text or binary point lists):</strong> simple and widely read, but with little or no metadata about units, scanner position or accuracy.</li>
<li><strong>PCD (.pcd):</strong> the format of the open-source Point Cloud Library, used in robotics and research.</li>
</ul>
<p><strong>Merits:</strong> E57 and LAS keep the scanner metadata needed to judge accuracy and to register several scans together. <strong>Demerits:</strong> point clouds are large (millions to billions of points), carry no surfaces or design intent, and must be meshed and then fitted with surfaces before CAD can use them.</p>

## 8. Side-by-side comparison

<p>Only native files keep design history; STEP AP242 is the richest open format; Parasolid is the most reliable exact route between systems sharing that kernel; meshes are the most portable and the least exact.</p>
<table>
<colgroup>
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
</colgroup>
<thead>
<tr class="header">
<th>Format</th>
<th>Exact B-rep</th>
<th>Feature history</th>
<th>Assembly</th>
<th>Semantic PMI</th>
<th>Openness</th>
<th>Relative size</th>
<th>Best use</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Native (SolidWorks, Creo, CATIA, NX …)</td>
<td>Yes</td>
<td>Yes</td>
<td>Full</td>
<td>Yes</td>
<td>Proprietary, undocumented</td>
<td>Medium to large</td>
<td>Ongoing design work in the same system</td>
</tr>
<tr class="even">
<td>Parasolid .x_t / .x_b</td>
<td>Yes</td>
<td>No</td>
<td>Basic</td>
<td>No</td>
<td>Proprietary kernel, documented format</td>
<td>Small</td>
<td>Exact exchange among Parasolid systems; CAM, CAE</td>
</tr>
<tr class="odd">
<td>ACIS .sat / .sab</td>
<td>Yes</td>
<td>No</td>
<td>Basic (.asat)</td>
<td>No</td>
<td>Proprietary kernel, readable format</td>
<td>Small</td>
<td>Exact exchange among ACIS systems</td>
</tr>
<tr class="even">
<td>FreeCAD .FCStd</td>
<td>Yes (OCCT)</td>
<td>Yes</td>
<td>Yes</td>
<td>Limited</td>
<td>Open</td>
<td>Small to medium</td>
<td>Open-source design work; data ownership</td>
</tr>
<tr class="odd">
<td>OpenSCAD .scad</td>
<td>No (CSG to mesh)</td>
<td>Yes (script)</td>
<td>Modules</td>
<td>No</td>
<td>Open</td>
<td>Tiny</td>
<td>Parametric printed parts</td>
</tr>
<tr class="even">
<td>CadQuery / build123d (.py)</td>
<td>Yes (OCCT)</td>
<td>Yes (script)</td>
<td>Yes</td>
<td>No</td>
<td>Open</td>
<td>Tiny</td>
<td>Design automation</td>
</tr>
<tr class="odd">
<td>IGES</td>
<td>Surfaces (solids poorly)</td>
<td>No</td>
<td>No</td>
<td>No</td>
<td>Open, frozen 1996</td>
<td>Large</td>
<td>Legacy systems; free-form surfaces</td>
</tr>
<tr class="even">
<td>STEP AP203 / AP214</td>
<td>Yes</td>
<td>No</td>
<td>Yes</td>
<td>Presentation only</td>
<td>ISO open</td>
<td>Medium</td>
<td>General supply-chain exchange</td>
</tr>
<tr class="odd">
<td>STEP AP242</td>
<td>Yes, plus mesh</td>
<td>No</td>
<td>Yes</td>
<td>Yes</td>
<td>ISO open</td>
<td>Medium</td>
<td>Model-based definition; archiving (LOTAR)</td>
</tr>
<tr class="even">
<td>JT</td>
<td>Optional</td>
<td>No</td>
<td>Yes</td>
<td>Yes</td>
<td>ISO open</td>
<td>Very small</td>
<td>Visualisation and digital mock-up</td>
</tr>
<tr class="odd">
<td>3D PDF (PRC)</td>
<td>Optional</td>
<td>No</td>
<td>Yes</td>
<td>Yes</td>
<td>ISO open</td>
<td>Small</td>
<td>Sharing with non-CAD users</td>
</tr>
<tr class="even">
<td>QIF</td>
<td>Yes (subset)</td>
<td>No</td>
<td>Limited</td>
<td>Yes</td>
<td>ISO open</td>
<td>Medium</td>
<td>Metrology and inspection</td>
</tr>
<tr class="odd">
<td>DXF / DWG</td>
<td>2D (ACIS 3D possible)</td>
<td>No</td>
<td>Blocks</td>
<td>Drawing only</td>
<td>DXF documented, DWG proprietary</td>
<td>Small</td>
<td>2D drawings and cutting profiles</td>
</tr>
<tr class="even">
<td>STL</td>
<td>No</td>
<td>No</td>
<td>No</td>
<td>No</td>
<td>Open (de facto)</td>
<td>Large at fine tolerance</td>
<td>3D printing (legacy)</td>
</tr>
<tr class="odd">
<td>3MF</td>
<td>No</td>
<td>No</td>
<td>Build plate</td>
<td>No</td>
<td>Open</td>
<td>Small (compressed)</td>
<td>3D printing (modern)</td>
</tr>
<tr class="even">
<td>OBJ / PLY</td>
<td>No</td>
<td>No</td>
<td>No</td>
<td>No</td>
<td>Open</td>
<td>Large</td>
<td>Rendering; scan data</td>
</tr>
<tr class="odd">
<td>glTF / USD</td>
<td>No</td>
<td>No</td>
<td>Scene graph</td>
<td>No</td>
<td>Open</td>
<td>Small (glTF) to large (USD)</td>
<td>Web, AR/VR, digital twins</td>
</tr>
</tbody>
</table>

## 9. Translation pitfalls and data quality

<p>Most exchange failures come from a handful of recurring causes. Knowing them lets the sender prevent them, rather than leaving the receiver to repair the model.</p>
<table>
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr class="header">
<th>Problem</th>
<th>Cause</th>
<th>Symptom at the receiver</th>
<th>Prevention</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Open shells, missing faces</td>
<td>Tolerance mismatch between kernels; IGES surfaces not sewn</td>
<td>Solid imports as surfaces; Booleans fail</td>
<td>Use STEP or kernel format instead of IGES; set export tolerance to match the receiver; check with validation properties</td>
</tr>
<tr class="even">
<td>Scale errors</td>
<td>Unitless STL; wrong unit flag in DXF or IGES</td>
<td>Part 25.4 times too big or small</td>
<td>Use 3MF or STEP, which carry units; state units in the transmittal</td>
</tr>
<tr class="odd">
<td>Sliver faces and tiny edges</td>
<td>Fillets meeting at tangents; translator splitting periodic surfaces</td>
<td>Meshing failures; CAM gouges</td>
<td>Run a geometry check (“model quality”) before export; remove sliver features at the source</td>
</tr>
<tr class="even">
<td>Lost PMI</td>
<td>Export to AP203/AP214 or IGES; presentation-only PMI</td>
<td>Drawings needed again; CMM programs written by hand</td>
<td>Export AP242 with semantic PMI; verify with a STEP viewer that shows PMI semantics</td>
</tr>
<tr class="odd">
<td>Broken assemblies</td>
<td>Native references by path; assembly exported as separate parts</td>
<td>Parts at the origin; missing components</td>
<td>Single-file STEP assembly; Pack and Go or PDM packages for native exchange</td>
</tr>
<tr class="even">
<td>Wrong version</td>
<td>Native or kernel file newer than the receiver’s software</td>
<td>File will not open</td>
<td>Agree release in advance; write Parasolid or ACIS to an older version; use STEP</td>
</tr>
<tr class="odd">
<td>Coarse meshes</td>
<td>Default chord tolerance</td>
<td>Visible faceting on prints; cylinders out of round</td>
<td>Set chord and angle tolerance explicitly; prefer 3MF</td>
</tr>
<tr class="even">
<td>Name and character problems</td>
<td>Spaces, non-ASCII or long file names</td>
<td>Translation or PDM errors</td>
<td>Agree a naming convention</td>
</tr>
</tbody>
</table>
<div class="figrow one"><figure id="fig-5"><a class="zoom" href="img/cad-geometry-file-formats/fig5.png" target="_blank" rel="noopener"><img src="img/cad-geometry-file-formats/fig5.png" alt="Four common defects seen after translation" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 5.</b> Four common defects seen after translation<span class="credit">Illustration by the author</span></figcaption></figure></div>
<p>Figure 5 sketches four rows of the table above, with the faulty geometry in red. Open shells and sliver faces come from exact-geometry exchange (IGES, STEP). Broken meshes and unit errors are typical of STL.</p>
<p>STEP and JT both support <strong>geometric validation properties</strong>: the sender writes the volume, surface area and centroid of each solid into the file, and the receiving system compares them with its own computed values. A difference beyond a set threshold flags a faulty translation automatically. Enabling these properties at export costs nothing and is the single most useful check in a supply chain.</p>
<p>When a model must be re-used downstream, a second step is <strong>healing</strong>: sewing surfaces into solids, merging duplicate edges, removing slivers. Tools such as CADfix, the healing functions in the major CAD systems and Open CASCADE’s ShapeFix do this, but every healing step changes the geometry slightly and should be checked against the validation properties.</p>

## 10. Choosing a format and archiving for the long term

<p>The right format is set by what the receiver must do with the model. A practical rule is to send the least information that still lets them do it, in the most open format that carries it.</p>
<table>
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr class="header">
<th>Use case</th>
<th>First choice</th>
<th>Fallback</th>
<th>Avoid</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Continue design in the same CAD system and release</td>
<td>Native (with PDM package)</td>
<td>—</td>
<td>Neutral formats (history lost)</td>
</tr>
<tr class="even">
<td>Exact model to a supplier on a different CAD system</td>
<td>STEP AP242 (or AP214) with validation properties</td>
<td>Parasolid or ACIS if kernels match</td>
<td>IGES for solids</td>
</tr>
<tr class="odd">
<td>CAM programming</td>
<td>Parasolid (if the CAM is Parasolid-based) or STEP</td>
<td>ACIS</td>
<td>STL, OBJ</td>
</tr>
<tr class="even">
<td>FE meshing in CAE</td>
<td>Parasolid or STEP, defeatured</td>
<td>Native via CAE connector</td>
<td>Coarse meshes</td>
</tr>
<tr class="odd">
<td>CMM and inspection planning</td>
<td>STEP AP242 with semantic PMI, or QIF</td>
<td>Native with PMI</td>
<td>IGES; STEP without PMI</td>
</tr>
<tr class="even">
<td>Design review by non-CAD users</td>
<td>3D PDF (PRC) or JT</td>
<td>glTF in a web viewer</td>
<td>Native (needs licences)</td>
</tr>
<tr class="odd">
<td>3D printing</td>
<td>3MF</td>
<td>Binary STL at a stated tolerance</td>
<td>Coarse default STL</td>
</tr>
<tr class="even">
<td>Laser, plasma or waterjet profiles</td>
<td>DXF (agreed version)</td>
<td>—</td>
<td>3D formats</td>
</tr>
<tr class="odd">
<td>Web, AR and marketing</td>
<td>glTF / GLB</td>
<td>USDZ for Apple devices</td>
<td>STEP (too heavy for viewers)</td>
</tr>
<tr class="even">
<td>Legacy system with no STEP</td>
<td>IGES</td>
<td>—</td>
<td>—</td>
</tr>
</tbody>
</table>

### 10.1 Long-term archiving

<p>Products such as aircraft, defence vehicles, power plants and railway rolling stock stay in service for 30 to 50 years, far longer than any CAD release. A native file archived today will very likely be unreadable without a working copy of today’s software and operating system. Aerospace addressed this in the LOTAR project (Long Term Archiving and Retrieval), published as EN 9300 / NAS 9300, which builds on the ISO 14721 OAIS reference model and specifies STEP (AP242, earlier AP203/AP214) as the archive format, with validation properties checked at ingest and at retrieval.</p>
<p>A sound archive package for each released item contains:</p>
<ol type="1">
<li>The native files, for as long as the software is supported.</li>
<li>A STEP AP242 file with exact geometry, assembly structure, semantic PMI and validation properties — the record of authority.</li>
<li>A PDF (preferably PDF/A or PDF/E) of the drawings, or of the model-based definition views.</li>
<li>A lightweight visual format (JT or 3D PDF) for quick look-up.</li>
<li>Metadata: part number, revision, units, CAD release, kernel version, export settings and a checksum for every file.</li>
</ol>
<p>The archive should be re-validated and, when needed, migrated on a set cycle (every few years), rather than discovered to be unreadable on the day a repair needs it.</p>

## 11. Worked examples: models for FEM, CFD and CEM analysis

<p>Analysis needs a different model from manufacturing. The design model is detailed for making the part; the analysis model is simplified until it holds only what affects the physics being solved. The format question therefore has two halves: what goes into the pre-processor (exact geometry, so that it can be simplified and meshed cleanly), and what comes out of it (a mesh and solver deck, which follow formats of their own).</p>
<table>
<colgroup>
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
</colgroup>
<thead>
<tr class="header">
<th>Analysis</th>
<th>Geometry the solver needs</th>
<th>Preferred input</th>
<th>Mesh / solver formats</th>
<th>Result formats</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>FEM, structural and thermal</td>
<td>Solid, mid-surface or beam line model, defeatured</td>
<td>Native via CAD connector, Parasolid, STEP</td>
<td>Nastran bulk data (.bdf, .nas, .dat), Abaqus and CalculiX .inp, ANSYS .cdb, LS-DYNA .k, Gmsh .msh, I-DEAS .unv</td>
<td>Nastran .op2, Abaqus .odb, ANSYS .rst, Exodus II, VTK/VTU, MED</td>
</tr>
<tr class="even">
<td>CFD</td>
<td>Watertight fluid volume with named boundaries</td>
<td>Parasolid, STEP; STL/OBJ for some meshers; IGES for aerospace surfaces</td>
<td>Fluent .msh/.cas, OpenFOAM polyMesh, CGNS, Plot3D, Cart3D .tri</td>
<td>CGNS, Fluent .dat, EnSight, VTK</td>
</tr>
<tr class="odd">
<td>CEM</td>
<td>Conducting surfaces and dielectric volumes, detail scaled to wavelength</td>
<td>STEP, ACIS, Parasolid; ECAD formats for boards</td>
<td>Solver-native projects; Nastran or STL triangles for some solvers</td>
<td>Solver-native; Touchstone (.sNp) for S-parameters</td>
</tr>
</tbody>
</table>

### 11.1 FEM: a cast gearbox housing for modal analysis

<p>Take a cast aluminium gearbox housing designed in Creo, to be checked for natural frequencies against the gear-mesh and shaft excitation orders.</p>
<ol type="1">
<li><strong>Export.</strong> Send the housing as Parasolid or STEP AP242 (or read it through the solver’s CAD connector). A native connector, as in ANSYS Workbench, keeps a live link, so design changes and parameter sweeps flow into the analysis without re-export. A neutral file freezes the geometry at that revision.</li>
<li><strong>Defeature.</strong> Remove cosmetic threads, embossed part numbers, small fillets and chamfers below the target element size, and draft faces that create sliver elements. Keep bolt holes at the mounting pads because they define the boundary conditions. Every removed feature is a small, deliberate change to stiffness and mass; record it.</li>
<li><strong>Idealise.</strong> Thin ribs may stay solid; a sheet-metal cover is better as a mid-surface shell with a thickness property; a welded support frame is better as beams along centrelines. Mid-surfaces and centrelines are new geometry created for analysis; they do not exist in the CAD file.</li>
<li><strong>Mesh and solve.</strong> Ten-node tetrahedra on the housing, rigid or distributing elements (RBE2/RBE3 in Nastran) at bearing seats to carry shaft masses, then a normal-modes solution (Nastran SOL 103 or equivalent).</li>
<li><strong>Exchange the analysis model.</strong> The Nastran bulk data file is the closest thing to a neutral FE format: almost every pre-processor and solver reads it. Abaqus .inp is the second common route; CalculiX reads a near-identical syntax, which makes it a useful open-source check.</li>
</ol>
<p><strong>What goes wrong:</strong> sliver faces from a poor STEP translation produce distorted elements; a STL exported “for convenience” cannot be meshed into good tetrahedra without remeshing; units are lost when an FE deck written in millimetre–tonne–second is read as metre–kilogram–second. STEP AP209 can carry FE models with their geometry, but it is rarely used in practice.</p>

### 11.2 CFD: internal flow and external aerodynamics

<p><strong>Internal flow — a cooling duct or an oil passage.</strong> CFD needs the fluid, not the solid. The pre-processor extracts the cavity (a “volume extract” or “negative” of the part) and caps inlets and outlets. That only works if the solid is watertight: a 0.01 mm gap left by translation becomes a leak that floods the domain into the outside world. Export Parasolid or STEP rather than IGES, and check with the mesher’s leak-detection tool before meshing. Each boundary (inlet, outlet, wall, interface) must be named; STEP can carry face or body names, but STL loses them unless each patch is written as a separate named solid, which is how OpenFOAM’s snappyHexMesh expects it.</p>
<div class="figrow one"><figure id="fig-6"><a class="zoom" href="img/cad-geometry-file-formats/fig6.png" target="_blank" rel="noopener"><img src="img/cad-geometry-file-formats/fig6.png" alt="A leak in an internal-flow CFD domain" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 6.</b> A leak in an internal-flow CFD domain<span class="credit">Illustration by the author</span></figcaption></figure></div>
<p>Figure 6: when the walls are closed, the extracted fluid volume is the duct cavity alone. A single gap in a wall connects the cavity to the outside, so the mesher fills the whole bounding box, or stops with a leak error. Most CFD pre-processors have a leak-detection tool that points to the gap.</p>
<p><strong>External aerodynamics — a wing–body configuration.</strong> Here the deliverable is the outer mould line (OML): smooth lofted surfaces of fuselage, wing, tail and nacelles. Aerospace practice still uses IGES heavily for OML surfaces because many structured-grid tools were built around it, though STEP is the better choice where supported. Conceptual geometry often comes from NASA’s open-source OpenVSP (.vsp3), which exports STEP, IGES, STL, Cart3D .tri and Plot3D directly to the meshers. Surface continuity matters: a tangency break between wing and fairing patches shows up as a spurious pressure spike.</p>
<p><strong>Mesh and result formats.</strong> CGNS (CFD General Notation System), developed with NASA and adopted as an AIAA recommended practice, is the main open standard for CFD meshes and solutions; it is HDF5-based and handles structured and unstructured grids. Plot3D remains common for structured multi-block grids. Fluent, STAR-CCM+ and OpenFOAM each have native formats, and EnSight and VTK are the usual post-processing exchange.</p>

### 11.3 CEM: antennas, radar cross-section and EMC

<p>In computational electromagnetics the wavelength decides how much geometry matters. A common meshing rule is an element edge of about one-tenth of the wavelength or smaller:</p>
<p><p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi><mo>=</mo><mfrac><mi>c</mi><mi>f</mi></mfrac><mo>,</mo><mspace width="2.0em"></mspace><mi>h</mi><mo>≤</mo><mfrac><mi>λ</mi><mn>10</mn></mfrac></mrow><annotation encoding="application/x-tex">
\lambda = \frac{c}{f}, \qquad h \le \frac{\lambda}{10}
</annotation></semantics></math></p></p>
<p>At 100 MHz, λ = 3 m, so a 5 mm bolt head is irrelevant and an airframe can be reduced to its main surfaces. At 10 GHz, λ = 30 mm and h ≤ 3 mm, so gaps, steps, panel joints and antenna apertures all affect the result.</p>
<p><strong>Example — antenna placement on an airframe or vehicle.</strong> The analyst needs the conducting outer skin, the antenna and its ground plane, and nearby structures, not the interior. Export the OML as STEP or as the solver kernel’s own format (several leading CEM tools are built on ACIS or Parasolid, so SAT or .x_t often imports cleanest). Keep each material as a separate, named body, because conductivity and permittivity are assigned per body and STEP carries no material physics.</p>
<p><strong>Example — radar cross-section (RCS).</strong> RCS is very sensitive to surface shape. Exporting an already-faceted STL introduces facet edges that scatter like real edges; exact NURBS surfaces should go to the solver, which meshes them at the frequency-appropriate size. Method-of-moments solvers mesh surfaces with triangles; finite-element solvers mesh volumes; asymptotic methods (physical optics) can work on large faceted surfaces, where STL or Nastran triangle meshes are accepted.</p>
<p><strong>Example — EMC of an electronics enclosure.</strong> The board comes from ECAD, not MCAD. Board data moves in Gerber, ODB++ or IPC-2581; board outlines and component placement move between ECAD and MCAD through IDX (the ProSTEP iViP EDMD standard, successor to the older IDF); and the board’s 3D body goes to MCAD as STEP. The CEM model then combines the enclosure from STEP with the board layout, often simplified to its ground planes, apertures and cables.</p>

## 12. Worked examples: mechanical and aircraft assemblies

<p>Assemblies add three problems that single parts do not have: references between files, relationships between parts (mates, constraints, kinematics), and scale. The format chosen decides which of these survive.</p>
<table>
<colgroup>
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
</colgroup>
<thead>
<tr class="header">
<th>Assembly content</th>
<th>Native</th>
<th>STEP AP242</th>
<th>JT / 3DXML</th>
<th>STL / 3MF</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Product structure (tree, part numbers, instances)</td>
<td>Yes</td>
<td>Yes</td>
<td>Yes</td>
<td>No (flattened)</td>
</tr>
<tr class="even">
<td>Placement of each instance</td>
<td>Yes</td>
<td>Yes</td>
<td>Yes</td>
<td>Baked into the mesh</td>
</tr>
<tr class="odd">
<td>Mates and constraints</td>
<td>Yes</td>
<td>No (kinematics defined but rarely implemented)</td>
<td>No</td>
<td>No</td>
</tr>
<tr class="even">
<td>Exact part geometry</td>
<td>Yes</td>
<td>Yes</td>
<td>Optional</td>
<td>No</td>
</tr>
<tr class="odd">
<td>Configurations / variants</td>
<td>Yes</td>
<td>One per export</td>
<td>One per export</td>
<td>One per export</td>
</tr>
<tr class="even">
<td>Purchased-part metadata</td>
<td>Yes</td>
<td>Partly (properties)</td>
<td>Partly</td>
<td>No</td>
</tr>
</tbody>
</table>

### 12.1 A mechanical assembly: a two-stage gearbox

<p>Consider a gearbox made of a cast housing and covers, two shafts with spur gears, rolling bearings, seals, dowels and some hundred fasteners. The parts come from three sources: in-house design, catalogue parts and supplier models.</p>
<ul>
<li><strong>Within the design team</strong> the native assembly is the master. Because a native assembly only references its part files by path, it must travel as a package (SolidWorks Pack and Go, Creo backup, NX clone, or a PDM check-out), never as loose files copied from a folder.</li>
<li><strong>To a supplier on another CAD system</strong> the assembly goes as STEP AP242. The single-file form is simplest to handle; the multi-file form with external references suits large assemblies and partial updates. Placement, part numbers and colours arrive intact; mates do not, so the receiver gets each part fixed in position and must re-apply mates if they need motion. STEP instancing keeps the hundred identical bolts as one definition placed a hundred times; a format that flattens instances, such as STL, multiplies file size accordingly.</li>
<li><strong>Purchased parts</strong> — bearings, seals, fasteners, couplings — usually come from the manufacturer’s website or a catalogue portal as STEP, Parasolid or native files. They are often simplified (a bearing as a solid ring without rolling elements, a bolt without threads). That is fine for packaging and mass, but not for analysis of the bearing itself.</li>
<li><strong>Gears</strong> need care. CAD tooth flanks are often approximations: simplified teeth, or involutes converted to NURBS on export. For tooth contact analysis or for manufacture, the flank should be regenerated from the gear data (module, number of teeth, pressure angle, profile shift, modifications) rather than trusted from a translated file.</li>
<li><strong>Protecting design know-how.</strong> A customer who needs to fit the gearbox into a vehicle needs the envelope, the mounting interface and the shaft ends, not the internal gear design. A simplified envelope model (Creo shrinkwrap, NX wrap assembly, SolidWorks Defeature) exported as STEP or JT keeps the interfaces exact and removes the internals.</li>
<li><strong>Variants</strong> (ratios, mounting arrangements) exist as configurations or family tables in native files; each variant becomes a separate neutral export with its own part number.</li>
</ul>

### 12.2 An aircraft assembly

<p>A transport aircraft has parts in the millions when fasteners are counted, is designed across many sites and companies, and must remain supportable for decades. At this scale the format question becomes one of data management.</p>
<ul>
<li><strong>The master is the PLM database, not a file.</strong> The product structure lives in PLM (ENOVIA/3DEXPERIENCE, Teamcenter, Windchill) with configuration management and effectivity, which records which part version applies to which aircraft serial number. CAD geometry is attached to that structure; files are generated from it.</li>
<li><strong>Different CAD systems across the supply chain.</strong> Airframe OEMs largely use CATIA or NX, while engine, landing-gear and systems suppliers each use their own tools. Geometry crosses company boundaries as STEP AP242 (with PMI where required) or JT, under formal data-exchange agreements that fix the format, application protocol, units, tolerances and validation properties.</li>
<li><strong>Interfaces before detail.</strong> Early in a programme suppliers receive space-allocation models and interface control models: envelopes, attachment points and keep-out zones. Detailed models are exchanged later, and only for the interface region.</li>
<li><strong>Digital mock-up (DMU).</strong> Clash, clearance and assembly-sequence checks on a whole aircraft are not practical with exact B-rep. DMU runs on lightweight tessellated formats (JT, 3DXML, CATIA CGR), loading exact geometry only for the zone under study.</li>
<li><strong>Fasteners as data, not solids.</strong> Modelling every rivet as a solid would overwhelm the model. Fasteners are usually defined as points with an axis, grip length, diameter and part number, generated in bulk along joints, and passed to drilling and riveting machines as data. Later editions of STEP AP242 add structures for such assembly-joint information.</li>
<li><strong>Composite structures.</strong> A composite skin is defined by ply boundaries, fibre orientations and stacking sequence, not just by its final shape. AP242 includes a composite-design representation, and the ply data drives automated cutters and laser ply projectors on the shop floor.</li>
<li><strong>Wiring harnesses.</strong> Harness routes are modelled in 3D and flattened to 2D formboards for manufacture. The lesson here is well known: Airbus announced A380 delays in June 2005, June 2006 and October 2006, and the first delivery slipped to October 2007. The main cause was the wiring harnesses. Engineers in Germany and Spain had used CATIA V4 while those in France and the UK used V5, and harness designs built on the older data did not fit the aircraft as built. A shared format and a single source of truth matter more than any feature of an individual format.</li>
<li><strong>Model-based definition and inspection.</strong> Machined frames and fittings increasingly carry semantic PMI in the 3D model; CMM programs are generated from it, and results return through QIF.</li>
<li><strong>Archiving.</strong> Aircraft type certificates outlive several CAD generations, so released geometry is archived to EN/NAS 9300 (LOTAR) in STEP AP242 with validation properties, as described in Section 10.1.</li>
</ul>
<p>The same principles scale down. A test-rig assembly with a few hundred parts benefits from the same habits: one master structure, packaged native exchange inside the team, STEP AP242 with validation properties outside it, lightweight formats for reviews, and envelope models where design detail need not be shared.</p>

## 13. Trends and future directions

<ul>
<li><strong>Model-based definition (MBD) replacing drawings.</strong> As semantic PMI in STEP AP242, JT and QIF matures, the 3D model with its tolerances becomes the authority, and the 2D drawing becomes a derived view. Defence and aerospace primes increasingly ask suppliers for MBD packages.</li>
<li><strong>Cloud-native CAD without files.</strong> Onshape, Fusion and 3DEXPERIENCE store models as database objects with full version history. Files become an export event, which moves the archiving responsibility to scheduled neutral exports.</li>
<li><strong>Parametric exchange.</strong> The idea of passing editable features between systems has been studied for decades (ISO 10303-108 and -111 define parameters and construction history) but is barely implemented. Direct-editing tools, which modify imported solids without history, have reduced the pressure for it.</li>
<li><strong>Exchange of tessellated plus exact geometry in one file.</strong> STEP AP242 and JT already allow both, so a single file can serve a viewer quickly and a CAM system exactly.</li>
<li><strong>Implicit and lattice geometry.</strong> Generative design and additive manufacturing produce shapes that are awkward as B-rep and enormous as meshes. Field-based representations and the 3MF beam-lattice and volumetric extensions are early answers; no neutral standard for implicit models is widely used yet.</li>
<li><strong>USD and digital twins.</strong> OpenUSD is becoming the scene format for factory and product digital twins; the open question is how exact CAD geometry and PMI will be carried in it rather than converted to meshes.</li>
<li><strong>Open kernels and code-as-CAD.</strong> Open CASCADE-based tools (FreeCAD, CadQuery, build123d) give organisations a way to hold design data in open formats, and AI-assisted design tools are likely to favour script-based models that can be generated, versioned and checked like software.</li>
</ul>

## 14. Conclusion

<p>Geometry formats form a ladder of information. Native files sit at the top, holding design intent, but they are tied to one vendor and one release. Kernel formats such as Parasolid and ACIS hold exact solids and move cleanly between systems that share a kernel. STEP, and AP242 in particular, is the best open carrier of exact geometry, assemblies and semantic PMI, and is the accepted basis for long-term archives. JT and 3D PDF serve visualisation and non-CAD users; QIF serves inspection; DXF still rules 2D. Meshes — STL, 3MF, OBJ, glTF, USD — are the most portable and the least exact.</p>
<p>No format is best in general. A disciplined practice keeps the native file for design, issues STEP AP242 with validation properties for exchange and archiving, chooses a lightweight format for viewing, and sets mesh tolerances deliberately for printing and visualisation. With that discipline, most translation problems are prevented at the sender rather than repaired at the receiver.</p>

## Acknowledgement

<p>The author acknowledges the use of Claude (Anthropic), a large language model, in organising and drafting this article. All content has been reviewed by the author.</p>

## References

<p>Dates and facts of standards, formats and events were checked against these sources on 20 December 2026.</p>
<ol type="1">
<li>ISO 10303-21, <em>Industrial automation systems and integration — Product data representation and exchange — Part 21: Clear text encoding of the exchange structure</em>, ISO, Geneva.</li>
<li>ISO 10303-242:2022, <em>Application protocol: Managed model-based 3D engineering</em>, edition 3; earlier editions 2014 and 2020 (<a href="https://www.iso.org/standard/66654.html">ISO</a>; <a href="https://www.prostep.org/mediathek/fact-sheets/iso-10303-242">prostep ivip fact sheet</a>).</li>
<li>US Product Data Association, <em>Initial Graphics Exchange Specification (IGES) Version 5.3</em>, 1996; history in <a href="https://nvlpubs.nist.gov/nistpubs/sp958-lide/html/246-249.html">NIST SP 958, “Initial Graphics Exchange Specification”</a>.</li>
<li>ISO 14306:2017, <em>JT file format specification for 3D visualization</em>, edition 2; edition 1 2012 (<a href="https://www.iso.org/standard/62770.html">ISO</a>).</li>
<li>ISO 14739-1:2014, <em>3D use of Product Representation Compact (PRC) format — Part 1: PRC 10001</em> (<a href="https://www.iso.org/standard/54948.html">ISO</a>); ECMA-363, <em>Universal 3D File Format</em>, first edition 2005.</li>
<li>ISO 23952:2020, <em>Quality information framework (QIF)</em>, published from ANSI/DMSC QIF 3.0-2018 (<a href="https://www.iso.org/standard/77461.html">ISO</a>).</li>
<li>ISO/ASTM 52915, <em>Specification for additive manufacturing file format (AMF)</em>.</li>
<li>3MF Consortium, <em>3MF Core Specification</em> (<a href="https://3mf.io/">3mf.io</a>).</li>
<li>ISO/IEC 12113:2022, <em>Runtime 3D asset delivery format — Khronos glTF 2.0</em> (<a href="https://www.iso.org/standard/83990.html">ISO</a>; <a href="https://www.khronos.org/news/press/khronos-gltf-2.0-released-as-an-iso-iec-international-Standard">Khronos announcement</a>).</li>
<li>ISO/IEC 19775, <em>Extensible 3D (X3D)</em>.</li>
<li>Siemens Digital Industries Software, <em>Parasolid</em> and <em>Parasolid XT Format Reference</em> (<a href="https://plm.sw.siemens.com/en-US/plm-components/parasolid">Siemens</a>).</li>
<li>Autodesk, announcement of the ShapeManager kernel based on ACIS 7.0, November 2001 (<a href="https://investors.autodesk.com/node/8081">Autodesk</a>).</li>
<li>FreeCAD project, <em>FreeCAD version 1.0 released</em>, November 2024 (<a href="https://blog.freecad.org/2024/11/19/freecad-version-1-0-released/">FreeCAD blog</a>).</li>
<li>EN 9300 / NAS 9300 series, <em>LOTAR — Long Term Archiving and Retrieval of digital technical product documentation such as 3D, CAD and PDM data</em> (<a href="https://knowledge.bsigroup.com/products/aerospace-series-lotar-long-term-archiving-and-retrieval-of-digital-technical-product-documentation-such-as-3d-cad-and-pdm-data-requirements">BSI, EN 9300-002</a>).</li>
<li>ISO 14721, <em>Open archival information system (OAIS) — Reference model</em>.</li>
<li>S. B. Brunnermeier and S. A. Martin, <em>Interoperability Cost Analysis of the U.S. Automotive Supply Chain</em>, RTI for NIST, Planning Report 99-1, March 1999; journal version in <em>Supply Chain Management</em>, vol. 7, no. 2, 2002 (<a href="https://www.doi.org/10.1108/13598540210425821">doi:10.1108/13598540210425821</a>).</li>
<li>CAx Implementor Forum (CAx-IF), <em>Recommended Practices</em> for STEP AP242 (validation properties, PMI).</li>
<li>R. R. Lipman, <em>STEP File Analyzer and Viewer User Guide</em>, NIST AMS 200 series (<a href="https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer">NIST</a>).</li>
<li>CGNS Steering Committee, <em>CFD General Notation System</em>; AIAA Recommended Practice R-101A-2005 (<a href="https://cgns.github.io/CGNS_docs_current">CGNS documentation</a>).</li>
<li>prostep ivip, <em>ECAD/MCAD Collaboration</em> recommendation PSI 5 (IDX / EDMD) (<a href="https://blogs.sw.siemens.com/electronic-systems-design/2024/10/08/development-of-the-ecad-mcad-collaboration-idx-standard/">Siemens blog on IDX development</a>).</li>
<li>Alliance for OpenUSD, founding announcement, 1 August 2023 (<a href="https://www.linuxfoundation.org/press/announcing-alliance-for-open-usd-aousd">Linux Foundation</a>).</li>
<li>“Manufacturing Mayday”, <em>IEEE Spectrum</em>, on the A380 wiring delays (<a href="https://spectrum.ieee.org/aerospace/aviation/manufacturing-mayday">IEEE Spectrum</a>); Flight International, “The race to rewire the Airbus A380” (<a href="https://flightglobal.com/farnborough-first-news-the-race-to-rewire-the-airbus-a380/68529.article">Flightglobal</a>).</li>
<li>NASA, <em>OpenVSP</em> open-source parametric aircraft geometry tool (<a href="https://openvsp.org/">openvsp.org</a>).</li>
<li>CadQuery project, <em>CadQuery 2</em> documentation (<a href="https://cadquery.readthedocs.io/">cadquery.readthedocs.io</a>); Open Cascade, <em>Open CASCADE Technology</em> (<a href="https://dev.opencascade.org/">dev.opencascade.org</a>).</li>
</ol>

## Appendix A. File size, and the time and effort to rebuild a model after import

<p>The format chosen at export sets two costs at the receiving end: the size of what must be stored and moved, and the work needed to turn what arrives into a model that can be used and changed. The figures below are indicative ranges for planning. They depend strongly on the model, the exporting system and its settings, and should be replaced with measurements on the organisation’s own parts (see A.4).</p>

### A.1 What drives file size

<ul>
<li><strong>Exact formats (native, kernel, STEP, IGES)</strong> grow with the number of faces and the complexity of their surfaces, not with physical size. A plain block is a few kilobytes in any of them; a cast housing with hundreds of blended faces is several megabytes.</li>
<li><strong>Mesh formats</strong> grow with the number of triangles, which is set by the chord tolerance (Section 7, Figure 4) and by how much of the surface is curved.</li>
<li><strong>Overheads</strong> add to both: native files store previews, display meshes, history and configurations; text formats (STEP, IGES, ASCII STL, OBJ) spend bytes on digits and keywords; compressed containers (JT, 3MF, .stpZ, GLB) remove most of that.</li>
<li><strong>Assemblies</strong> grow with instancing. A format that stores one bolt once and places it 200 times (native, STEP, JT, USD) stays small; one that flattens every instance into the file (STL, OBJ) multiplies size by the instance count.</li>
</ul>

### A.2 Relative size of the same part in different formats

<p>For a mid-complexity machined or cast part, taking the binary Parasolid file as 1. These ranges are estimates; Appendix B measures real files against a different baseline, the Open CASCADE text BREP file, which is itself larger than a binary Parasolid file. Ratios in the two appendices are therefore not directly comparable, though the ranking of formats is.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr class="header">
<th>Format</th>
<th>Relative size (indicative)</th>
<th>Main reason</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Native part (SolidWorks, Creo, NX, CATIA)</td>
<td>2 to 10</td>
<td>History, previews, display data, configurations</td>
</tr>
<tr class="even">
<td>Parasolid binary (.x_b)</td>
<td>1</td>
<td>Compact binary B-rep</td>
</tr>
<tr class="odd">
<td>Parasolid text (.x_t)</td>
<td>1.5 to 2</td>
<td>Same data as text</td>
</tr>
<tr class="even">
<td>ACIS .sat</td>
<td>1.5 to 3</td>
<td>Text B-rep</td>
</tr>
<tr class="odd">
<td>STEP AP214 / AP242 (.stp)</td>
<td>2 to 4</td>
<td>Verbose Part 21 text; PMI and validation properties add more</td>
</tr>
<tr class="even">
<td>STEP compressed (.stpZ)</td>
<td>0.5 to 1</td>
<td>Text compresses well</td>
</tr>
<tr class="odd">
<td>IGES</td>
<td>3 to 8</td>
<td>80-column records, separate surfaces and trim curves</td>
</tr>
<tr class="even">
<td>JT, mesh levels only</td>
<td>0.2 to 0.5</td>
<td>Compressed tessellation</td>
</tr>
<tr class="odd">
<td>JT with B-rep</td>
<td>1 to 2</td>
<td>Tessellation plus exact geometry</td>
</tr>
<tr class="even">
<td>3D PDF (PRC)</td>
<td>0.5 to 2</td>
<td>Highly compressed B-rep or mesh</td>
</tr>
<tr class="odd">
<td>Binary STL</td>
<td>0.5 to 20 or more</td>
<td>Set by chord tolerance; no compression</td>
</tr>
<tr class="even">
<td>ASCII STL</td>
<td>about 5 × binary STL</td>
<td>About 250 bytes of text per facet against 50 bytes binary</td>
</tr>
<tr class="odd">
<td>3MF</td>
<td>smaller than binary STL only when the writer compresses the mesh (larger in Appendix B)</td>
<td>Shared vertices and ZIP compression</td>
</tr>
<tr class="even">
<td>glTF / GLB with mesh compression</td>
<td>smallest of all with mesh compression; without it, larger than STL (Appendix B)</td>
<td>Built for transmission</td>
</tr>
</tbody>
</table>
<p>The STL figure can be estimated exactly from the triangle count N:</p>
<p><p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext mathvariant="normal">binary STL size</mtext><mo>=</mo><mn>84</mn><mo>+</mo><mn>50</mn><mi>N</mi><mspace width="0.222em"></mspace><mtext mathvariant="normal">bytes</mtext></mrow><annotation encoding="application/x-tex">
\text{binary STL size} = 84 + 50N \ \text{bytes}
</annotation></semantics></math></p></p>
<p>One million triangles therefore make a binary STL of about 50 MB and an ASCII STL of roughly 250 MB, whatever the part looks like. Tightening the chord tolerance tenfold on a curved surface raises N by roughly three times in each direction of curvature, so a doubly curved casting can grow by an order of magnitude.</p>
<p><strong>Effect on time.</strong> Export, transfer, import and display time all rise with size. For single parts this is seconds. For a large assembly it decides whether the model opens at all: a whole-vehicle or whole-aircraft model is reviewed in JT or 3DXML precisely because the same content as STEP would be gigabytes and take far longer to load.</p>

### A.3 Effort to rebuild a usable model after import

<p>The receiver usually needs one of three levels of model:</p>
<ol type="1">
<li><strong>A reference body</strong> — to view, measure, check clearance or mate against.</li>
<li><strong>A valid exact solid</strong> — for CAM, meshing, mass properties or drawings.</li>
<li><strong>An editable parametric model</strong> — to change the design.</li>
</ol>
<p>The table shows the work to reach each level from each received format. Times are indicative for one part of moderate complexity (about 50 to 150 features in the original). They assume a skilled user and should be used only for planning.</p>
<table>
<colgroup>
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
</colgroup>
<thead>
<tr class="header">
<th>Received as</th>
<th>Import and check</th>
<th>Repair to a valid solid</th>
<th>Rebuild as an editable parametric model</th>
<th>Accuracy of the result</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Native, same system and release</td>
<td>Minutes</td>
<td>None</td>
<td>None — history intact</td>
<td>Exact</td>
</tr>
<tr class="even">
<td>Native, other system, read directly (Creo Unite, SolidWorks 3D Interconnect, CAD connectors)</td>
<td>Minutes</td>
<td>Rarely</td>
<td>Hours to days; history usually not transferred</td>
<td>Exact</td>
</tr>
<tr class="odd">
<td>Parasolid into a Parasolid system</td>
<td>Minutes</td>
<td>Rarely</td>
<td>Direct editing at once; parametric rebuild takes hours to days</td>
<td>Exact</td>
</tr>
<tr class="even">
<td>STEP AP214 / AP242</td>
<td>Minutes, plus a check of validation properties</td>
<td>Sometimes; minutes to an hour of healing</td>
<td>Hours to days; feature recognition helps on prismatic parts</td>
<td>Exact within tolerance</td>
</tr>
<tr class="odd">
<td>IGES</td>
<td>Minutes</td>
<td>Often; one to several hours of sewing and gap repair, and some models cannot be closed</td>
<td>As STEP, after repair</td>
<td>Exact surfaces, but gaps and lost faces need judgement</td>
</tr>
<tr class="even">
<td>JT or 3D PDF with B-rep</td>
<td>Minutes</td>
<td>Sometimes</td>
<td>As STEP</td>
<td>Exact if B-rep was included</td>
</tr>
<tr class="odd">
<td>STL, OBJ, 3MF, mesh-only JT</td>
<td>Minutes</td>
<td>Mesh repair only; no exact solid exists</td>
<td>Days: reverse engineering, fitting planes, cylinders and free-form surfaces to the mesh</td>
<td>Limited by the export tolerance; true dimensions unknown</td>
</tr>
<tr class="even">
<td>2D drawing only (PDF, DXF)</td>
<td>Minutes</td>
<td>Not applicable</td>
<td>As long as modelling from scratch, with interpretation of every view</td>
<td>As good as the drawing’s dimensions</td>
</tr>
</tbody>
</table>
<p>Three observations follow.</p>
<ul>
<li><strong>History is the expensive part.</strong> Every neutral route, even a perfect STEP, delivers a solid without features. Making it parametric again costs a large fraction of the original modelling time. Feature recognition tools (such as FeatureWorks in SolidWorks and equivalents in other systems) recover holes, extrusions and simple fillets automatically, but rarely complex blends, patterns linked to design rules, or the designer’s choice of driving dimensions.</li>
<li><strong>Direct editing has narrowed the gap.</strong> Synchronous technology, Creo Flexible Modeling, NX Synchronous Modeling, SpaceClaim and similar tools can move faces, change hole sizes and delete features on an imported solid within minutes. For many supplier changes this removes the need to rebuild history at all.</li>
<li><strong>A mesh is the worst starting point.</strong> Turning a scan or an STL back into CAD is reverse engineering, not translation. It needs dedicated tools (Geomagic Design X and similar, or mesh-to-B-rep functions in mainstream CAD) and the result is only as accurate as the original tessellation. Design intent — which dimensions matter and which are toleranced — has to be supplied again by an engineer.</li>
</ul>

### A.4 Practical guidance

<ul>
<li>Agree the receiver’s required level of model (reference, valid solid or parametric) before choosing the format; it is the single largest driver of downstream effort.</li>
<li>When the receiver must edit, send the native file as well as STEP if licences and agreements allow; if not, send STEP AP242 with validation properties and a PDF of the drawing so that intent can be recovered.</li>
<li>Never send a mesh where an exact model exists, unless the receiver’s process (printing, rendering, web viewing) needs only a mesh.</li>
<li>Measure sizes and repair times on a few representative parts once, and use those figures, rather than the ranges above, for planning data-exchange work.</li>
</ul>

## Appendix B. Measured benchmark: three test models in every format

<p>The size ranges in Appendix A were estimates. To test them, three models were built and exported with the open-source CadQuery 2.8 library on Open CASCADE 7.9. STEP and IGES came out at 4 to 5 times the kernel (BREP) file. Compressing STEP brought it below the BREP file. ASCII STL was 75 to 100 times the BREP size.</p>

### B.1 Test models

<table>
<colgroup>
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr class="header">
<th>Model</th>
<th>Description</th>
<th>Faces</th>
<th>BREP size (KB)</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Bracket</td>
<td>L-bracket 80 × 60 × 40 mm, 6 mm plate, six Ø8 holes, R2 fillets</td>
<td>18</td>
<td>13.3</td>
</tr>
<tr class="even">
<td>Housing</td>
<td>Gearbox-style box 160 × 120 × 90 mm, 6 mm shell, two ×72 bearing bosses with ×52 bores, flange with six ×9 holes</td>
<td>45</td>
<td>41.4</td>
</tr>
<tr class="odd">
<td>Assembly</td>
<td>The housing, a ×30 shaft, a 40-tooth wheel, two bearing rings and six bolts: 11 parts from 5 distinct shapes</td>
<td>284</td>
<td>216.5</td>
</tr>
</tbody>
</table>
<p>Mesh formats used a chord tolerance of 0.1, 0.01 or 0.001 mm with a 0.5 rad angular tolerance. The STEP files are AP214 as written by Open CASCADE. The IGES files were written in two modes: faces (surfaces only, the common default) and MSBO (entity 186 solids).</p>

### B.2 File size

<div class="figrow one"><figure id="fig-7"><a class="zoom" href="img/cad-geometry-file-formats/fig7.png" target="_blank" rel="noopener"><img src="img/cad-geometry-file-formats/fig7.png" alt="Measured: CadQuery 2.8 / Open CASCADE 7.9 exports of three test models, 20 Dec 2026" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 7.</b> Measured: CadQuery 2.8 / Open CASCADE 7.9 exports of three test models, 20 Dec 2026<span class="credit">Chart by the author from the measured benchmark</span></figcaption></figure></div>
<p>Figure 7 plots the ratios; the full table with absolute sizes is in the benchmark data file (bench_sizes.csv). Three results differ from common belief and from the estimates in A.2:</p>
<ul>
<li><strong>Binary STL is not always small.</strong> At 0.01 mm it was already larger than STEP for the housing (272 KB against 196 KB). At 0.001 mm it was three to four times the STEP size. The triangle count went from 2,004 to 5,572 to 17,220 as the tolerance tightened tenfold each step, about three times per step, as predicted in Section 7.</li>
<li><strong>3MF and glTF were not smaller than binary STL here.</strong> The 3MF of the housing was 340 KB against 272 KB for STL at the same tolerance, and the GLB was 524 KB. These writers store full-precision vertices and normals without mesh compression. 3MF and glTF save space only where the writer compresses the mesh or uses compression extensions (such as Draco for glTF).</li>
<li><strong>Instancing saves space in exact formats only.</strong> The assembly STEP holds 11 part occurrences but only 5 solid definitions (the six bolts and two bearing rings are stored once each). In binary STL every bolt is written out in full, so the assembly STL (24,200 triangles at 0.01 mm) is larger than the assembly STEP.</li>
</ul>

### B.3 Import, check and repair

<p>Each exact file was read back, checked with the Open CASCADE validity checker, and its volume compared with the original.</p>
<table>
<colgroup>
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
<col style="width: 20%" />
</colgroup>
<thead>
<tr class="header">
<th>Model</th>
<th>Format</th>
<th>Read as</th>
<th>Repair needed</th>
<th>Import + check + repair time</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Bracket</td>
<td>STEP AP214</td>
<td>1 valid solid</td>
<td>None</td>
<td>0.02 s</td>
</tr>
<tr class="even">
<td>Bracket</td>
<td>IGES (faces mode)</td>
<td>18 loose faces, no solid</td>
<td>Sew into a shell, make solid</td>
<td>0.03 s</td>
</tr>
<tr class="odd">
<td>Bracket</td>
<td>IGES (MSBO mode)</td>
<td>1 valid solid</td>
<td>None</td>
<td>0.01 s</td>
</tr>
<tr class="even">
<td>Housing</td>
<td>STEP AP214</td>
<td>1 valid solid</td>
<td>None</td>
<td>0.05 s</td>
</tr>
<tr class="odd">
<td>Housing</td>
<td>IGES (faces mode)</td>
<td>45 loose faces, no solid</td>
<td>Sew into a shell, make solid</td>
<td>0.08 s</td>
</tr>
<tr class="even">
<td>Housing</td>
<td>IGES (MSBO mode)</td>
<td>1 valid solid</td>
<td>None</td>
<td>0.04 s</td>
</tr>
<tr class="odd">
<td>Assembly</td>
<td>STEP AP214</td>
<td>11 solids, part names and structure kept</td>
<td>None</td>
<td>0.22 s</td>
</tr>
<tr class="even">
<td>Assembly</td>
<td>IGES (faces mode)</td>
<td>284 loose faces, no parts</td>
<td>Sewing gave 7 shells for 11 parts</td>
<td>0.25 s</td>
</tr>
</tbody>
</table>
<div class="figrow one"><figure id="fig-8"><a class="zoom" href="img/cad-geometry-file-formats/fig8.png" target="_blank" rel="noopener"><img src="img/cad-geometry-file-formats/fig8.png" alt="The benchmark assembly read back from STEP and from IGES" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 8.</b> The benchmark assembly read back from STEP and from IGES<span class="credit">Illustration by the author</span></figcaption></figure></div>
<p>Figure 8 shows the assembly result of the table. STEP returned the product tree with each part named and placed, storing the bearing ring and bolt once each. IGES returned only faces; sewing gave 7 unnamed shells for 11 parts.</p>
<p>Every solid, read directly or repaired, matched the original volume to within 0.0001 %. Two lessons remain even in this best case:</p>
<ul>
<li><strong>IGES in its default faces mode always delivers surfaces, never solids,</strong> so some sewing step is unavoidable. The receiver had to rebuild the solids even for an 18-face bracket.</li>
<li><strong>IGES loses the assembly.</strong> The 284 faces of the assembly arrived with no part boundaries. Sewing joined faces across part boundaries and produced 7 shells for 11 parts; which parts merged was not traced. Recovering the original parts would need manual separation. STEP returned all 11 parts with their names and placement.</li>
</ul>
<p><strong>Limits of this benchmark.</strong> Writer and reader were the same kernel, so no tolerance mismatch arose (Figure 2). Exchange between different kernels, which is the normal case in industry, adds healing work that this test cannot show. The times are machine time on a cloud server, not the engineer’s time for inspection and repair, which dominates in practice. Native SolidWorks, Creo and Parasolid files could not be produced here. Repeating the test with the organisation’s own CAD system and parts would give the figures to plan with.</p>

### B.4 A test plan for exchange between different CAD systems

<p>The benchmark above used one kernel at both ends. The test below measures the normal industrial case and can be run in half a day with two CAD systems and the free NIST STEP File Analyzer.</p>
<ol type="1">
<li><strong>Choose three parts:</strong> a prismatic machined part, a cast part with many blends, and an assembly of 10 to 50 parts.</li>
<li><strong>Record the reference:</strong> in the source system, note volume, surface area, centroid, face count and file size of each native file.</li>
<li><strong>Export</strong> each part from system A as STEP AP242 (validation properties on), IGES (solid mode), Parasolid or ACIS, and STL at 0.01 mm, using the settings of Appendix C.</li>
<li><strong>Check the STEP files</strong> with the NIST STEP File Analyzer: AP, validation properties present, PMI semantic or presentation only.</li>
<li><strong>Import into system B</strong> and record for each file: import time, whether it arrived as a valid solid, number of bodies, and any healing or sewing needed.</li>
<li><strong>Compare</strong> volume, area and centroid with the reference; record the deviation in per cent.</li>
<li><strong>Record the engineer’s time</strong> to bring each model to a usable state, separately from machine time.</li>
<li><strong>Repeat from system B to system A</strong>, because translators are not symmetric.</li>
<li><strong>Summarise</strong> in the same tables as B.2 and B.3, and use the results to set the format choice in the data exchange agreement (Appendix F).</li>
</ol>

## Appendix C. Export settings checklist

<p>Most translation failures can be prevented by a handful of settings at the sender. Their names and menu places differ between systems and between releases, so this appendix lists what to set and what to look for, not exact menu paths. Confirm each against the release in use and record the chosen settings in the data exchange agreement (Appendix F).</p>

### C.1 Settings for every exact export (STEP, IGES, Parasolid, ACIS)

<ul>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Format and version agreed with the receiver:</strong> STEP AP242 where supported, else AP214; Parasolid or ACIS written to the receiver’s version or older.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Units stated:</strong> millimetres unless agreed otherwise; check that the unit flag in the file matches.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Export as solids, not surfaces:</strong> for IGES choose the solid (MSBO, entity 186) or “solids” option where the receiver supports it; otherwise expect to sew (Appendix B.3).</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Geometric validation properties on:</strong> volume, surface area and centroid written into STEP for the receiver to compare.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Assembly structure kept:</strong> one STEP file with the assembly tree, or a multi-file STEP with external references, as agreed; no flattening into a single body.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Part names and numbers carried:</strong> product names, part numbers and revision in the STEP product entities.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>PMI:</strong> semantic PMI in AP242 when the receiver uses it for CAM or CMM; otherwise send the drawing as PDF.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Hidden and construction geometry removed:</strong> sketches, reference planes, hidden bodies and suppressed features left out unless the receiver needs them.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Model checked before export:</strong> run the system’s geometry or model-quality check and remove sliver faces and tiny edges at the source.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Colours and layers</strong> included only when useful (AP214 or AP242).</li>
</ul>

### C.2 Settings for every mesh export (STL, 3MF, OBJ, glTF)

<ul>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Chord (deviation) tolerance set deliberately:</strong> about 0.01 mm for printed functional parts, coarser for viewing; never the default without checking.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Angular tolerance set:</strong> limits facet angle on small radii that the chord tolerance alone would leave coarse.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Binary, not ASCII:</strong> ASCII STL was 75 to 100 times larger in Appendix B.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Units and orientation:</strong> 3MF carries units; for STL, state the unit and coordinate system in the transmittal.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>One file per part or one per assembly</strong>, as the receiver wants; check that parts are not merged where the slicer needs them separate.</li>
<li><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>▫</mi><annotation encoding="application/x-tex">\square</annotation></semantics></math> <strong>Watertight check:</strong> open the exported mesh in a mesh tool and check for holes and flipped normals.</li>
</ul>

### C.3 Where to look in common systems

<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr class="header">
<th>System</th>
<th>Where the exchange settings sit</th>
<th>Settings to check</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>SolidWorks</td>
<td>Options in the Save As dialog for each format; system export options</td>
<td>STEP AP choice (203, 214, 242), output as solid or surface, 3D curves, PMI (MBD); IGES solid or surface type; STL binary, units, deviation and angle, “save all components in a single file”</td>
</tr>
<tr class="even">
<td>Creo Parametric</td>
<td>Export dialog and its options; configuration options for interface output</td>
<td>STEP AP format, export as solids, accuracy; IGES entity type; STL chord height, angle control and step size; coordinate system for meshes</td>
</tr>
<tr class="odd">
<td>CATIA V5</td>
<td>General options, Compatibility tab for each format</td>
<td>STEP AP and validation properties; IGES export mode (solids as MSBO); units</td>
</tr>
<tr class="even">
<td>Siemens NX</td>
<td>Export dialog with a settings file for each translator</td>
<td>STEP AP and settings file; Parasolid version; JT level-of-detail and “include precise geometry” (B-rep)</td>
</tr>
<tr class="odd">
<td>Autodesk Inventor</td>
<td>Options button in the Save Copy As dialog</td>
<td>STEP AP (203, 214, 242); IGES surface or solid type; STL units, resolution and binary or ASCII</td>
</tr>
<tr class="even">
<td>FreeCAD</td>
<td>Preferences, Import-Export, per format; mesh export options</td>
<td>STEP scheme (AP203, AP214, AP242), units, compound handling; mesh deviation for STL and 3MF</td>
</tr>
<tr class="odd">
<td>Onshape</td>
<td>Export dialog</td>
<td>Format and version, units, whether to export as one file or parts, mesh resolution</td>
</tr>
<tr class="even">
<td>CadQuery / build123d</td>
<td>Function arguments in the script</td>
<td>Tolerance and angular tolerance for meshes; STEP schema options where the writer offers them</td>
</tr>
</tbody>
</table>

## Appendix D. Format quick reference

<p>One line per format, grouped as in the article. Years are of first public release or first edition of the standard. Dates of standards and formats were checked against the sources in the references in December 2026; release years of commercial CAD products are from general knowledge.</p>
<table style="width:100%;">
<colgroup>
<col style="width: 16%" />
<col style="width: 16%" />
<col style="width: 16%" />
<col style="width: 16%" />
<col style="width: 16%" />
<col style="width: 16%" />
</colgroup>
<thead>
<tr class="header">
<th>Extension</th>
<th>Full name</th>
<th>Owner or standards body</th>
<th>First released</th>
<th>Geometry</th>
<th>Main use</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>.sldprt / .sldasm / .slddrw</td>
<td>SolidWorks part, assembly, drawing</td>
<td>Dassault Systèmes</td>
<td>1995</td>
<td>Exact + history</td>
<td>Native design</td>
</tr>
<tr class="even">
<td>.prt / .asm / .drw</td>
<td>Creo (Pro/ENGINEER) part, assembly, drawing</td>
<td>PTC</td>
<td>1988</td>
<td>Exact + history</td>
<td>Native design</td>
</tr>
<tr class="odd">
<td>.CATPart / .CATProduct</td>
<td>CATIA V5 part, product</td>
<td>Dassault Systèmes</td>
<td>1998</td>
<td>Exact + history</td>
<td>Native design</td>
</tr>
<tr class="even">
<td>.prt (NX)</td>
<td>NX part (parts, assemblies, drawings)</td>
<td>Siemens</td>
<td>2002 as NX</td>
<td>Exact + history</td>
<td>Native design</td>
</tr>
<tr class="odd">
<td>.ipt / .iam / .idw</td>
<td>Inventor part, assembly, drawing</td>
<td>Autodesk</td>
<td>1999</td>
<td>Exact + history</td>
<td>Native design</td>
</tr>
<tr class="even">
<td>.par / .psm / .asm</td>
<td>Solid Edge part, sheet metal, assembly</td>
<td>Siemens</td>
<td>1996</td>
<td>Exact + history</td>
<td>Native design</td>
</tr>
<tr class="odd">
<td>.f3d</td>
<td>Fusion archive</td>
<td>Autodesk</td>
<td>2013</td>
<td>Exact + history</td>
<td>Cloud design exchange</td>
</tr>
<tr class="even">
<td>.x_t / .x_b</td>
<td>Parasolid transmit file</td>
<td>Siemens</td>
<td>1988</td>
<td>Exact B-rep</td>
<td>Kernel exchange</td>
</tr>
<tr class="odd">
<td>.sat / .sab</td>
<td>Standard ACIS Text / Binary</td>
<td>Spatial (Dassault Systèmes)</td>
<td>1989</td>
<td>Exact B-rep</td>
<td>Kernel exchange</td>
</tr>
<tr class="even">
<td>.brep</td>
<td>Open CASCADE BREP</td>
<td>Open Cascade (open source)</td>
<td>1999 open-sourced</td>
<td>Exact B-rep</td>
<td>Open-source kernel exchange</td>
</tr>
<tr class="odd">
<td>.FCStd</td>
<td>FreeCAD document</td>
<td>FreeCAD project</td>
<td>2002</td>
<td>Exact + history</td>
<td>Open-source design</td>
</tr>
<tr class="even">
<td>.scad</td>
<td>OpenSCAD script</td>
<td>OpenSCAD project</td>
<td>2010</td>
<td>CSG script to mesh</td>
<td>Parametric printed parts</td>
</tr>
<tr class="odd">
<td>.igs / .iges</td>
<td>Initial Graphics Exchange Specification</td>
<td>NBS / US PRO (ANSI)</td>
<td>1980 (final 5.3, 1996)</td>
<td>Exact surfaces</td>
<td>Legacy exchange</td>
</tr>
<tr class="even">
<td>.stp / .step / .stpZ</td>
<td>STEP, ISO 10303 Part 21</td>
<td>ISO</td>
<td>1994 (AP242: 2014, 2020, 2022)</td>
<td>Exact B-rep, PMI</td>
<td>Neutral exchange, archive</td>
</tr>
<tr class="odd">
<td>.jt</td>
<td>JT</td>
<td>Siemens; ISO 14306</td>
<td>1990s; ISO 2012</td>
<td>Mesh LODs + optional B-rep</td>
<td>Visualisation, DMU</td>
</tr>
<tr class="even">
<td>.pdf (PRC / U3D)</td>
<td>3D PDF</td>
<td>ISO 14739-1 (PRC); ECMA-363 (U3D)</td>
<td>PRC ISO 2014</td>
<td>Optional B-rep or mesh</td>
<td>Sharing with non-CAD users</td>
</tr>
<tr class="odd">
<td>.qif</td>
<td>Quality Information Framework</td>
<td>DMSC; ISO 23952</td>
<td>ANSI 2018; ISO 2020</td>
<td>Exact subset + PMI</td>
<td>Metrology</td>
</tr>
<tr class="even">
<td>.dxf / .dwg</td>
<td>Drawing Exchange Format / AutoCAD drawing</td>
<td>Autodesk</td>
<td>1982</td>
<td>2D (3D possible)</td>
<td>Drawings, cutting profiles</td>
</tr>
<tr class="odd">
<td>.stl</td>
<td>STL (stereolithography)</td>
<td>3D Systems</td>
<td>1987</td>
<td>Mesh</td>
<td>3D printing</td>
</tr>
<tr class="even">
<td>.obj / .mtl</td>
<td>Wavefront OBJ</td>
<td>Wavefront Technologies</td>
<td>Late 1980s</td>
<td>Mesh</td>
<td>Rendering, scans</td>
</tr>
<tr class="odd">
<td>.ply</td>
<td>Polygon File Format</td>
<td>Stanford University</td>
<td>1994</td>
<td>Mesh, point data</td>
<td>Scans</td>
</tr>
<tr class="even">
<td>.3mf</td>
<td>3D Manufacturing Format</td>
<td>3MF Consortium</td>
<td>2015</td>
<td>Mesh</td>
<td>Additive manufacturing</td>
</tr>
<tr class="odd">
<td>.amf</td>
<td>Additive Manufacturing File</td>
<td>ASTM; ISO/ASTM 52915</td>
<td>2011</td>
<td>Curved-triangle mesh</td>
<td>Additive manufacturing</td>
</tr>
<tr class="even">
<td>.gltf / .glb</td>
<td>GL Transmission Format</td>
<td>Khronos Group; ISO/IEC 12113</td>
<td>2015 (2.0: 2017)</td>
<td>Mesh</td>
<td>Web, AR</td>
</tr>
<tr class="odd">
<td>.usd / .usdz</td>
<td>Universal Scene Description</td>
<td>Pixar; Alliance for OpenUSD</td>
<td>2016 open-sourced</td>
<td>Mesh, scene</td>
<td>Digital twins, AR</td>
</tr>
<tr class="even">
<td>.wrl / .x3d</td>
<td>VRML / X3D</td>
<td>Web3D Consortium; ISO/IEC 14772, 19775</td>
<td>1994 / 2004</td>
<td>Mesh</td>
<td>Legacy web 3D</td>
</tr>
<tr class="odd">
<td>.bdf / .nas</td>
<td>Nastran bulk data</td>
<td>MSC / Siemens / open variants</td>
<td>1960s</td>
<td>FE mesh</td>
<td>FE model exchange</td>
</tr>
<tr class="even">
<td>.cgns</td>
<td>CFD General Notation System</td>
<td>CGNS Steering Committee (NASA origin)</td>
<td>1990s</td>
<td>CFD mesh and solution</td>
<td>CFD exchange</td>
</tr>
</tbody>
</table>

## Appendix E. Glossary

<table>
<colgroup>
<col style="width: 50%" />
<col style="width: 50%" />
</colgroup>
<thead>
<tr class="header">
<th>Term</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Application protocol (AP)</td>
<td>A part of STEP that defines the data model for one industrial use, such as AP203, AP214 or AP242.</td>
</tr>
<tr class="even">
<td>Associativity</td>
<td>A live link between a model and what is derived from it (drawing, assembly, analysis), so that a change flows through.</td>
</tr>
<tr class="odd">
<td>B-rep (boundary representation)</td>
<td>A solid described by its bounding faces, edges and vertices and the exact surfaces and curves under them.</td>
</tr>
<tr class="even">
<td>CAx-IF</td>
<td>CAx Implementor Forum: vendors that test STEP translators against each other and publish recommended practices.</td>
</tr>
<tr class="odd">
<td>Chord tolerance (sagitta)</td>
<td>The largest allowed gap between a mesh facet and the true surface it replaces.</td>
</tr>
<tr class="even">
<td>CSG (constructive solid geometry)</td>
<td>A solid described as a tree of Boolean operations on simple primitives.</td>
</tr>
<tr class="odd">
<td>Defeaturing</td>
<td>Removing small features (fillets, threads, logos) from a model before analysis or meshing.</td>
</tr>
<tr class="even">
<td>Design intent</td>
<td>The reasoning built into a model: which dimensions drive it, what stays fixed, how features relate.</td>
</tr>
<tr class="odd">
<td>Digital mock-up (DMU)</td>
<td>A virtual assembly of a whole product used for clash, clearance and assembly checks.</td>
</tr>
<tr class="even">
<td>Direct editing</td>
<td>Changing a solid by moving or deleting faces, without a feature history.</td>
</tr>
<tr class="odd">
<td>Effectivity</td>
<td>The record of which part version applies to which product unit or serial number.</td>
</tr>
<tr class="even">
<td>Feature history (tree)</td>
<td>The ordered list of modelling operations that regenerates a parametric model.</td>
</tr>
<tr class="odd">
<td>Feature recognition</td>
<td>Software that finds holes, pockets and fillets in a dumb solid and rebuilds them as features.</td>
</tr>
<tr class="even">
<td>Geometric validation properties</td>
<td>Volume, area and centroid written into a STEP or JT file so the receiver can check the translation.</td>
</tr>
<tr class="odd">
<td>Healing</td>
<td>Repairing imported geometry: sewing surfaces, closing gaps, merging edges, removing slivers.</td>
</tr>
<tr class="even">
<td>Instancing</td>
<td>Storing one part definition once and placing it many times by transforms.</td>
</tr>
<tr class="odd">
<td>Kernel</td>
<td>The geometric modelling engine under a CAD system (Parasolid, ACIS, CGM, Granite, ShapeManager, Open CASCADE).</td>
</tr>
<tr class="even">
<td>LOTAR</td>
<td>Long Term Archiving and Retrieval: the EN 9300 / NAS 9300 standards for archiving aerospace product data.</td>
</tr>
<tr class="odd">
<td>Manifold / watertight</td>
<td>A closed surface or mesh with no holes, where every edge is shared by exactly two faces.</td>
</tr>
<tr class="even">
<td>MBD (model-based definition)</td>
<td>Using the 3D model with its PMI as the authority, in place of 2D drawings.</td>
</tr>
<tr class="odd">
<td>Mid-surface</td>
<td>A surface halfway through a thin wall, used to model it with shell elements.</td>
</tr>
<tr class="even">
<td>MSBO</td>
<td>Manifold solid B-rep object: IGES entity 186, the IGES way of writing a solid.</td>
</tr>
<tr class="odd">
<td>NURBS</td>
<td>Non-uniform rational B-splines: the mathematical form of most free-form curves and surfaces in CAD.</td>
</tr>
<tr class="even">
<td>OML (outer mould line)</td>
<td>The external aerodynamic surface of an aircraft or vehicle.</td>
</tr>
<tr class="odd">
<td>Part 21</td>
<td>The clear-text file encoding of STEP (ISO 10303-21), the usual .stp file.</td>
</tr>
<tr class="even">
<td>Persistent naming</td>
<td>The CAD system’s way of keeping stable names for faces and edges when the model is rebuilt.</td>
</tr>
<tr class="odd">
<td>PMI (semantic and presentation)</td>
<td>Product and manufacturing information. Semantic PMI is machine-readable; presentation PMI is only lines and text for a person.</td>
</tr>
<tr class="even">
<td>PLM</td>
<td>Product lifecycle management: the system that holds product structure, versions and release status.</td>
</tr>
<tr class="odd">
<td>Sewing (knitting)</td>
<td>Joining separate surfaces along shared edges into a shell or solid.</td>
</tr>
<tr class="even">
<td>Sliver face</td>
<td>A very thin face, usually left by a fillet or a split surface, that causes poor meshes and failed operations.</td>
</tr>
<tr class="odd">
<td>Tessellation</td>
<td>Approximating curved surfaces by flat triangles.</td>
</tr>
<tr class="even">
<td>Topological naming problem</td>
<td>Features losing their references because faces are renumbered after an upstream change (Figure 3).</td>
</tr>
</tbody>
</table>

## Appendix F. Data exchange agreement template

<p>A short written agreement before the first exchange prevents most of the problems in Section 9. Copy this table and overwrite the right-hand column with the values agreed for each partner and project.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr class="header">
<th>Item</th>
<th>What to agree</th>
<th>Typical choice</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Parties and contacts</td>
<td>Sender, receiver, a technical contact on each side</td>
<td>Named engineers with email</td>
</tr>
<tr class="even">
<td>Purpose of the data</td>
<td>Reference only, manufacture, analysis, inspection, further design</td>
<td>State one; it sets the level of model (Appendix A.3)</td>
</tr>
<tr class="odd">
<td>Primary format</td>
<td>Format, version and application protocol</td>
<td>STEP AP242 (AP214 if not supported)</td>
</tr>
<tr class="even">
<td>Secondary formats</td>
<td>Native, kernel, lightweight or drawing files sent as well</td>
<td>PDF drawing; JT or 3D PDF for review</td>
</tr>
<tr class="odd">
<td>CAD systems and releases</td>
<td>Each side’s system and release, and how upgrades are announced</td>
<td>Listed by name and release</td>
</tr>
<tr class="even">
<td>Units</td>
<td>Length and angle units</td>
<td>Millimetres, degrees</td>
</tr>
<tr class="odd">
<td>Modelling tolerance</td>
<td>Kernel or export tolerance</td>
<td>Sender’s default, stated in the transmittal</td>
</tr>
<tr class="even">
<td>Mesh tolerance</td>
<td>Chord and angle tolerance for mesh deliveries</td>
<td>0.01 mm, 0.5 rad, or as the process needs</td>
</tr>
<tr class="odd">
<td>Assembly delivery</td>
<td>Single file or multi-file; flattened or structured</td>
<td>Single STEP file with the assembly tree</td>
</tr>
<tr class="even">
<td>Naming</td>
<td>File names, part numbers, revision letters, allowed characters</td>
<td>Part number plus revision; no spaces</td>
</tr>
<tr class="odd">
<td>Coordinate system</td>
<td>Origin and axes of parts and assemblies</td>
<td>Product or aircraft coordinate system</td>
</tr>
<tr class="even">
<td>PMI</td>
<td>Semantic PMI in the model, or drawings only</td>
<td>Semantic PMI in AP242 for machined parts</td>
</tr>
<tr class="odd">
<td>Validation</td>
<td>Validation properties required; who checks; acceptance threshold</td>
<td>Volume, area, centroid; receiver checks; agreed tolerance</td>
</tr>
<tr class="even">
<td>Simplification</td>
<td>What may be removed (internal detail, threads, logos); envelope models</td>
<td>Envelope models for packaging studies</td>
</tr>
<tr class="odd">
<td>Purchased parts</td>
<td>Who supplies catalogue models and at what level of detail</td>
<td>Supplier models, simplified</td>
</tr>
<tr class="even">
<td>Transfer method</td>
<td>Secure transfer route, encryption, file size limits</td>
<td>Approved secure file transfer</td>
</tr>
<tr class="odd">
<td>Security and export control</td>
<td>Classification, markings, restrictions on onward sharing</td>
<td>Marking on every file and transmittal</td>
</tr>
<tr class="even">
<td>Transmittal record</td>
<td>What accompanies each delivery</td>
<td>List of files, revisions, formats, settings, checksums</td>
</tr>
<tr class="odd">
<td>Issue handling</td>
<td>How translation problems are reported and resolved</td>
<td>Named contacts; response within agreed days</td>
</tr>
<tr class="even">
<td>Archive</td>
<td>Who archives which format, and for how long</td>
<td>STEP AP242 + PDF, kept to programme life</td>
</tr>
</tbody>
</table>

## Appendix G. Free viewers, checkers and converters

<p>Free tools are enough to open, inspect and convert most exchange files. Availability and licence terms change; check each tool’s site before relying on it.</p>
<table>
<colgroup>
<col style="width: 33%" />
<col style="width: 33%" />
<col style="width: 33%" />
</colgroup>
<thead>
<tr class="header">
<th>Tool</th>
<th>Opens</th>
<th>Useful for</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>FreeCAD</td>
<td>STEP, IGES, BREP, STL, OBJ, DXF, its own .FCStd</td>
<td>Viewing, measuring, converting between exact and mesh formats; sewing and solid repair</td>
</tr>
<tr class="even">
<td>CAD Assistant (Open Cascade)</td>
<td>STEP, IGES, BREP, glTF, OBJ, STL and others</td>
<td>Quick viewing and conversion on desktop and mobile</td>
</tr>
<tr class="odd">
<td>NIST STEP File Analyzer and Viewer</td>
<td>STEP</td>
<td>Checking AP conformance, semantic PMI and validation properties against CAx-IF recommended practices</td>
</tr>
<tr class="even">
<td>JT2Go (Siemens)</td>
<td>JT and related lightweight formats</td>
<td>Viewing, measuring and sectioning JT models</td>
</tr>
<tr class="odd">
<td>eDrawings Viewer (Dassault Systèmes)</td>
<td>SolidWorks files, eDrawings, DXF/DWG, STL and others</td>
<td>Viewing and measuring native SolidWorks models without a licence</td>
</tr>
<tr class="even">
<td>Autodesk Viewer (online)</td>
<td>DWG, Inventor, STEP, IGES and many native formats</td>
<td>Browser viewing and sharing; uploads files to Autodesk’s cloud</td>
</tr>
<tr class="odd">
<td>ODA File Converter</td>
<td>DWG and DXF</td>
<td>Converting between DWG/DXF versions for older readers</td>
</tr>
<tr class="even">
<td>LibreCAD, QCAD</td>
<td>DXF (DWG read)</td>
<td>2D viewing and editing</td>
</tr>
<tr class="odd">
<td>MeshLab</td>
<td>STL, OBJ, PLY, 3MF and others</td>
<td>Mesh inspection, repair, decimation, scan processing</td>
</tr>
<tr class="even">
<td>PrusaSlicer and other slicers</td>
<td>STL, 3MF, OBJ, STEP (some)</td>
<td>Checking printability, repairing meshes, exporting 3MF</td>
</tr>
<tr class="odd">
<td>Blender</td>
<td>OBJ, STL, PLY, glTF, USD, FBX</td>
<td>Mesh editing, rendering, conversion to glTF and USD</td>
</tr>
<tr class="even">
<td>Gmsh</td>
<td>STEP, IGES, BREP (through Open CASCADE)</td>
<td>Meshing for FEM and CFD; exporting to solver formats</td>
</tr>
<tr class="odd">
<td>OpenVSP (NASA)</td>
<td>Its own .vsp3; exports STEP, IGES, STL, Plot3D, Cart3D</td>
<td>Conceptual aircraft geometry for aerodynamic analysis</td>
</tr>
<tr class="even">
<td>Adobe Acrobat Reader</td>
<td>3D PDF (PRC, U3D)</td>
<td>Viewing 3D PDF with PMI (3D content must be enabled)</td>
</tr>
<tr class="odd">
<td>CadQuery, build123d</td>
<td>STEP, BREP, STL, 3MF, glTF (scripted)</td>
<td>Batch conversion and the benchmark in Appendix B</td>
</tr>
</tbody>
</table>
<p>Uploading files to an online viewer sends them outside the organisation. Do not use online tools for controlled, classified or export-controlled data; use a desktop tool instead.</p>
