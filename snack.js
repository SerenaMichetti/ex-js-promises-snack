// 🏆 Snack 1
// Ottieni il titolo di un post con una Promise.

// Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}




function getPostTitle(id) {

    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(res => res.json())
            .then(post => resolve(post.title))
            .catch(reject)
    })

}



getPostTitle(1)
    .then(
        obj => console.log(obj)
    ).catch(
        error => console.error(error)
    );


// 🎯 Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post.
//  Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore,
//   recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.


function getPost(id) {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(res => res.json())
            .then(post => resolve(post))
            .catch(reject)
    })
}

function getUser(userId) {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/users/${userId}`)
            .then(res => res.json())
            .then(user => resolve(user))
            .catch(reject)
    })
}

getPost(1)
    .then(
        post => {
            console.log(post);
            getUser(post.userId)
                .then(
                    user => console.log(user)
                )
                .catch(
                    error => console.error(error)
                )
        }
    )
    .catch(
        error => console.error(error)
    );




//     🏆 Snack 2
// Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6.
//  Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

const creaLanciaDado = () => {

    let lastValue = null

    return function () {
        return new Promise((resolve, reject) => {
            console.log('Sto lanciando il dado..')
            setTimeout(() => {
                console.log('Ho lanciato il dado')
                //controllo se il dado si è incastrato
                const value = Math.floor(Math.random() * 100) + 1;
                if (value <= 20) {
                    lastValue = null
                    reject('Il dado si è incastrato')
                } else {
                    const newValue = Math.floor(Math.random() * 6) + 1;
                    if (newValue === lastValue) {
                        console.log('incredibile')
                    }
                    lastValue = newValue
                    resolve(`Il risultato è: ${newValue} `)
                }
            }, 3000)
        })
    }

}

const lanciaUltimoDado = creaLanciaDado()

lanciaUltimoDado()
    .then(value => {
        console.log(value)
        lanciaUltimoDado()
            .then(value => console.log(value))
            .catch(error => console.error(error))
    })
    .catch(error => console.error(error))






// 🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
// Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato.
//  Se il numero esce due volte di fila, stampa "Incredibile!".