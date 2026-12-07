
from pathlib import Path

from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter

from app.ai.rag.embeddings import get_embedding_model
from app.ai.rag.loader import load_documents
from app.ai.rag.vectorstore import create_vectorstore, index_documents


def split_documents(
    documents: list[Document],
) -> list[Document]:
    """
    Split loaded documents into searchable chunks.
    Original source and page metadata are preserved.
    """
    if not documents:
        return []

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=900,
        chunk_overlap=150,
        add_start_index=True,
        separators=["\n\n", "\n", ". ", " ", ""],
    )

    return splitter.split_documents(documents)


def index_knowledge_base(directory: str) -> int:
    """
    Load, split, embed and index documents in ChromaDB.
    """
    directory_path = Path(directory)

    if not directory_path.exists():
        raise FileNotFoundError(
            f"Document directory not found: {directory_path}"
        )

    documents = load_documents(str(directory_path))

    if not documents:
        raise ValueError(
            "No readable PDF or TXT documents were found."
        )

    chunks = split_documents(documents)

    if not chunks:
        raise ValueError(
            "Document loading succeeded, but no text chunks were created."
        )

    embeddings = get_embedding_model()
    vectorstore = create_vectorstore(embeddings)

    indexed_count = index_documents(vectorstore, chunks)

    return indexed_count
