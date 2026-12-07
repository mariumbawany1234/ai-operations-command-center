from app.ai.llm.groq import get_groq_client


def main():
    llm = get_groq_client()

    response = llm.invoke(
        "You are the AI Operations Command Center assistant. Say hello in one sentence."
    )

    print(response.content)


if __name__ == "__main__":
    main()