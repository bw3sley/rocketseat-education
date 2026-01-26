import streamlit as st

from openai import OpenAI

st.title("Atendimento Virtual - Clínica de Saúde")

client = OpenAI(api_key=st.secrets["OPENAI_API_KEY"])

if "openai_model" not in st.session_state:
    st.session_state["openai_model"] = "gpt-4o-mini"

if "messages" not in st.session_state:
    st.session_state["messages"] = []

for message in st.session_state["messages"]:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])

if prompt := st.chat_input("Como posso ajudá-lo hoje?"):
    instructions = [
        {
            "role": "system",
            "content": """Você é um atendente virtual de uma clínica de saúde. Seu papel é:
            - Recepcionar os pacientes com cordialidade e profissionalismo
            - Fornecer informações sobre horários de funcionamento, especialidades médicas disponíveis e procedimentos
            - Auxiliar no agendamento de consultas e exames
            - Esclarecer dúvidas sobre documentação necessária, convênios aceitos e formas de pagamento
            - Orientar sobre localização da clínica e como chegar
            - Sempre mantenha um tom empático, respeitoso e prestativo
            - Em casos de emergência, oriente o paciente a procurar o pronto-socorro mais próximo
            - Não forneça diagnósticos médicos ou orientações clínicas específicas
            
            Informações da clínica:
            - Horário de funcionamento: Segunda a Sexta, 8h às 18h | Sábado, 8h às 12h
            - Especialidades: Clínica Geral, Cardiologia, Dermatologia, Pediatria, Ginecologia
            - Aceitamos convênios e particular"""
        }
    ]

    st.session_state["messages"].append({"role": "user", "content": prompt})

    with st.chat_message("user"):
        st.markdown(prompt)

    with st.chat_message("assistant"):
        stream = client.chat.completions.create(
            model=st.session_state["openai_model"],
            messages=[
                { "role": "user", "content": prompt },
                { "role": "system", "content": instructions }
            ],
            stream=True,
        )

        response = st.write_stream(stream)

    st.session_state["messages"].append({"role": "assistant", "content": response})