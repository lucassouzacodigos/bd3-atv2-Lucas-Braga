use("BD3-NoSQL-Produtos")

const collection = 'bd3-nosql-atv7'

db[collection].find({
    valor: {$lt: 450}
})

