import io

from docx import Document
from docx.shared import Pt, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH


def generate_docx(meeting: dict) -> bytes:
    doc = Document()

    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(11)

    # Title
    title = doc.add_heading(f"Meeting Brief: {meeting['title']}", level=0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER

    created = meeting.get("created_at", "")
    if created:
        date_para = doc.add_paragraph(f"Date: {created[:10]}")
        date_para.alignment = WD_ALIGN_PARAGRAPH.CENTER

    doc.add_paragraph("")

    analysis = meeting.get("analysis")
    if analysis:
        # Summary
        doc.add_heading("Summary", level=1)
        doc.add_paragraph(analysis.get("summary", "No summary available."))

        # Participants
        participants = analysis.get("participants", [])
        if participants:
            doc.add_heading("Participants", level=1)
            table = doc.add_table(rows=1, cols=2)
            table.style = "Light Grid Accent 1"
            table.columns[0].width = Inches(3)
            table.columns[1].width = Inches(3)
            hdr = table.rows[0].cells
            hdr[0].text = "Name"
            hdr[1].text = "Role"
            for p in participants:
                row = table.add_row().cells
                row[0].text = p.get("name", "")
                row[1].text = p.get("role", "") or "-"

        # Key Topics
        topics = analysis.get("key_topics", [])
        if topics:
            doc.add_heading("Key Topics", level=1)
            for topic in topics:
                doc.add_paragraph(topic, style="List Bullet")

        # Decisions
        decisions = analysis.get("decisions", [])
        if decisions:
            doc.add_heading("Decisions", level=1)
            table = doc.add_table(rows=1, cols=2)
            table.style = "Light Grid Accent 1"
            table.columns[0].width = Inches(4)
            table.columns[1].width = Inches(2)
            hdr = table.rows[0].cells
            hdr[0].text = "Decision"
            hdr[1].text = "Context"
            for d in decisions:
                row = table.add_row().cells
                row[0].text = d.get("decision", "")
                row[1].text = d.get("context", "") or "-"

        # Action Items
        action_items = analysis.get("action_items", [])
        if action_items:
            doc.add_heading("Action Items", level=1)
            table = doc.add_table(rows=1, cols=3)
            table.style = "Light Grid Accent 1"
            table.columns[0].width = Inches(3)
            table.columns[1].width = Inches(1.5)
            table.columns[2].width = Inches(1.5)
            hdr = table.rows[0].cells
            hdr[0].text = "Task"
            hdr[1].text = "Assignee"
            hdr[2].text = "Deadline"
            for item in action_items:
                row = table.add_row().cells
                row[0].text = item.get("task", "")
                row[1].text = item.get("assignee", "") or "-"
                row[2].text = item.get("deadline", "") or "-"

    # Transcript
    transcript = meeting.get("transcript")
    if transcript:
        doc.add_heading("Full Transcript", level=1)
        para = doc.add_paragraph(transcript)
        para.style.font.size = Pt(9)

    buffer = io.BytesIO()
    doc.save(buffer)
    buffer.seek(0)
    return buffer.getvalue()
