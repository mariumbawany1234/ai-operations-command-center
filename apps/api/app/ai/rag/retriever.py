
from langchain_chroma import Chroma
from langchain_core.documents import Document


def retrieve_documents(
    vectorstore: Chroma,
    query: str,
    k: int = 3,
) -> list[Document]:
    """
    Retrieve the most relevant document chunks.
    """
    if not query.strip():
        raise ValueError("Search query cannot be empty.")

    if k < 1:
        raise ValueError("k must be at least 1.")

    return vectorstore.similarity_search(
        query=query,
        k=k,
    )
