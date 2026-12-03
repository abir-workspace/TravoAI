# TravoAI
This is a Multi Travel Agents travel planner that turns a natural-language trip request into a practical travel plan with flight suggestions,hotel ideas, and a day-by-day itenary. The project usees a multi-agent workflow built with langraph


1. Create the virtual environment
conda create -n travo python=3.14 -y
2, Activate the environment 
conda activate travo
3. Install the requirements 
pip install -r requirements.txt

The Groq chat model defaults to `openai/gpt-oss-120b`. To use another model
available to your Groq API key, set `GROQ_MODEL` in your `.env` file.


