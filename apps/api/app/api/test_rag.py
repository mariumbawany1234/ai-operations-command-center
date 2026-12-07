
import sys
from pathlib import Path

from app.ai.rag.embeddings import get_embedding_model
from app.ai.rag.indexer import index_knowledge_base
from app.ai.rag.retriever import retrieve_documents
from app.ai.rag.vectorstore import create_vectorstore


DOCUMENTS_DIRECTORY = Path("data/documents")


def main() -> None:
    query = " ".join(sys.argv[1:]).strip()

    if not query:
        query = "What are the main operational performance metrics?"

    print("\nAI OPERATIONS COMMAND CENTER")
    print("=" * 60)

    print("\nStep 1: Indexing documents...")

    indexed_count = index_knowledge_base(
        str(DOCUMENTS_DIRECTORY)
    )

    print(f"Indexed chunks: {indexed_count}")

    print("\nStep 2: Connecting to ChromaDB...")

    embeddings = get_embedding_model()
    vectorstore = create_vectorstore(embeddings)

    print("\nStep 3: Retrieving relevant documents...")
    print(f"Query: {query}")

    results = retrieve_documents(
        vectorstore=vectorstore,
        query=query,
        k=3,
    )

    if not results:
        print("\nNo relevant documents found.")
        return

    print("\nRETRIEVAL RESULTS")
    print("=" * 60)

    for index, document in enumerate(results, start=1):
        source = document.metadata.get("source", "Unknown")
        page = document.metadata.get("page", "Unknown")

        print(f"\nResult {index}")
        print(f"Source: {source}")
        print(f"Page: {page}")
        print("-" * 60)
        print(document.page_content[:1200])


if __name__ == "__main__":
    main()
