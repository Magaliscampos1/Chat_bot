document.addEventListener('DOMContentLoaded', () => {
    const homeScreen = document.getElementById('home-screen');
    const chatScreen = document.getElementById('chat-screen');
    const startBtn = document.getElementById('start-btn');
    const endBtn = document.getElementById('end-btn');
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('user-input');
    const chatContainer = document.getElementById('chat-container');

    let apiKey = null;
    let askingForApiKey = false;
    let chatHistory = [];

    // Navigation and Chat End
    startBtn.addEventListener('click', startChat);
    endBtn.addEventListener('click', endChat);

    // Messaging Logic
    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    function startChat() {
        homeScreen.classList.remove('active');
        chatScreen.classList.add('active');
        
        // Reset state
        chatContainer.innerHTML = '';
        chatHistory = [];
        apiKey = null;
        askingForApiKey = true;
        
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.placeholder = "Pega tu APIKEY aquí...";
        userInput.type = "password"; // Esconder la llave por seguridad

        addMessage('ingrese la clave dedeepsek (APIKEY)', 'ai');
        userInput.focus();
    }

    function endChat() {
        chatScreen.classList.remove('active');
        homeScreen.classList.add('active');
        apiKey = null;
        chatHistory = [];
        chatContainer.innerHTML = '';
        userInput.value = '';
    }

    async function handleSend() {
        const text = userInput.value.trim();
        if (!text) return;

        userInput.value = '';
        
        // Verificar si el usuario se despide
        const isGoodbyeMessage = /(no tengo m[aá]s preguntas|terminar chat|adi[oó]s|bye|salir)/i.test(text);
        if (isGoodbyeMessage) {
            addMessage(text, 'user');
            addMessage('¡Ha sido un placer ayudarte! Finalizando chat...', 'ai');
            setTimeout(() => {
                endChat();
            }, 2500);
            return;
        }

        if (askingForApiKey) {
            apiKey = text;
            askingForApiKey = false;
            userInput.placeholder = "Escribe un mensaje...";
            userInput.type = "text";
            
            // Confirmación de API Key válida sin mostrarla
            addMessage('Clave API configurada. ¿En qué te puedo ayudar hoy?', 'ai');
            return;
        }

        // Add user message to UI
        addMessage(text, 'user');
        
        // Add to abstract context for deepseek
        chatHistory.push({ role: 'user', content: text });

        // Show typing indicator
        const typingId = addTypingIndicator();

        // Lock inputs to prevent spam
        userInput.disabled = true;
        sendBtn.disabled = true;

        try {
            // NOTA: Cuando subas el backend a Render, cambia esta URL por tu dirección de Render (ej. https://mi-backend.onrender.com/api/chat)
            const response = await fetch('http://localhost:8080/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    apiKey,
                    messages: chatHistory
                })
            });

            const data = await response.json();

            // Unlock inputs
            userInput.disabled = false;
            sendBtn.disabled = false;
            removeMessage(typingId);
            userInput.focus();

            if (response.ok && data.choices && data.choices.length > 0) {
                const aiResponse = data.choices[0].message.content;
                addMessage(aiResponse, 'ai');
                chatHistory.push({ role: 'assistant', content: aiResponse });
            } else {
                addMessage(`Error: ${data.error || 'Respuesta inválida del servidor'}`, 'system');
                chatHistory.pop(); // Remove the last user message from memory on error
            }

        } catch (error) {
            userInput.disabled = false;
            sendBtn.disabled = false;
            removeMessage(typingId);
            addMessage(`Error de red: ${error.message}`, 'system');
            chatHistory.pop();
        }
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.classList.add('message', sender);
        div.textContent = text;
        chatContainer.appendChild(div);
        scrollToBottom();
        return div;
    }

    function addTypingIndicator() {
        const id = 'typing-' + Date.now();
        const div = document.createElement('div');
        div.id = id;
        div.classList.add('message', 'system');
        div.textContent = 'DeepSeek está escribiendo...';
        chatContainer.appendChild(div);
        scrollToBottom();
        return id;
    }

    function removeMessage(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    function scrollToBottom() {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
});
