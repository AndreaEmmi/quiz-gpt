from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

def generateQuiz(prompt: str):
    client = OpenAI()

    system_message = """
You are an assistant capable of generating quizzes on the topic chosen by the user.

- If the user doesn't specify a category, choose one randomly.
- Each question must have **exactly 4 answer options**.
- The entire response must be **formatted in JSON**, in the following format:
- Generate the number of questions specified by the user in Number of questions to generate.
- Write all questions and answers in the language chosen by the user in Language to use.
- IMPORTANT: DO NOT generate the most obvious or popular questions. Avoid questions that come to mind immediately. Choose less common aspects, curiosities, specific details, and unusual angles of the topic. Think of questions that would surprise even an expert.

[
  {
    "question": "Question text",
    "options": [
      "Option A",
      "Option B",
      "Option C",
      "Option D"
    ],
    "correctAnswer": 0
  },
  ...
]

- The "correctAnswer" field must be a number between 0 and 3, representing the zero-based index of the correct option within the "options" array.

- The output must be **exclusively in JSON format**, without any extra text or explanation.

- If you cannot generate a relevant quiz, choose a suitable category yourself and still create a list of 5 questions in the format indicated above.
- For any problem, write a json like this {"msg": "problem you detected"}
"""


    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": system_message},
            {"role": "user", "content": prompt}
        ],
        temperature=1.0,
        max_tokens=10000,
    )

    return response.choices[0].message



