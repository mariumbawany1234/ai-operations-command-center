
from pathlib import Path

from langchain_core.documents import Document
from pypdf import PdfReader


def load_documents(directory: str) -> list[Document]:
    """
    Load PDF and TXT files with source metadata.
    """

    documents = []
    directory_path = Path(directory)

    if not directory_path.exists():
        raise FileNotFoundError(
            f"Document directory not found: {directory}"
        )

    for file_path in sorted(directory_path.iterdir()):
        if file_path.suffix.lower() == ".pdf":
            reader = PdfReader(str(file_path))

            for page_number, page in enumerate(reader.pages, start=1):
                content = page.extract_text() or ""

                if content.strip():
                    documents.append(
                        Document(
                            page_content=content,
                            metadata={
                                "source": file_path.name,
                                "page": page_number,
                                "file_type": "pdf",
                            },
                        )
                    )

        elif file_path.suffix.lower() == ".txt":
            content = file_path.read_text(encoding="utf-8")

            if content.strip():
                documents.append(
                    Document(
                        page_content=content,
                        metadata={
                            "source": file_path.name,
                            "page": 1,
                            "file_type": "txt",
                        },
                    )
                )

    return documents
