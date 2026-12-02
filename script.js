function getTimestamp() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

document.addEventListener('DOMContentLoaded', function () {
  const tweetForm = document.getElementById('tweetForm');
  const tweetsContainer = document.getElementById('tweets');
  const imageInput = document.getElementById('tweetImage');
  const clearButton = document.getElementById('clearButton');

  function removePost(post) {
    // Liberamos la URL temporal cuando se borra una publicación con imagen.
    const image = post.querySelector('.tweet-image');
    if (image) {
      URL.revokeObjectURL(image.src);
    }
    tweetsContainer.removeChild(post);
  }

  // EXPLICAR: submit se dispara cuando el formulario pasa la validación.
  tweetForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const usernameInput = document.getElementById('username');
    const tweetInput = document.getElementById('tweetContent');

    // files[0] devuelve la imagen elegida o undefined si no eligieron ninguna.
    const imageFile = imageInput.files[0];
    if (imageFile && !imageFile.type.startsWith('image/')) {
      alert('Elegí un archivo de imagen.');
      return;
    }

    const tweetElement = document.createElement('div');
    tweetElement.classList.add('tweet');
    const paragraph = document.createElement('p');
    const author = document.createElement('strong');
    const timestamp = document.createElement('span');
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.classList.add('delete-button');
    deleteButton.textContent = 'Borrar';

    // EXPLICAR: cada botón conserva la referencia a su publicación.
    deleteButton.addEventListener('click', function () {
      removePost(tweetElement);
    });

    // EXPLICAR: textContent muestra lo escrito como texto literal.
    author.textContent = usernameInput.value + ':';
    timestamp.classList.add('timestamp');
    timestamp.textContent = getTimestamp();
    paragraph.append(author, ' ' + tweetInput.value + ' ', timestamp, deleteButton);
    tweetElement.append(paragraph);

    if (imageFile) {
      const image = document.createElement('img');
      image.className = 'tweet-image';
      image.alt = 'Imagen adjunta a la publicación';
      // Esta dirección permite mostrar el archivo sin subirlo a un servidor.
      image.src = URL.createObjectURL(imageFile);
      tweetElement.append(image);
    }

    const reactions = document.createElement('div');
    reactions.className = 'tweet-reactions';
    const emojis = [['👍', 'Me gusta'], ['❤️', 'Me encanta'], ['😂', 'Me divierte']];

    for (const [emoji, label] of emojis) {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-pressed', 'false');
      button.textContent = `${emoji} 0`;

      // Cada botón guarda su propio estado. Otro clic quita la reacción.
      button.addEventListener('click', function () {
        const isActive = button.getAttribute('aria-pressed') === 'true';
        button.setAttribute('aria-pressed', String(!isActive));
        button.textContent = `${emoji} ${isActive ? 0 : 1}`;
      });

      reactions.append(button);
    }

    tweetElement.append(reactions);

    // EXPLICAR: insertar antes del primer hijo deja lo más nuevo arriba.
    tweetsContainer.insertBefore(tweetElement, tweetsContainer.firstChild);

    usernameInput.value = '';
    tweetInput.value = '';
    imageInput.value = '';
  });

  clearButton.addEventListener('click', function () {
    // EXPLICAR: firstChild cambia cada vez que sacamos el primer hijo.
    while (tweetsContainer.firstChild) {
      removePost(tweetsContainer.firstChild);
    }
  });
});
