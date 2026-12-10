import os
import tempfile
from datetime import datetime
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import (
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

from business_data import compute_metrics


def _resolve_reports_dir() -> Path:
    """Use Vercel's writable /tmp directory in serverless environments."""
    if os.getenv("VERCEL") or os.getenv("VERCEL_ENV"):
        return Path(tempfile.gettempdir()) / "reports"
    return Path(__file__).resolve().parent.parent / "reports"


# Folder served by FastAPI at /reports (and /api/reports)
REPORTS_DIR = _resolve_reports_dir()


# ReportLab's built-in Helvetica only covers Windows-1252.
_PDF_CHAR_MAP = {
    "\u202f": " ",
    "\u00a0": " ",
    "\u2009": " ",
    "\u200a": " ",
    "\u2007": " ",
    "\u2011": "-",
    "\u2010": "-",
    "\u2212": "-",
    "\u2192": "->",
    "\u2190": "<-",
    "\u2248": "~",
    "\u200b": "",
}


def to_pdf_safe(text):
    for src, dst in _PDF_CHAR_MAP.items():
        text = text.replace(src, dst)
    return text.encode("cp1252", errors="replace").decode("cp1252")


def agent_sections(messages):
    """Turn AutoGen messages into [(display_name, text)]."""
    sections = []
    for msg in messages or []:
        source = getattr(msg, "source", "")
        content = getattr(msg, "content", "")
        if source == "user" or not isinstance(content, str):
            continue
        if not content.strip():
            continue
        sections.append((source.replace("_", " ").title(), content))
    return sections


def clean_ai_text(text):
    text = to_pdf_safe(text)
    cleaned_lines = []
    for line in text.split("\n"):
        line = line.strip()
        if not line or line.startswith("---"):
            continue
        line = line.replace("|", " ")
        line = (
            line.replace("###", "")
            .replace("##", "")
            .replace("#", "")
            .replace("***", "")
            .replace("**", "")
            .replace("`", "")
        )
        cleaned_lines.append(line)

    cleaned_text = escape("\n".join(cleaned_lines))
    return cleaned_text.replace("\n", "<br/>")


def generate_business_report(
    messages,
    df,
    output_path="Business_Intelligence_Report.pdf",
    company_name="Demo Company",
):
    styles = getSampleStyleSheet()
    title_style = styles["Heading1"]
    title_style.alignment = TA_CENTER
    heading_style = styles["Heading2"]
    normal_style = styles["BodyText"]

    doc = SimpleDocTemplate(str(output_path))
    story = [
        Spacer(1, 100),
        Paragraph("Executive Business Performance Report", title_style),
        Paragraph(f"Prepared for {escape(to_pdf_safe(company_name))}", normal_style),
        Spacer(1, 20),
        Paragraph("Prepared by Business Intelligence Analytics System", normal_style),
        Paragraph(f"Generated: {datetime.now().strftime('%d %B %Y')}", normal_style),
        PageBreak(),
        Paragraph("Executive Summary", heading_style),
        Paragraph(
            "This report provides structured business analysis "
            "covering performance metrics, profitability, "
            "operational insights, and recommendations.",
            normal_style,
        ),
        Spacer(1, 20),
    ]

    metrics = compute_metrics(df)
    kpi_data = [
        ["Metric", "Value"],
        ["Total Revenue", f"${metrics['total_sales']:,.0f}"],
        ["Total Expenses", f"${metrics['total_expenses']:,.0f}"],
        ["Net Profit", f"${metrics['total_profit']:,.0f}"],
        ["Profit Margin", f"{metrics['profit_margin_pct']:.1f}%"],
        ["Best Month", metrics["best_month"]],
    ]

    kpi_table = Table(kpi_data, colWidths=[220, 180])
    kpi_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1F4E78")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("GRID", (0, 0), (-1, -1), 1, colors.grey),
            ]
        )
    )
    story.append(kpi_table)
    story.append(Spacer(1, 25))
    story.append(Paragraph("Monthly Performance Analysis", heading_style))

    monthly_data = [["Month", "Sales", "Expenses", "Profit", "Margin"]]
    for _, row in df.iterrows():
        monthly_data.append(
            [
                row["month"],
                f"${row['sales']:,.0f}",
                f"${row['expenses']:,.0f}",
                f"${row['profit']:,.0f}",
                f"{row['margin']:.1f}%",
            ]
        )

    monthly_table = Table(monthly_data)
    monthly_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2F5597")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("GRID", (0, 0), (-1, -1), 1, colors.grey),
            ]
        )
    )
    story.append(monthly_table)
    story.append(Spacer(1, 25))
    story.append(Paragraph("Business Intelligence Analysis", heading_style))

    sections = agent_sections(messages)
    if not sections:
        story.append(Paragraph("No analysis text was returned by the agents.", normal_style))

    for agent_name, agent_text in sections:
        story.append(Paragraph(escape(agent_name), styles["Heading3"]))
        story.append(Paragraph(clean_ai_text(agent_text), normal_style))
        story.append(Spacer(1, 10))

    story.append(Spacer(1, 15))
    story.append(PageBreak())
    story.append(Paragraph("Strategic Recommendations", heading_style))

    recommendation_table = [
        ["Priority", "Recommendation"],
        ["High", "Optimize operating expenses"],
        ["High", "Improve profitability strategy"],
        ["Medium", "Strengthen forecasting process"],
        ["Medium", "Develop executive dashboard"],
    ]
    rec_table = Table(recommendation_table)
    rec_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1F4E78")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("GRID", (0, 0), (-1, -1), 1, colors.grey),
            ]
        )
    )
    story.append(rec_table)

    doc.build(story)
