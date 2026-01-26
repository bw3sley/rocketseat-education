from openai import OpenAI

load_dotenv()

client = OpenAI()

response = client.responses.create(
    model="gpt-5-nano",
    reasoning={"effort": "low"},
    max_tokens=200,
    temperature=0.1,
    input=[
        {
            "role": "system",
            "content": "You are a helpful assistant that provides concise answers to programming questions."
        },
        {
            "role": "user",
            "content": "Are semicolons optional in JavaScript?"
        }
    ]
)

print(response.output_text)