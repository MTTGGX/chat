let currentRoom = "";
let userName = "";

function createRoom() {
    const token = Math.random().toString(36).substr(2, 9); // Gera token aleatório
    document.getElementById('room-token').value = token;
    alert("Sala criada! Passe o token para seus amigos: " + token);
}

function joinRoom() {
    userName = document.getElementById('user-name').value;
    currentRoom = document.getElementById('room-token').value;

    if (!userName || !currentRoom) {
        alert("Preencha o nome e o token!");
        return;
    }

    document.getElementById('setup-container').style.display = 'none';
    document.getElementById('chat-container').style.display = 'block';
    document.getElementById('display-token').innerText = currentRoom;
    
    loadMessages();
}

function sendMessage() {
    const input = document.getElementById('msg-input');
    if (input.value.trim() === "") return;

    const messageData = {
        user: userName,
        text: input.value,
        room: currentRoom
    };

    // Salva no localStorage (Simulando um banco de dados)
    let allMessages = JSON.parse(localStorage.getItem('chat_msgs') || "[]");
    allMessages.push(messageData);
    localStorage.setItem('chat_msgs', JSON.stringify(allMessages));

    input.value = "";
    loadMessages();
}

function loadMessages() {
    const chatBox = document.getElementById('messages');
    let allMessages = JSON.parse(localStorage.getItem('chat_msgs') || "[]");
    
    // Filtra as mensagens apenas desta sala
    chatBox.innerHTML = allMessages
        .filter(m => m.room === currentRoom)
        .map(m => `<div class="msg"><b>${m.user}:</b> ${m.text}</div>`)
        .join('');
    
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Atualiza o chat automaticamente a cada 2 segundos
setInterval(() => {
    if (currentRoom) loadMessages();
}, 2000);

function exitRoom() {
    location.reload();
}