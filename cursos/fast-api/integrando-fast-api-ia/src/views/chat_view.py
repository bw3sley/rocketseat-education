import streamlit as st

class ChatView:
    def __init__(self, ollama_driver):
        self.ollama_driver = ollama_driver
    
    def render(self):
        st.title("🚀 Rocket Chat")

        self._render_input_area()
        
        self._render_messages()
    
    def _render_messages(self):
        chat_container = st.container()
        
        with chat_container:
            for message in st.session_state.messages:
                # Mensagem do usuário
                if message['role'] == 'user':
                    with st.chat_message("user"):
                        st.write(message['content'])
                # Resposta da LLM
                elif message['role'] == 'assistant':
                    with st.chat_message("assistant"):
                        st.write(message['content'])
    
    def _render_input_area(self):
        with st.form(key='chat_form', clear_on_submit=True):
            user_input = st.text_input(
                "Digite sua mensagem:",
                placeholder="Escreva seu prompt aqui...",
                key="user_input"
            )
            
            submit_button = st.form_submit_button("Enviar")
            
            if submit_button and user_input:
                self._handle_submit(user_input)
    
    def _handle_submit(self, user_input):
        st.session_state.messages.append({
            'role': 'user',
            'content': user_input
        })
        
        response = self.ollama_driver.send_prompt(user_input)
        
        st.session_state.messages.append({
            'role': 'assistant',
            'content': response
        })
        
        st.rerun()