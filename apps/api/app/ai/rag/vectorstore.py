
from pathlib import Path
from hashlib import sha256

from langchain_chroma import Chroma
from langchain_core.documents import Document
from langchain_core.embeddings import Embeddings

from app.core.config import get_settings


def create_vectorstore(embeddings: Embeddings) -> Chroma:
    """
    Create or open the persistent ChromaDB collection.
    """
    settings = get_settings()

    persist_path = Path(settings.chroma_path).expanduser().resolve()
    persist_path.mkdir(parents=True, exist_ok=True)

    return Chroma(
        collection_name="operations_knowledge",
        embedding_function=embeddings,
        persist_directory=str(persist_path),
    )


def index_documents(
    vectorstore: Chroma,
    documents: list[Document],
) -> int:
    """
    Add documents using deterministic IDs to avoid
    creating duplicate chunks when indexing again.
    """
    if not documents:
        return 0

    ids = []

    for document in documents:
        source = str(document.metadata.get("source", "unknown"))
        page = str(document.metadata.get("page", 1))
        start_index = str(document.metadata.get("start_index", 0))

        identity = (
            f"{source}|{page}|{start_index}|{document.page_content}"
        )

        document_id = sha256(identity.encode("utf-8")).hexdigest()
        ids.append(document_id)

    vectorstore.add_documents(
        documents=documents,
        ids=ids,
    )

    return len(documents)
