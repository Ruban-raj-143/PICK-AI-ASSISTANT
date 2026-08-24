import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY, TA_RIGHT

def generate_pdf():
    pdf_path = "/Users/rubanraj/Desktop/PICK AI/PickAssist_AI_Project_Report.pdf"
    docs_pdf_path = "/Users/rubanraj/Desktop/PICK AI/docs/PickAssist_AI_Project_Report.pdf"

    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        rightMargin=36,
        leftMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        'CoverTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=26,
        leading=32,
        textColor=colors.HexColor('#0F172A'),
        alignment=TA_CENTER,
        spaceAfter=15
    )

    subtitle_style = ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=13,
        leading=18,
        textColor=colors.HexColor('#0284C7'),
        alignment=TA_CENTER,
        spaceAfter=25
    )

    h1_style = ParagraphStyle(
        'Header1',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=19,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=14,
        spaceAfter=8,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Header2',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#0369A1'),
        spaceBefore=10,
        spaceAfter=6,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=14,
        textColor=colors.HexColor('#334155'),
        alignment=TA_LEFT,
        spaceAfter=8
    )

    callout_style = ParagraphStyle(
        'Callout',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor('#0369A1'),
        backColor=colors.HexColor('#F0F9FF'),
        borderColor=colors.HexColor('#BAE6FD'),
        borderWidth=1,
        borderPadding=8,
        spaceBefore=8,
        spaceAfter=8
    )

    code_style = ParagraphStyle(
        'CodeStyle',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor('#0F172A'),
        backColor=colors.HexColor('#F8FAFC'),
        borderColor=colors.HexColor('#E2E8F0'),
        borderWidth=1,
        borderPadding=6,
        spaceBefore=6,
        spaceAfter=6
    )

    story = []

    # ================= COVER PAGE =================
    story.append(Spacer(1, 40))
    story.append(Paragraph("<b>PickAssist AI</b>", title_style))
    story.append(Paragraph("<b>Evidence-Grounded LLM Agent for Pick Centre Operators</b><br/>Project Architecture & Technical Specification Report", subtitle_style))
    story.append(HRFlowable(width="80%", thickness=2, color=colors.HexColor('#0284C7'), spaceBefore=10, spaceAfter=25))
    
    meta_data = [
        [Paragraph("<b>Project Version:</b> v0.1-demo", body_style), Paragraph("<b>Target User:</b> Pick Centre Operator", body_style)],
        [Paragraph("<b>Environment:</b> Prototype / Simulated", body_style), Paragraph("<b>Agent Framework:</b> LangGraph + React", body_style)],
        [Paragraph("<b>Provider / Model:</b> Mock / Not Connected", body_style), Paragraph("<b>Date:</b> August 2026", body_style)]
    ]
    t_meta = Table(meta_data, colWidths=[270, 270])
    t_meta.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F8FAFC')),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor('#E2E8F0')),
        ('PADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(t_meta)
    story.append(Spacer(1, 30))

    disclaimer_text = (
        "<b>IMPORTANT AMAZON DISCLAIMER:</b><br/>"
        "This prototype is an independent proposed design for an Amazon-style pick-centre workflow. "
        "It does not claim visibility into, or reproduce, Amazon’s proprietary internal systems, processes, data, "
        "or production AI architecture. Any warehouse data shown in the prototype is synthetic/demo data unless explicitly identified otherwise."
    )
    story.append(Paragraph(disclaimer_text, callout_style))
    story.append(PageBreak())

    # ================= SECTIONS 1 to 25 =================

    sections = [
        ("1. Cover Page", "Completed above."),
        ("2. Executive Summary", 
         "PickAssist AI is an evidence-grounded AI copilot designed to assist e-commerce fulfillment operators. "
         "By combining deterministic warehouse tool queries with ONE LLM reasoning step, PickAssist AI delivers "
         "fast, accurate exception handling while maintaining an explicit human-in-the-loop (interrupt()) safety boundary."),

        ("3. Problem Statement",
         "Pick-centre operators encounter daily operational discrepancies including missing items, quantity mismatches, "
         "unreadable barcodes, damaged packaging, and location access blocks. Traditional resolution requires manual inventory "
         "searches and supervisor calls, creating pick cycle delays."),

        ("4. User and Goal",
         "<b>Primary User:</b> Pick Centre Operator (Goal: Quickly resolve exceptions and continue picking).<br/>"
         "<b>Secondary User:</b> Area Manager / Supervisor (Goal: Minimize unnecessary floor escalations).<br/>"
         "<b>Agent Goal:</b> Gather deterministic evidence, classify issue, recommend ONE next action, and pause at human checkpoint."),

        ("5. Existing System Context",
         "Existing warehouse management systems rely on rigid terminal error codes. Operators lack contextual AI guidance "
         "that synthesizes live stock ledger data, historical audit scans, and SOP guidelines into simple recommendations."),

        ("6. Proposed Solution",
         "An evidence-grounded agent architecture where an LLM model interprets operator natural language, executes deterministic "
         "tools to gather ground truth evidence, presents strictly separated observed facts, and recommends one next action behind a human confirmation checkpoint."),

        ("7. Observed Facts vs Proposed Design",
         "<b>OBSERVED FACTS:</b> Data returned directly by deterministic tools (e.g. System Qty = 3, Physical Qty = 2, Location = A12-B-07).<br/>"
         "<b>PROPOSED DESIGN:</b> AI-generated recommendation (e.g. Re-scan bin, check adjacent location, create shortage exception). Never mix these two categories."),

        ("8. Agent Graph State",
         "The explicit agent state tracks: operator_id, station_id, order_id, sku, expected_quantity, physical_quantity, location, "
         "exception_type, evidence[], tool_results[], llm_decision, recommended_action, action_status, operator_confirmation, retry_count, provider, model, run_id, timestamp, latency."),

        ("9. Deterministic Tools",
         "Deterministic mock tools (get_order_details, get_inventory, get_pick_history, get_item_location, search_sop, create_exception, get_exception_status) "
         "return structured mock data and NEVER use an LLM to invent facts."),

        ("10. Evidence Provenance",
         "Every AI recommendation includes evidence provenance records detailing Evidence ID (e.g. INV-1024), Source (Inventory System WMS), Timestamp (10:42:18), and Data Type (Stock Ledger Record)."),

        ("11. One LLM Decision",
         "The architecture employs exactly ONE conceptual LLM reasoning step to classify the exception and recommend a single action, preventing unbounded agent execution loops."),

        ("12. Explicit Action Boundary",
         "A strict safety boundary separates read-only LLM reasoning (Observe -> Reason -> Recommend) from state-changing operations. The LLM cannot directly mutate inventory or close tickets."),

        ("13. LangGraph interrupt() Checkpoint",
         "Before executing state-changing tools (create_exception), execution halts at a LangGraph interrupt() checkpoint. The action executes ONLY after explicit operator confirmation."),

        ("14. Failure and Recovery",
         "When a tool fails (e.g. 503 Inventory Service Unavailable), the agent refrains from hallucinating numbers, preserves graph state, and offers recovery controls: Retry Tool, Use Available Evidence, or Escalate."),

        ("15. Provider/Model Metadata",
         "Transparent runtime metadata displays Provider: Mock / Not Connected, Model: Not Connected, Run ID: PA-DEMO-001, Environment: Prototype."),

        ("16. End-to-End Workflow",
         "1. Operator reports discrepancy -> 2. Deterministic tools execute -> 3. Evidence provenance logged -> 4. ONE LLM decision generated -> 5. LangGraph interrupt() triggered -> 6. Operator confirms -> 7. Exception created."),

        ("17. System Architecture",
         "Operator UI (React) -> FastAPI Gateway -> LangGraph Agent -> Deterministic Tools & SOP RAG -> Action Boundary -> Human Confirmation -> WMS Update."),

        ("18. UI Screens",
         "Page 1: Operator Dashboard | Page 2: AI Assistant Grounding | Page 3: Evidence View | Page 4: Human Checkpoint | Page 5: Failure Recovery | Page 6: Agent Arch."),

        ("19. Demo Scenario",
         "Order ORD-784521 | SKU WH-45892 | Expected: 3 | Found: 2 | Location: A12-B-07 | Operator: 'I found only 2, but system says 3.' -> Verified Quantity Mismatch exception EXC-20481."),

        ("20. Technology Stack",
         "Frontend: React + Vite + Tailwind CSS | Middleware: FastAPI | Agent: LangGraph | DB: PostgreSQL & Vector RAG."),

        ("21. Folder Structure",
         "Structured repo: pickassist-ai/ (frontend/, agent/graph/state.py, agent/tools/mock_tools.py, docs/, README.md)."),

        ("22. Security and Safety Considerations",
         "Human-in-the-loop confirmation prevents unauthorized stock mutations. Read-only tool scoping enforces audit compliance."),

        ("23. Limitations",
         "Current prototype relies on synthetic mock data and simulated LLM reasoning delays. Backend API server is not currently connected to real Amazon WMS databases."),

        ("24. Future Scope",
         "Integration with live WMS APIs, multimodal computer vision bin inspection, voice-to-text headsets, and real-time supervisor dispatch."),

        ("25. Conclusion",
         "PickAssist AI demonstrates how evidence-grounded AI agent architecture can transform warehouse pick exception management safely, accurately, and efficiently.")
    ]

    for title, content in sections[1:]:
        story.append(Paragraph(f"<b>{title}</b>", h1_style))
        story.append(Paragraph(content, body_style))
        story.append(Spacer(1, 4))

    doc.build(story)
    
    # Copy PDF to docs/ folder as well
    os.system(f"cp '{pdf_path}' '{docs_pdf_path}'")
    print(f"PDF generated successfully at: {pdf_path}")

if __name__ == "__main__":
    generate_pdf()
