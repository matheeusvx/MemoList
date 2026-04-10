# 📱 MemoList Plus

Aplicativo mobile desenvolvido com **React Native + Expo** que permite gerenciar tarefas com persistência de dados local.

O app resolve um problema comum: **não perder informações ao fechar o aplicativo**, utilizando armazenamento local no dispositivo.

---

## 🚀 Funcionalidades

✅ Adicionar novas tarefas
✅ Marcar tarefas como concluídas
✅ Remover tarefas individuais
✅ Limpar todas as tarefas
✅ Contador de tarefas pendentes
✅ Persistência de dados com AsyncStorage

---

## 🧠 Conceitos aplicados

Este projeto foi desenvolvido com foco em:

* Gerenciamento de estado com `useState`
* Efeitos colaterais com `useEffect`
* Persistência de dados local
* Manipulação de listas com `FlatList`
* Componentização no React Native
* Imutabilidade de dados (`map`, `filter`)

---

## 📁 Estrutura do Projeto

```
MemoList/
├── App.js
└── components/
    └── TarefaItem.js
```

---

## 🛠️ Tecnologias utilizadas

* React Native
* Expo
* AsyncStorage

---

## ⚙️ Instalação e execução

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/memolist-plus.git
```

### 2. Acesse a pasta

```bash
cd memolist-plus
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Instale o AsyncStorage

```bash
npx expo install @react-native-async-storage/async-storage
```

### 5. Inicie o projeto

```bash
npx expo start
```

---

## 📱 Como usar

1. Digite uma tarefa no campo de texto
2. Clique em **Adicionar**
3. Use o **Switch** para marcar como concluída
4. Clique no ícone 🗑️ para remover
5. Use o botão **Limpar tudo** para apagar todas as tarefas

---

## 💾 Persistência de dados

O app utiliza o **AsyncStorage**, que funciona como um armazenamento local no dispositivo.

* Os dados são salvos automaticamente ao adicionar/remover/editar tarefas
* Ao reabrir o app, as tarefas são restauradas

---

## 📊 Lógica principal

### Atualizar uma tarefa (imutabilidade)

```javascript
const novaLista = tarefas.map(t =>
  t.id === id ? { ...t, concluida: !t.concluida } : t
);
```

### Remover tarefa

```javascript
const novaLista = tarefas.filter(t => t.id !== id);
```

---

## 🎯 Melhorias futuras

* 🔍 Filtro de tarefas (todas / concluídas / pendentes)
* 🌙 Modo escuro
* ✏️ Edição de tarefas
* 📅 Data e horário
* ☁️ Integração com backend (Firebase)

---

## 🧪 Testes

Para testar:

1. Adicione algumas tarefas
2. Feche completamente o app
3. Abra novamente
4. Verifique se os dados permanecem

---

## 👨‍💻 Autor

Matheus Morelli 2CCPH.

---

## 📄 Licença

Este projeto é de uso educacional e livre para estudos.

---
